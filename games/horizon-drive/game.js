(()=>{var hu=0,Ec=1,uu=2;var jr=1,fu=2,Wn=3,ci=0,ze=1,Me=2,fi=0,ts=1,to=2,Ac=3,Cc=4,du=5,Ii=100,pu=101,mu=102,gu=103,xu=104,_u=200,yu=201,vu=202,Mu=203,$o=204,Ko=205,Su=206,bu=207,wu=208,Tu=209,Eu=210,Au=211,Cu=212,Ru=213,Iu=214,va=0,Ma=1,Sa=2,es=3,ba=4,wa=5,Ta=6,Ea=7,Aa=0,Pu=1,Du=2,di=0,Lu=1,Uu=2,Nu=3,Fu=4,Ou=5,Bu=6,zu=7;var Rc=300,rs=301,os=302,Ca=303,Ra=304,eo=306,ks=1e3,Ri=1001,Qo=1002,rn=1003,ku=1004;var no=1005;var We=1006,Ia=1007;var Xn=1008;var Un=1009,Ic=1010,Pc=1011,Js=1012,Pa=1013,Oi=1014,Nn=1015,$s=1016,Da=1017,La=1018,Ks=1020,Dc=35902,Lc=35899,Uc=1021,Nc=1022,bn=1023,Vs=1026,Qs=1027,js=1028,Ua=1029,Fc=1030,Na=1031;var Fa=1033,io=33776,so=33777,ro=33778,oo=33779,Oa=35840,Ba=35841,za=35842,ka=35843,Va=36196,Ha=37492,Ga=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,Ja=37813,$a=37814,Ka=37815,Qa=37816,ja=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,cl=36285,hl=36286;var Tr=2300,jo=2301,Jo=2302,_c=2400,yc=2401,vc=2402;var Vu=3200,Hu=3201;var ul=0,Gu=1,pi="",$e="srgb",ns="srgb-linear",Er="linear",ae="srgb";var ji=7680;var Mc=519,Wu=512,Xu=513,qu=514,Oc=515,Yu=516,Zu=517,Ju=518,$u=519,Sc=35044,Bc=35048;var zc="300 es",Dn=2e3,Ar=2001;var hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yl=Math.PI/180,ta=180/Math.PI;function ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Nd(n,t){return(n%t+t)%t}function Zl(n,t,e){return(1-e)*n+e*t}function xr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==m||h!==g){let p=1-a,d=l*f+c*m+h*g+u*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let T=Math.sqrt(v),w=Math.atan2(T,d*y);p=Math.sin(p*w)/T,a=Math.sin(a*w)/T}let _=a*y;if(l=l*p+f*_,c=c*p+m*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-a*m,t[e+2]=c*g+h*m+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new z,zh=new Ke,qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],y=s[1],v=s[4],_=s[7],T=s[2],w=s[5],E=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*p+a*v+l*w,r[6]=o*d+a*_+l*E,r[1]=c*x+h*y+u*T,r[4]=c*p+h*v+u*w,r[7]=c*d+h*_+u*E,r[2]=f*x+m*y+g*T,r[5]=f*p+m*v+g*w,r[8]=f*d+m*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=e*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new qt;function kc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ku(){let n=Cr("canvas");return n.style.display="block",n}var kh={};function Hs(n){n in kh||(kh[n]=!0,console.warn(n))}function Qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var ee=Fd();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=Cr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ea.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bd=0,Ql=new z,Qe=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=We,o=Xn,a=bn,l=Un,c=n.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ao(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Rc;Qe.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(m+1)/2,T=(d+1)/2,w=(h+f)/4,E=(u+x)/4,I=(g+p)/4;return v>_&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=E/r,s=I/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Qe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Ro.subVectors(this.max,_r),As.subVectors(t.a,_r),Cs.subVectors(t.b,_r),Rs.subVectors(t.c,_r),Si.subVectors(Cs,As),bi.subVectors(Rs,Cs),Ji.subVectors(As,Rs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Ji.y,Ji.x,0];return!jl(e,As,Cs,Rs,Ro)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,As,Cs,Rs,Ro))?!1:(Io.crossVectors(Si,bi),e=[Io.x,Io.y,Io.z],jl(e,As,Cs,Rs,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,Co=new Vn,As=new z,Cs=new z,Rs=new z,Si=new z,bi=new z,Ji=new z,_r=new z,Ro=new z,Io=new z,$i=new z;function jl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$i.fromArray(n,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zd=new Vn,yr=new z,tc=new z,ui=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(tc)),this.expandByPoint(yr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},si=new z,ec=new z,Po=new z,wi=new z,nc=new z,Do=new z,ic=new z,Ir=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ec.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=wi.dot(this.direction),l=-wi.dot(Po),c=wi.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ec).addScaledVector(Po,f),m}intersectSphere(t,e){si.subVectors(t.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){nc.subVectors(e,t),Do.subVectors(i,t),ic.crossVectors(nc,Do);let o=this.direction.dot(ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);let l=a*this.direction.dot(Do.crossVectors(wi,Do));if(l<0)return null;let c=a*this.direction.dot(nc.cross(wi));if(c<0||l+c>o)return null;let h=-a*wi.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Vd)}lookAt(t,e,i){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ti.crossVectors(i,un),Ti.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ti.crossVectors(i,un)),Ti.normalize(),Lo.crossVectors(un,Ti),s[0]=Ti.x,s[4]=Lo.x,s[8]=un.x,s[1]=Ti.y,s[5]=Lo.y,s[9]=un.y,s[2]=Ti.z,s[6]=Lo.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],y=i[3],v=i[7],_=i[11],T=i[15],w=s[0],E=s[4],I=s[8],S=s[12],M=s[1],C=s[5],D=s[9],V=s[13],N=s[2],U=s[6],B=s[10],q=s[14],L=s[3],k=s[7],J=s[11],et=s[15];return r[0]=o*w+a*M+l*N+c*L,r[4]=o*E+a*C+l*U+c*k,r[8]=o*I+a*D+l*B+c*J,r[12]=o*S+a*V+l*q+c*et,r[1]=h*w+u*M+f*N+m*L,r[5]=h*E+u*C+f*U+m*k,r[9]=h*I+u*D+f*B+m*J,r[13]=h*S+u*V+f*q+m*et,r[2]=g*w+x*M+p*N+d*L,r[6]=g*E+x*C+p*U+d*k,r[10]=g*I+x*D+p*B+d*J,r[14]=g*S+x*V+p*q+d*et,r[3]=y*w+v*M+_*N+T*L,r[7]=y*E+v*C+_*U+T*k,r[11]=y*I+v*D+_*B+T*J,r[15]=y*S+v*V+_*q+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*m-i*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+i*o*m+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],y=u*p*c-x*f*c+x*l*m-a*p*m-u*l*d+a*f*d,v=g*f*c-h*p*c-g*l*m+o*p*m+h*l*d-o*f*d,_=h*x*c-g*u*c+g*a*m-o*x*m-h*a*d+o*u*d,T=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,w=e*y+i*v+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(x*f*r-u*p*r-x*s*m+i*p*m+u*s*d-i*f*d)*E,t[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*d+i*l*d)*E,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*m-i*l*m)*E,t[4]=v*E,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*E,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*E,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*i*m+e*x*m+h*i*d-e*u*d)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*m-e*a*m)*E,t[12]=T*E,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*p-e*a*p)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,x=o*h,p=o*u,d=a*u,y=l*c,v=l*h,_=l*u,T=i.x,w=i.y,E=i.z;return s[0]=(1-(x+d))*T,s[1]=(m+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(m-_)*w,s[5]=(1-(f+d))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(p-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ar)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Dn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ar)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new z,In=new pe,kd=new z(0,0,0),Vd=new z(1,1,1),Ti=new z,Lo=new z,un=new z,Gh=new pe,Wh=new Ke,Xe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hd=0,Xh=new z,Ps=new Ke,ri=new pe,Uo=new z,vr=new z,Gd=new z,Wd=new Ke,qh=new z(1,0,0),Yh=new z(0,1,0),Zh=new z(0,0,1),Jh={type:"added"},Xd={type:"removed"},Ds={type:"childadded",child:null},sc={type:"childremoved",child:null},De=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Xe,i=new Ke,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new qt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(vr,Uo,this.up):ri.lookAt(Uo,vr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ri),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};De.DEFAULT_UP=new z(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new z,oi=new z,rc=new z,ai=new z,Ls=new z,Us=new z,$h=new z,oc=new z,ac=new z,lc=new z,cc=new Te,hc=new Te,uc=new Te,Ci=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),oi.subVectors(i,e),rc.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(oi),l=Pn.dot(rc),c=oi.dot(oi),h=oi.dot(rc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),oi.subVectors(t,e),Pn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Pn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,i),Us.subVectors(r,i),oc.subVectors(t,i);let l=Ls.dot(oc),c=Us.dot(oc);if(l<=0&&c<=0)return e.copy(i);ac.subVectors(t,s);let h=Ls.dot(ac),u=Us.dot(ac);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ls,o);lc.subVectors(t,r);let m=Ls.dot(lc),g=Us.dot(lc);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Us,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return $h.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector($h,a);let d=1/(p+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},No={h:0,s:0,l:0};function fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Nd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.workingToColorSpace(He.copy(this),t),Math.round(jt(He.r*255,0,255))*65536+Math.round(jt(He.g*255,0,255))*256+Math.round(jt(He.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=$e){ee.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(No);let i=Zl(Ei.h,No.h,e),s=Zl(Ei.s,No.s,e),r=Zl(Ei.l,No.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Ft;Ft.NAMES=ju;var qd=0,Hn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=ts,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Ko,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$o&&(i.blendSrc=this.blendSrc),this.blendDst!==Ko&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new z,Fo=new Jt,Yd=0,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}};var Dr=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lr=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=0,Mn=new pe,dc=new De,Ns=new z,fn=new Vn,Mr=new Vn,Ne=new z,me=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kc(t)?Lr:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(fn.min,Mr.min),fn.expandByPoint(Ne),Ne.addVectors(fn.max,Mr.max),fn.expandByPoint(Ne)):(fn.expandByPoint(Mr.min),fn.expandByPoint(Mr.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),Ne.add(Ns)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;let c=new z,h=new z,u=new z,f=new Jt,m=new Jt,g=new Jt,x=new z,p=new z;function d(I,S,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(p),l[S].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,S=y.length;I<S;++I){let M=y[I],C=M.start,D=M.count;for(let V=C,N=C+D;V<N;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new z,_=new z,T=new z,w=new z;function E(I){T.fromBufferAttribute(s,I),w.copy(T);let S=a[I];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(w,S);let C=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,C)}for(let I=0,S=y.length;I<S;++I){let M=y[I],C=M.start,D=M.count;for(let V=C,N=C+D;V<N;V+=3)E(t.getX(V+0)),E(t.getX(V+1)),E(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new pe,Ki=new Ir,Oo=new ui,Qh=new z,Bo=new z,zo=new z,ko=new z,pc=new z,Vo=new z,jh=new z,Ho=new z,re=class extends De{constructor(t=new me,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(pc.fromBufferAttribute(u,t),o?Vo.addScaledVector(pc,h):Vo.addScaledVector(pc.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Oo,Qh)===null||Ki.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=v;_<T;_+=3){let w=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);s=Go(this,d,t,i,c,h,u,w,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=Go(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=v;_<T;_+=3){let w=_,E=_+1,I=_+2;s=Go(this,d,t,i,c,h,u,w,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=p,v=p+1,_=p+2;s=Go(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Jd(n,t,e,i,s,r,o,a){let l;if(t.side===ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ci,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:n}}function Go(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Bo),n.getVertexPosition(l,zo),n.getVertexPosition(c,ko);let h=Jd(n,t,e,i,Bo,zo,ko,jh);if(h){let u=new z;Ci.getBarycoord(jh,Bo,zo,ko,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ci.getNormal(Bo,zo,ko,f.normal),h.face=f,h.barycoord=u}return h}var Gn=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,p,d,y,v,_,T,w,E,I,S){let M=_/E,C=T/I,D=_/2,V=T/2,N=w/2,U=E+1,B=I+1,q=0,L=0,k=new z;for(let J=0;J<B;J++){let et=J*C-V;for(let ft=0;ft<U;ft++){let vt=ft*M-D;k[x]=vt*y,k[p]=et*v,k[d]=N,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[d]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(ft/E),u.push(1-J/I),q+=1}}for(let J=0;J<I;J++)for(let et=0;et<E;et++){let ft=f+et+U*J,vt=f+et+U*(J+1),Dt=f+(et+1)+U*(J+1),$=f+(et+1)+U*J;l.push(ft,vt,$),l.push(vt,Dt,$),L+=6}a.addGroup(m,L,S),m+=L,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=as(n[e]);for(let s in i)t[s]=i[s]}return t}function $d(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var tf={clone:as,merge:Ye},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ur=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new z,tu=new Jt,eu=new Jt,Ge=class extends Ur{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Os=1,Ws=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Fs,Os,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Fs,Os,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Fs,Os,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Fs,Os,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nr=class extends Qe{constructor(t=[],e=rs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:fi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=We),new Ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ae=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pi=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=rn,h=rn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new pe,nu=new pe,Wo=[],iu=new Vn,tp=new pe,Sr=new re,br=new ui,Li=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),iu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),br.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(i),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),nu.multiplyMatrices(i,Bs),Sr.matrixWorld=nu,Sr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,js,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mc=new z,ep=new z,np=new qt,zn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mc.subVectors(i,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||np.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new ui,ip=new Jt(.5,.5),Xo=new z,Ys=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],y=r[12],v=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,m-h,d-g,T-y).normalize(),s[1].setComponents(c+o,m+h,d+g,T+y).normalize(),s[2].setComponents(c+a,m+u,d+x,T+v).normalize(),s[3].setComponents(c-a,m-u,d-x,T-v).normalize(),i)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,m-f,d-p,T-_).normalize();else if(s[4].setComponents(c-l,m-f,d-p,T-_).normalize(),e===Dn)s[5].setComponents(c+l,m+f,d+p,T+_).normalize();else if(e===Ar)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=ip.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new z,ra=new z,su=new pe,wr=new Ir,qo=new ui,gc=new z,ru=new z,oa=class extends De{constructor(t=new me,e=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;su.copy(s).invert(),wr.copy(t.ray).applyMatrix4(su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let d=h.getX(x),y=h.getX(x+1),v=Yo(this,t,wr,l,d,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),d=Yo(this,t,wr,l,x,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let d=Yo(this,t,wr,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Yo(this,t,wr,l,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,gc,ru)>i)return;gc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ou=new z,au=new z,Br=class extends oa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ou.fromBufferAttribute(e,s),au.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ou.distanceTo(au);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zr=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kr=class extends Qe{constructor(t,e,i=Oi,s,r,o,a=rn,l=rn,c,h=Vs,u=1){if(h!==Vs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ln=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,x=[],p=i/2,d=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(m,2));function y(){let _=new z,T=new z,w=0,E=(e-t)/i;for(let I=0;I<=r;I++){let S=[],M=I/r,C=M*(e-t)+t;for(let D=0;D<=s;D++){let V=D/s,N=V*l+a,U=Math.sin(N),B=Math.cos(N);T.x=C*U,T.y=-M*i+p,T.z=C*B,u.push(T.x,T.y,T.z),_.set(U,E,B).normalize(),f.push(_.x,_.y,_.z),m.push(V,1-M),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],C=x[S+1][I],D=x[S+1][I+1],V=x[S][I+1];(t>0||S!==0)&&(h.push(M,C,V),w+=3),(e>0||S!==r-1)&&(h.push(C,D,V),w+=3)}c.addGroup(d,w,0),d+=w}function v(_){let T=g,w=new Jt,E=new z,I=0,S=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let N=D/s*l+a,U=Math.cos(N),B=Math.sin(N);E.x=S*B,E.y=p*M,E.z=S*U,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=U*.5+.5,w.y=B*.5*M+.5,m.push(w.x,w.y),g++}for(let D=0;D<s;D++){let V=T+D,N=C+D;_===!0?h.push(N,N+1,V):h.push(N+1,N,V),I+=3}c.addGroup(d,I,_===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class n extends Ln{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new z,_=new z,T=new z;for(let w=0;w<e.length;w+=3)m(e[w+0],v),m(e[w+1],_),m(e[w+2],T),l(v,_,T,y)}function l(y,v,_,T){let w=T+1,E=[];for(let I=0;I<=w;I++){E[I]=[];let S=y.clone().lerp(_,I/w),M=v.clone().lerp(_,I/w),C=w-I;for(let D=0;D<=C;D++)D===0&&I===w?E[I][D]=S:E[I][D]=S.clone().lerp(M,D/C)}for(let I=0;I<w;I++)for(let S=0;S<2*(w-I)-1;S++){let M=Math.floor(S/2);S%2===0?(f(E[I][M+1]),f(E[I+1][M]),f(E[I][M])):(f(E[I][M+1]),f(E[I+1][M+1]),f(E[I+1][M]))}}function c(y){let v=new z;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=p(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],T=o[y+4],w=Math.max(v,_,T),E=Math.min(v,_,T);w>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new z,v=new z,_=new z,T=new z,w=new Jt,E=new Jt,I=new Jt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),T.copy(y).add(v).add(_).divideScalar(3);let C=p(T);x(w,M+0,y,C),x(E,M+2,v,C),x(I,M+4,_,C)}}function x(y,v,_,T){T<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Gr=class n extends aa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},is=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let y=d*f-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let v=y+c*d,_=y+c*(d+1),T=y+1+c*(d+1),w=y+1+c*d;m.push(v,_,w),m.push(_,T,w)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wr=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,m=new z,g=new Jt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let d=r+p/i*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let d=0;d<i;d++){let y=d+p,v=y,_=y+i+1,T=y+i+2,w=y+1;a.push(v,_,w),a.push(_,T,w)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xr=class n extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let y=[],v=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(w+_,1-v),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let v=h[d][y+1],_=h[d][y],T=h[d+1][y],w=h[d+1][y+1];(d!==0||o>0)&&m.push(v,_,w),(d!==i-1||l<Math.PI)&&m.push(_,T,w)}this.setIndex(m),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qr=class extends Sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ui=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},la=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ca=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ss=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends ss{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yc:r=t,a=2*e-i;break;case vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:o=t,l=2*i-e;break;case vc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+y*o[c+T]+v*o[l+T]+_*o[u+T];return r}},ua=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fa=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=jo;var Ni=class extends dn{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Tr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};da.prototype.ValueTypeName="color";var pa=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};pa.prototype.ValueTypeName="number";var ma=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yr=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends dn{constructor(t,e,i){super(t,e,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Tr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};ga.prototype.ValueTypeName="vector";var xa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ef=new xa,_a=class{constructor(t){this.manager=t!==void 0?t:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jr=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xc=new pe,lu=new z,cu=new z,bc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $r=class extends Ur{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends bc{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qr=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ya=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hc="\\[\\]\\.:\\/",rp=new RegExp("["+Hc+"]","g"),Gc="[^"+Hc+"]",op="[^"+Hc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Gc),lp=/(WCOD+)?/.source.replace("WCOD",op),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),up=new RegExp("^"+ap+lp+cp+hp+"$"),fp=["material","materials","bones","map"],Tc=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(t){let e=up.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Tc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);function Wc(n,t,e,i){let s=dp(i);switch(e){case Uc:return n*t;case js:return n*t/s.components*s.byteLength;case Ua:return n*t/s.components*s.byteLength;case Fc:return n*t*2/s.components*s.byteLength;case Na:return n*t*2/s.components*s.byteLength;case Nc:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Fa:return n*t*4/s.components*s.byteLength;case io:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case ka:return Math.max(n,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(n,8)*Math.max(t,8)/2;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(n){switch(n){case Un:case Ic:return{byteLength:1,components:1};case Js:case Pc:case $s:return{byteLength:2,components:1};case Da:case La:return{byteLength:2,components:4};case Oi:case Pa:case Nn:return{byteLength:4,components:1};case Dc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ef(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Mp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:wp,alphatest_fragment:Tp,alphatest_pars_fragment:Ep,aomap_fragment:Ap,aomap_pars_fragment:Cp,batching_pars_vertex:Rp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Dp,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:zp,color_fragment:kp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Em,map_fragment:Am,map_pars_fragment:Cm,map_particle_fragment:Rm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Lm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:Bm,normal_fragment_maps:zm,normal_pars_fragment:km,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:$m,project_vertex:Km,dithering_fragment:Qm,dithering_pars_fragment:jm,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:_g,worldpos_vertex:yg,background_vert:vg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:wg,cube_frag:Tg,depth_vert:Eg,depth_frag:Ag,distanceRGBA_vert:Cg,distanceRGBA_frag:Rg,equirect_vert:Ig,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Ug,meshbasic_frag:Ng,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:kg,meshnormal_frag:Vg,meshphong_vert:Hg,meshphong_frag:Gg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:Jg,shadow_vert:$g,shadow_frag:Kg,sprite_vert:Qg,sprite_frag:jg},xt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},qn={basic:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ye([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ye([xt.lights,xt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};qn.physical={uniforms:Ye([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var fl={r:0,b:0,g:0},ls=new Xe,t0=new pe;function e0(n,t,e,i,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,T=g(v);T===null?d(a,l):T&&T.isColor&&(d(T,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===eo)?(h===void 0&&(h=new re(new Gn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:as(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(ls)),h.material.toneMapped=ee.getTransfer(T.colorSpace)!==ae,(u!==T||f!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new re(new is(2,2),new qe({name:"BackgroundMaterial",uniforms:as(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(T.colorSpace)!==ae,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,m=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(fl,Vc(n)),i.buffers.color.setClear(fl.r,fl.g,fl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:p,dispose:y}}function n0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,D,V,N){let U=!1,B=u(V,D,C);r!==B&&(r=B,c(r.object)),U=m(M,V,D,N),U&&g(M,V,D,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(M,C,D,V),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,D){let V=D.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let U=N[C.id];U===void 0&&(U={},N[C.id]=U);let B=U[V];return B===void 0&&(B=f(l()),U[V]=B),B}function f(M){let C=[],D=[],V=[];for(let N=0;N<e;N++)C[N]=0,D[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:V,object:M,attributes:{},index:null}}function m(M,C,D,V){let N=r.attributes,U=C.attributes,B=0,q=D.getAttributes();for(let L in q)if(q[L].location>=0){let J=N[L],et=U[L];if(et===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),J===void 0||J.attribute!==et||et&&J.data!==et.data)return!0;B++}return r.attributesNum!==B||r.index!==V}function g(M,C,D,V){let N={},U=C.attributes,B=0,q=D.getAttributes();for(let L in q)if(q[L].location>=0){let J=U[L];J===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let et={};et.attribute=J,J&&J.data&&(et.data=J.data),N[L]=et,B++}r.attributes=N,r.attributesNum=B,r.index=V}function x(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function p(M){d(M,0)}function d(M,C){let D=r.newAttributes,V=r.enabledAttributes,N=r.attributeDivisors;D[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),N[M]!==C&&(n.vertexAttribDivisor(M,C),N[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,V=C.length;D<V;D++)C[D]!==M[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function v(M,C,D,V,N,U,B){B===!0?n.vertexAttribIPointer(M,C,D,N,U):n.vertexAttribPointer(M,C,D,V,N,U)}function _(M,C,D,V){x();let N=V.attributes,U=D.getAttributes(),B=C.defaultAttributeValues;for(let q in U){let L=U[q];if(L.location>=0){let k=N[q];if(k===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),k!==void 0){let J=k.normalized,et=k.itemSize,ft=t.get(k);if(ft===void 0)continue;let vt=ft.buffer,Dt=ft.type,$=ft.bytesPerElement,O=Dt===n.INT||Dt===n.UNSIGNED_INT||k.gpuType===Pa;if(k.isInterleavedBufferAttribute){let X=k.data,Q=X.stride,nt=k.offset;if(X.isInstancedInterleavedBuffer){for(let st=0;st<L.locationSize;st++)d(L.location+st,X.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let st=0;st<L.locationSize;st++)p(L.location+st);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let st=0;st<L.locationSize;st++)v(L.location+st,et/L.locationSize,Dt,J,Q*$,(nt+et/L.locationSize*st)*$,O)}else{if(k.isInstancedBufferAttribute){for(let X=0;X<L.locationSize;X++)d(L.location+X,k.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<L.locationSize;X++)p(L.location+X);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let X=0;X<L.locationSize;X++)v(L.location+X,et/L.locationSize,Dt,J,et*$,et/L.locationSize*X*$,O)}}else if(B!==void 0){let J=B[q];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(L.location,J);break;case 3:n.vertexAttrib3fv(L.location,J);break;case 4:n.vertexAttrib4fv(L.location,J);break;default:n.vertexAttrib1fv(L.location,J)}}}}y()}function T(){I();for(let M in i){let C=i[M];for(let D in C){let V=C[D];for(let N in V)h(V[N].object),delete V[N];delete C[D]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let D in C){let V=C[D];for(let N in V)h(V[N].object),delete V[N];delete C[D]}delete i[M.id]}function E(M){for(let C in i){let D=i[C];if(D[M.id]===void 0)continue;let V=D[M.id];for(let N in V)h(V[N].object),delete V[N];delete D[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function i0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==bn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Un&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!I)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function r0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,v=y*4,_=d.clippingState||null;l.value=_,_=h(g,f,v,m);for(let T=0;T!==v;++T)_[T]=e[T];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,_=m;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function o0(n){let t=new WeakMap;function e(o,a){return a===Ca?o.mapping=rs:a===Ra&&(o.mapping=os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ca||a===Ra)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xs(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var er=4,nf=[.125,.215,.35,.446,.526,.582],us=20,Xc=new $r,sf=new Ft,qc=null,Yc=0,Zc=0,Jc=!1,hs=(1+Math.sqrt(5))/2,tr=1/hs,rf=[new z(-hs,tr,0),new z(hs,tr,0),new z(-tr,0,hs),new z(tr,0,hs),new z(0,hs,-tr),new z(0,hs,tr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],a0=new z,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=a0}=r;qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Yc,Zc),this._renderer.xr.enabled=Jc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:We,minFilter:We,generateMipmaps:!1,type:$s,format:bn,colorSpace:ns,depthBuffer:!1},s=of(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l0(r)),this._blurMaterial=c0(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Xc)}_sceneToCubeUV(t,e,i,s,r){let l=new Ge(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(sf),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Be({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new re(new Gn,x),d=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,d=!0):(x.color.copy(sf),d=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;dl(s,_*T,v>2?T:0,T,T),u.setRenderTarget(s),d&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;dl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*us-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):us;p>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${us}`);let d=[],y=0;for(let E=0;E<us;++E){let I=E/x,S=Math.exp(-I*I/2);d.push(S),E===0?y+=S:E<p&&(y+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],T=3*_*(s>v-er?s-v+er:0),w=4*(this._cubeSize-_);dl(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Xc)}};function l0(n){let t=[],e=[],i=[],s=n,r=n-er+1+nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-er?l=nf[o-n+er-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,d=1,y=new Float32Array(x*g*m),v=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let w=0;w<m;w++){let E=w%3*2/3-1,I=w>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];y.set(S,x*g*w),v.set(f,p*g*w);let M=[w,w,w,w,w,w];_.set(M,d*g*w)}let T=new me;T.setAttribute("position",new Ie(y,x)),T.setAttribute("uv",new Ie(v,p)),T.setAttribute("faceIndex",new Ie(_,d)),t.push(T),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function of(n,t,e){let i=new kn(n,t,e);return i.texture.mapping=eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c0(n,t,e){let i=new Float32Array(us),s=new z(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function af(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function lf(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function h0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ca||l===Ra,h=l===rs||l===os;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ml(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ml(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function u0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f0(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],w=y[v+1],E=y[v+2];f.push(T,w,w,E,E,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,w=v+1,E=v+2;f.push(T,w,w,E,E,T)}}else return;let p=new(kc(f)?Lr:Dr)(f,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function d0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),e.update(m,i,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function u(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function p0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m0(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*T*4*u),E=new Rr(w,_,T,u);E.type=Nn,E.needsUpdate=!0;let I=v*4;for(let M=0;M<u;M++){let C=p[M],D=d[M],V=y[M],N=_*T*4*M;for(let U=0;U<C.count;U++){let B=U*I;m===!0&&(s.fromBufferAttribute(C,U),w[N+B+0]=s.x,w[N+B+1]=s.y,w[N+B+2]=s.z,w[N+B+3]=0),g===!0&&(s.fromBufferAttribute(D,U),w[N+B+4]=s.x,w[N+B+5]=s.y,w[N+B+6]=s.z,w[N+B+7]=0),x===!0&&(s.fromBufferAttribute(V,U),w[N+B+8]=s.x,w[N+B+9]=s.y,w[N+B+10]=s.z,w[N+B+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Jt(_,T)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function g0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Af=new Qe,cf=new kr(1,1),Cf=new Rr,Rf=new ia,If=new Nr,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xl(n,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function x0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function M0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Ue(e,i)}}function S0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),Ue(e,i)}}function b0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),Ue(e,i)}}function w0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function C0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function P0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function D0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=Oc,r=cf):r=Af,e.setTexture2D(t||r,s)}function L0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rf,s)}function U0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||If,s)}function N0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cf,s)}function F0(n){switch(n){case 5126:return x0;case 35664:return _0;case 35665:return y0;case 35666:return v0;case 35674:return M0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return A0;case 5125:return C0;case 36294:return R0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return N0}}function O0(n,t){n.uniform1fv(this.addr,t)}function B0(n,t){let e=ir(t,this.size,2);n.uniform2fv(this.addr,e)}function z0(n,t){let e=ir(t,this.size,3);n.uniform3fv(this.addr,e)}function k0(n,t){let e=ir(t,this.size,4);n.uniform4fv(this.addr,e)}function V0(n,t){let e=ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function H0(n,t){let e=ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G0(n,t){let e=ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W0(n,t){n.uniform1iv(this.addr,t)}function X0(n,t){n.uniform2iv(this.addr,t)}function q0(n,t){n.uniform3iv(this.addr,t)}function Y0(n,t){n.uniform4iv(this.addr,t)}function Z0(n,t){n.uniform1uiv(this.addr,t)}function J0(n,t){n.uniform2uiv(this.addr,t)}function $0(n,t){n.uniform3uiv(this.addr,t)}function K0(n,t){n.uniform4uiv(this.addr,t)}function Q0(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Af,r[o])}function j0(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rf,r[o])}function tx(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||If,r[o])}function ex(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function nx(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return H0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}var Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}},Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},$c=/(\w+)(\])?(\[|\.)?/g;function mf(n,t){n.seq.push(t),n.map[t.id]=t}function ix(n,t,e){let i=n.name,s=i.length;for($c.lastIndex=0;;){let r=$c.exec(i),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(e,c===void 0?new Kc(a,n,t):new Qc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new jc(a),mf(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ix(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sx=37297,rx=0;function ox(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var xf=new qt;function ax(n){ee._getMatrix(xf,ee.workingColorSpace,n);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Er:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _f(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ox(n.getShaderSource(t),a)}else return r}function lx(n,t){let e=ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cx(n,t){let e;switch(t){case Lu:e="Linear";break;case Uu:e="Reinhard";break;case Nu:e="Cineon";break;case Fu:e="ACESFilmic";break;case Bu:e="AgX";break;case zu:e="Neutral";break;case Ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new z;function hx(){ee.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function fx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function lo(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var px=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(px,gx)}var mx=new Map;function gx(n,t){let e=Yt[t];if(e===void 0){let i=mx.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(xx,_x)}function _x(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jr?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function vx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function Sx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Aa:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function bx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yx(e),c=vx(e),h=Mx(e),u=Sx(e),f=bx(e),m=ux(e),g=fx(r),x=s.createProgram(),p,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lo).join(`
`),d.length>0&&(d+=`
`)):(p=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),d=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Yt.tonemapping_pars_fragment:"",e.toneMapping!==di?cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=th(o),o=yf(o,e),o=vf(o,e),a=th(a),a=yf(a,e),a=vf(a,e),o=Mf(o),a=Mf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+p+o,_=y+d+a,T=gf(s,s.VERTEX_SHADER,v),w=gf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(w)||"",U=D.trim(),B=V.trim(),q=N.trim(),L=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,w);else{let J=_f(s,T,"vertex"),et=_f(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+J+`
`+et)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(k=!1);k&&(C.diagnostics={runnable:L,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:d}})}s.deleteShader(T),s.deleteShader(w),I=new nr(s,x),S=dx(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,sx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var Tx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=Tx++,this.code=t,this.usedTimes=0}};function Ex(n,t,e,i,s,r,o){let a=new Pr,l=new eh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,C,D,V){let N=D.fog,U=V.geometry,B=S.isMeshStandardMaterial?D.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),L=q&&q.mapping===eo?q.image.height:null,k=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=J!==void 0?J.length:0,ft=0;U.morphAttributes.position!==void 0&&(ft=1),U.morphAttributes.normal!==void 0&&(ft=2),U.morphAttributes.color!==void 0&&(ft=3);let vt,Dt,$,O;if(k){let te=qn[k];vt=te.vertexShader,Dt=te.fragmentShader}else vt=S.vertexShader,Dt=S.fragmentShader,l.update(S),$=l.getVertexShaderID(S),O=l.getFragmentShaderID(S);let X=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),nt=V.isInstancedMesh===!0,st=V.isBatchedMesh===!0,pt=!!S.map,zt=!!S.matcap,P=!!q,Mt=!!S.aoMap,rt=!!S.lightMap,ot=!!S.bumpMap,_t=!!S.normalMap,Kt=!!S.displacementMap,wt=!!S.emissiveMap,Xt=!!S.metalnessMap,Ce=!!S.roughnessMap,he=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,W=S.iridescence>0,j=S.sheen>0,it=S.transmission>0,K=he&&!!S.anisotropyMap,Et=R&&!!S.clearcoatMap,ut=R&&!!S.clearcoatNormalMap,It=R&&!!S.clearcoatRoughnessMap,St=W&&!!S.iridescenceMap,ct=W&&!!S.iridescenceThicknessMap,mt=j&&!!S.sheenColorMap,Ut=j&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,gt=!!S.specularColorMap,Wt=!!S.specularIntensityMap,F=it&&!!S.transmissionMap,lt=it&&!!S.thicknessMap,dt=!!S.gradientMap,bt=!!S.alphaMap,at=S.alphaTest>0,tt=!!S.alphaHash,At=!!S.extensions,Vt=di;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let ie={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:vt,fragmentShader:Dt,defines:S.defines,customVertexShaderID:$,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:st,batchingColor:st&&V._colorsTexture!==null,instancing:nt,instancingColor:nt&&V.instanceColor!==null,instancingMorph:nt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:zt,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:L,aoMap:Mt,lightMap:rt,bumpMap:ot,normalMap:_t,displacementMap:f&&Kt,emissiveMap:wt,normalMapObjectSpace:_t&&S.normalMapType===Gu,normalMapTangentSpace:_t&&S.normalMapType===ul,metalnessMap:Xt,roughnessMap:Ce,anisotropy:he,anisotropyMap:K,clearcoat:R,clearcoatMap:Et,clearcoatNormalMap:ut,clearcoatRoughnessMap:It,dispersion:b,iridescence:W,iridescenceMap:St,iridescenceThicknessMap:ct,sheen:j,sheenColorMap:mt,sheenRoughnessMap:Ut,specularMap:Ct,specularColorMap:gt,specularIntensityMap:Wt,transmission:it,transmissionMap:F,thicknessMap:lt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:at,alphaHash:tt,combine:S.combine,mapUv:pt&&x(S.map.channel),aoMapUv:Mt&&x(S.aoMap.channel),lightMapUv:rt&&x(S.lightMap.channel),bumpMapUv:ot&&x(S.bumpMap.channel),normalMapUv:_t&&x(S.normalMap.channel),displacementMapUv:Kt&&x(S.displacementMap.channel),emissiveMapUv:wt&&x(S.emissiveMap.channel),metalnessMapUv:Xt&&x(S.metalnessMap.channel),roughnessMapUv:Ce&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(S.sheenRoughnessMap.channel),specularMapUv:Ct&&x(S.specularMap.channel),specularColorMapUv:gt&&x(S.specularColorMap.channel),specularIntensityMapUv:Wt&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:bt&&x(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!U.attributes.uv&&(pt||bt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:V.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:wt&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Me,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],C;if(M){let D=qn[M];C=tf.clone(D.uniforms)}else C=S.uniforms;return C}function T(S,M){let C;for(let D=0,V=h.length;D<V;D++){let N=h[D];if(N.cacheKey===M){C=N,++C.usedTimes;break}}return C===void 0&&(C=new wx(n,M,S,r),h.push(C)),C}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:I}}function Ax(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,g,x,p){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function a(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Cx),i.length>1&&i.sort(f||bf),s.length>1&&s.sort(f||bf)}function h(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Rx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new wf,n.set(i,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dx=0;function Lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ux(n){let t=new Ix,e=Px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new pe,o=new pe;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,y=0,v=0,_=0,T=0,w=0,E=0;c.sort(Lx);for(let S=0,M=c.length;S<M;S++){let C=c[S],D=C.color,V=C.intensity,N=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*V,u+=D.g*V,f+=D.b*V;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],V);E++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,L=e.get(C);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=C.shadow.matrix,y++}i.directional[m]=B,m++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(D).multiplyScalar(V),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[x]=B;let q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=q.matrix,C.castShadow){let L=e.get(C);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=U,_++}x++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(D).multiplyScalar(V),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=B,p++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let q=C.shadow,L=e.get(C);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,L.shadowCameraNear=q.camera.near,L.shadowCameraFar=q.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=B,g++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(V),B.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[d]=B,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=E,i.version=Dx++)}function l(c,h){let u=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let v=c[d];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Tf(n){let t=new Ux(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Nx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tf(n),t.set(s,[a])):r>=o.length?(a=new Tf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`;function Bx(n,t,e){let i=new Ys,s=new Jt,r=new Jt,o=new Te,a=new la({depthPacking:Hu}),l=new ca,c={},h=e.maxTextureSize,u={[ci]:ze,[ze]:ci,[Me]:Me},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let d=this.type;this.render=function(w,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(fi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=d!==Wn&&this.type===Wn,N=d===Wn&&this.type!==Wn;for(let U=0,B=w.length;U<B;U++){let q=w[U],L=q.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();if(s.multiply(k),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null||V===!0||N===!0){let et=this.type!==Wn?{minFilter:rn,magFilter:rn}:{};L.map!==null&&L.map.dispose(),L.map=new kn(s.x,s.y,et),L.map.texture.name=q.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let J=L.getViewportCount();for(let et=0;et<J;et++){let ft=L.getViewport(et);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),D.viewport(o),L.updateMatrices(q,et),i=L.getFrustum(),_(E,I,L.camera,q,this.type)}L.isPointLightShadow!==!0&&this.type===Wn&&y(L,I),L.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(S,M,C)};function y(w,E){let I=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,I,f,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,I,m,x,null)}function v(w,E,I,S){let M=null,C=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,V=E.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[V];U===void 0&&(U=M.clone(),N[V]=U,E.addEventListener("dispose",T)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Wn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=I}return M}function _(w,E,I,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Wn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let V=t.update(w),N=w.material;if(Array.isArray(N)){let U=V.groups;for(let B=0,q=U.length;B<q;B++){let L=U[B],k=N[L.materialIndex];if(k&&k.visible){let J=v(w,k,S,M);w.onBeforeShadow(n,w,E,I,V,J,L),n.renderBufferDirect(I,null,V,J,w,L),w.onAfterShadow(n,w,E,I,V,J,L)}}}else if(N.visible){let U=v(w,N,S,M);w.onBeforeShadow(n,w,E,I,V,U,null),n.renderBufferDirect(I,null,V,U,w,null),w.onAfterShadow(n,w,E,I,V,U,null)}}let D=w.children;for(let V=0,N=D.length;V<N;V++)_(D[V],E,I,S,M)}function T(w){w.target.removeEventListener("dispose",T);for(let I in c){let S=c[I],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var zx={[va]:Ma,[Sa]:Ta,[ba]:Ea,[es]:wa,[Ma]:va,[Ta]:Sa,[Ea]:ba,[wa]:es};function kx(n,t){function e(){let F=!1,lt=new Te,dt=null,bt=new Te(0,0,0,0);return{setMask:function(at){dt!==at&&!F&&(n.colorMask(at,at,at,at),dt=at)},setLocked:function(at){F=at},setClear:function(at,tt,At,Vt,ie){ie===!0&&(at*=Vt,tt*=Vt,At*=Vt),lt.set(at,tt,At,Vt),bt.equals(lt)===!1&&(n.clearColor(at,tt,At,Vt),bt.copy(lt))},reset:function(){F=!1,dt=null,bt.set(-1,0,0,0)}}}function i(){let F=!1,lt=!1,dt=null,bt=null,at=null;return{setReversed:function(tt){if(lt!==tt){let At=t.get("EXT_clip_control");tt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),lt=tt;let Vt=at;at=null,this.setClear(Vt)}},getReversed:function(){return lt},setTest:function(tt){tt?X(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(tt){dt!==tt&&!F&&(n.depthMask(tt),dt=tt)},setFunc:function(tt){if(lt&&(tt=zx[tt]),bt!==tt){switch(tt){case va:n.depthFunc(n.NEVER);break;case Ma:n.depthFunc(n.ALWAYS);break;case Sa:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case ba:n.depthFunc(n.EQUAL);break;case wa:n.depthFunc(n.GEQUAL);break;case Ta:n.depthFunc(n.GREATER);break;case Ea:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=tt}},setLocked:function(tt){F=tt},setClear:function(tt){at!==tt&&(lt&&(tt=1-tt),n.clearDepth(tt),at=tt)},reset:function(){F=!1,dt=null,bt=null,at=null,lt=!1}}}function s(){let F=!1,lt=null,dt=null,bt=null,at=null,tt=null,At=null,Vt=null,ie=null;return{setTest:function(te){F||(te?X(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(te){lt!==te&&!F&&(n.stencilMask(te),lt=te)},setFunc:function(te,Cn,ln){(dt!==te||bt!==Cn||at!==ln)&&(n.stencilFunc(te,Cn,ln),dt=te,bt=Cn,at=ln)},setOp:function(te,Cn,ln){(tt!==te||At!==Cn||Vt!==ln)&&(n.stencilOp(te,Cn,ln),tt=te,At=Cn,Vt=ln)},setLocked:function(te){F=te},setClear:function(te){ie!==te&&(n.clearStencil(te),ie=te)},reset:function(){F=!1,lt=null,dt=null,bt=null,at=null,tt=null,At=null,Vt=null,ie=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,v=null,_=null,T=null,w=null,E=new Ft(0,0,0),I=0,S=!1,M=null,C=null,D=null,V=null,N=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=q>=1):L.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=q>=2);let k=null,J={},et=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),vt=new Te().fromArray(et),Dt=new Te().fromArray(ft);function $(F,lt,dt,bt){let at=new Uint8Array(4),tt=n.createTexture();n.bindTexture(F,tt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<dt;At++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(lt+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return tt}let O={};O[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(es),ot(!1),_t(Ec),X(n.CULL_FACE),Mt(fi);function X(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Q(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function nt(F,lt){return u[F]!==lt?(n.bindFramebuffer(F,lt),u[F]=lt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function st(F,lt){let dt=m,bt=!1;if(F){dt=f.get(lt),dt===void 0&&(dt=[],f.set(lt,dt));let at=F.textures;if(dt.length!==at.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,At=at.length;tt<At;tt++)dt[tt]=n.COLOR_ATTACHMENT0+tt;dt.length=at.length,bt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(dt)}function pt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let zt={[Ii]:n.FUNC_ADD,[pu]:n.FUNC_SUBTRACT,[mu]:n.FUNC_REVERSE_SUBTRACT};zt[gu]=n.MIN,zt[xu]=n.MAX;let P={[_u]:n.ZERO,[yu]:n.ONE,[vu]:n.SRC_COLOR,[$o]:n.SRC_ALPHA,[Eu]:n.SRC_ALPHA_SATURATE,[wu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[Mu]:n.ONE_MINUS_SRC_COLOR,[Ko]:n.ONE_MINUS_SRC_ALPHA,[Tu]:n.ONE_MINUS_DST_COLOR,[bu]:n.ONE_MINUS_DST_ALPHA,[Au]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Ru]:n.CONSTANT_ALPHA,[Iu]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(F,lt,dt,bt,at,tt,At,Vt,ie,te){if(F===fi){x===!0&&(Q(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),F!==du){if(F!==p||te!==S){if((d!==Ii||_!==Ii)&&(n.blendEquation(n.FUNC_ADD),d=Ii,_=Ii),te)switch(F){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,T=null,w=null,E.set(0,0,0),I=0,p=F,S=te}return}at=at||lt,tt=tt||dt,At=At||bt,(lt!==d||at!==_)&&(n.blendEquationSeparate(zt[lt],zt[at]),d=lt,_=at),(dt!==y||bt!==v||tt!==T||At!==w)&&(n.blendFuncSeparate(P[dt],P[bt],P[tt],P[At]),y=dt,v=bt,T=tt,w=At),(Vt.equals(E)===!1||ie!==I)&&(n.blendColor(Vt.r,Vt.g,Vt.b,ie),E.copy(Vt),I=ie),p=F,S=!1}function rt(F,lt){F.side===Me?Q(n.CULL_FACE):X(n.CULL_FACE);let dt=F.side===ze;lt&&(dt=!dt),ot(dt),F.blending===ts&&F.transparent===!1?Mt(fi):Mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let bt=F.stencilWrite;a.setTest(bt),bt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function _t(F){F!==hu?(X(n.CULL_FACE),F!==C&&(F===Ec?n.cullFace(n.BACK):F===uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),C=F}function Kt(F){F!==D&&(B&&n.lineWidth(F),D=F)}function wt(F,lt,dt){F?(X(n.POLYGON_OFFSET_FILL),(V!==lt||N!==dt)&&(n.polygonOffset(lt,dt),V=lt,N=dt)):Q(n.POLYGON_OFFSET_FILL)}function Xt(F){F?X(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Ce(F){F===void 0&&(F=n.TEXTURE0+U-1),k!==F&&(n.activeTexture(F),k=F)}function he(F,lt,dt){dt===void 0&&(k===null?dt=n.TEXTURE0+U-1:dt=k);let bt=J[dt];bt===void 0&&(bt={type:void 0,texture:void 0},J[dt]=bt),(bt.type!==F||bt.texture!==lt)&&(k!==dt&&(n.activeTexture(dt),k=dt),n.bindTexture(F,lt||O[F]),bt.type=F,bt.texture=lt)}function R(){let F=J[k];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(F){vt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),vt.copy(F))}function Ut(F){Dt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Dt.copy(F))}function Ct(F,lt){let dt=c.get(lt);dt===void 0&&(dt=new WeakMap,c.set(lt,dt));let bt=dt.get(F);bt===void 0&&(bt=n.getUniformBlockIndex(lt,F.name),dt.set(F,bt))}function gt(F,lt){let bt=c.get(lt).get(F);l.get(lt)!==bt&&(n.uniformBlockBinding(lt,bt,F.__bindingPointIndex),l.set(lt,bt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},k=null,J={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,v=null,_=null,T=null,w=null,E=new Ft(0,0,0),I=0,S=!1,M=null,C=null,D=null,V=null,N=null,vt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:Q,bindFramebuffer:nt,drawBuffers:st,useProgram:pt,setBlending:Mt,setMaterial:rt,setFlipSided:ot,setCullFace:_t,setLineWidth:Kt,setPolygonOffset:wt,setScissorTest:Xt,activeTexture:Ce,bindTexture:he,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:St,texImage3D:ct,updateUBOMapping:Ct,uniformBlockBinding:gt,texStorage2D:ut,texStorage3D:It,texSubImage2D:j,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Et,scissor:mt,viewport:Ut,reset:Wt}}function Vx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):Cr("canvas")}function x(R,b,W){let j=1,it=he(R);if((it.width>W||it.height>W)&&(j=W/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(j*it.width),Et=Math.floor(j*it.height);u===void 0&&(u=g(K,Et));let ut=b?g(K,Et):u;return ut.width=K,ut.height=Et,ut.getContext("2d").drawImage(R,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Et+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,b,W,j,it=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),b===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Et=it?Er:ee.getTransfer(j);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Et===ae?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,b){let W;return R?b===null||b===Oi||b===Ks?W=n.DEPTH24_STENCIL8:b===Nn?W=n.DEPTH32F_STENCIL8:b===Js&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===Ks?W=n.DEPTH_COMPONENT24:b===Nn?W=n.DEPTH_COMPONENT32F:b===Js&&(W=n.DEPTH_COMPONENT16),W}function T(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){let b=R.target;b.removeEventListener("dispose",w),I(b),b.isVideoTexture&&h.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),M(b)}function I(R){let b=i.get(R);if(b.__webglInit===void 0)return;let W=R.source,j=f.get(W);if(j){let it=j[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(R),Object.keys(j).length===0&&f.delete(W)}i.remove(R)}function S(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let W=R.source,j=f.get(W);delete j[b.__cacheKey],o.memory.textures--}function M(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let it=0;it<b.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(b.__webglFramebuffer[j][it]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=R.textures;for(let j=0,it=W.length;j<it;j++){let K=i.get(W[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(W[j])}i.remove(R)}let C=0;function D(){C=0}function V(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function N(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function U(R,b){let W=i.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function B(R,b){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){O(W,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function q(R,b){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){O(W,R,b);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function L(R,b){let W=i.get(R);if(R.version>0&&W.__version!==R.version){X(W,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}let k={[ks]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},J={[rn]:n.NEAREST,[ku]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[Xn]:n.LINEAR_MIPMAP_LINEAR},et={[Wu]:n.NEVER,[$u]:n.ALWAYS,[Xu]:n.LESS,[Oc]:n.LEQUAL,[qu]:n.EQUAL,[Ju]:n.GEQUAL,[Yu]:n.GREATER,[Zu]:n.NOTEQUAL};function ft(R,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===Ia||b.magFilter===no||b.magFilter===Xn||b.minFilter===We||b.minFilter===Ia||b.minFilter===no||b.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,k[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,k[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,k[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,J[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==no&&b.minFilter!==Xn||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function vt(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));let j=b.source,it=f.get(j);it===void 0&&(it={},f.set(j,it));let K=N(b);if(K!==R.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[K].usedTimes++;let Et=it[R.__cacheKey];Et!==void 0&&(it[R.__cacheKey].usedTimes--,Et.usedTimes===0&&S(b)),R.__cacheKey=K,R.__webglTexture=it[K].texture}return W}function Dt(R,b,W){return Math.floor(Math.floor(R/W)/b)}function $(R,b,W,j){let K=R.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,j,b.data);else{K.sort((ct,mt)=>ct.start-mt.start);let Et=0;for(let ct=1;ct<K.length;ct++){let mt=K[Et],Ut=K[ct],Ct=mt.start+mt.count,gt=Dt(Ut.start,b.width,4),Wt=Dt(mt.start,b.width,4);Ut.start<=Ct+1&&gt===Wt&&Dt(Ut.start+Ut.count-1,b.width,4)===gt?mt.count=Math.max(mt.count,Ut.start+Ut.count-mt.start):(++Et,K[Et]=Ut)}K.length=Et+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ct=0,mt=K.length;ct<mt;ct++){let Ut=K[ct],Ct=Math.floor(Ut.start/4),gt=Math.ceil(Ut.count/4),Wt=Ct%b.width,F=Math.floor(Ct/b.width),lt=gt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Wt,F,lt,dt,W,j,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function O(R,b,W){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);let it=vt(R,b),K=b.source;e.bindTexture(j,R.__webglTexture,n.TEXTURE0+W);let Et=i.get(K);if(K.version!==Et.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let ut=ee.getPrimaries(ee.workingColorSpace),It=b.colorSpace===pi?null:ee.getPrimaries(b.colorSpace),St=b.colorSpace===pi||ut===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let ct=x(b.image,!1,s.maxTextureSize);ct=Ce(b,ct);let mt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),Ct=v(b.internalFormat,mt,Ut,b.colorSpace,b.isVideoTexture);ft(j,b);let gt,Wt=b.mipmaps,F=b.isVideoTexture!==!0,lt=Et.__version===void 0||it===!0,dt=K.dataReady,bt=T(b,ct);if(b.isDepthTexture)Ct=_(b.format===Qs,b.type),lt&&(F?e.texStorage2D(n.TEXTURE_2D,1,Ct,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ct,ct.width,ct.height,0,mt,Ut,null));else if(b.isDataTexture)if(Wt.length>0){F&&lt&&e.texStorage2D(n.TEXTURE_2D,bt,Ct,Wt[0].width,Wt[0].height);for(let at=0,tt=Wt.length;at<tt;at++)gt=Wt[at],F?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,mt,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,at,Ct,gt.width,gt.height,0,mt,Ut,gt.data);b.generateMipmaps=!1}else F?(lt&&e.texStorage2D(n.TEXTURE_2D,bt,Ct,ct.width,ct.height),dt&&$(b,ct,mt,Ut)):e.texImage2D(n.TEXTURE_2D,0,Ct,ct.width,ct.height,0,mt,Ut,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ct,Wt[0].width,Wt[0].height,ct.depth);for(let at=0,tt=Wt.length;at<tt;at++)if(gt=Wt[at],b.format!==bn)if(mt!==null)if(F){if(dt)if(b.layerUpdates.size>0){let At=Wc(gt.width,gt.height,b.format,b.type);for(let Vt of b.layerUpdates){let ie=gt.data.subarray(Vt*At/gt.data.BYTES_PER_ELEMENT,(Vt+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Vt,gt.width,gt.height,1,mt,ie)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,ct.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Ct,gt.width,gt.height,ct.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,ct.depth,mt,Ut,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Ct,gt.width,gt.height,ct.depth,0,mt,Ut,gt.data)}else{F&&lt&&e.texStorage2D(n.TEXTURE_2D,bt,Ct,Wt[0].width,Wt[0].height);for(let at=0,tt=Wt.length;at<tt;at++)gt=Wt[at],b.format!==bn?mt!==null?F?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,mt,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,at,Ct,gt.width,gt.height,0,mt,Ut,gt.data)}else if(b.isDataArrayTexture)if(F){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ct,ct.width,ct.height,ct.depth),dt)if(b.layerUpdates.size>0){let at=Wc(ct.width,ct.height,b.format,b.type);for(let tt of b.layerUpdates){let At=ct.data.subarray(tt*at/ct.data.BYTES_PER_ELEMENT,(tt+1)*at/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ct.width,ct.height,1,mt,Ut,At)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,mt,Ut,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,ct.width,ct.height,ct.depth,0,mt,Ut,ct.data);else if(b.isData3DTexture)F?(lt&&e.texStorage3D(n.TEXTURE_3D,bt,Ct,ct.width,ct.height,ct.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,mt,Ut,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,ct.width,ct.height,ct.depth,0,mt,Ut,ct.data);else if(b.isFramebufferTexture){if(lt)if(F)e.texStorage2D(n.TEXTURE_2D,bt,Ct,ct.width,ct.height);else{let at=ct.width,tt=ct.height;for(let At=0;At<bt;At++)e.texImage2D(n.TEXTURE_2D,At,Ct,at,tt,0,mt,Ut,null),at>>=1,tt>>=1}}else if(Wt.length>0){if(F&&lt){let at=he(Wt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Ct,at.width,at.height)}for(let at=0,tt=Wt.length;at<tt;at++)gt=Wt[at],F?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,mt,Ut,gt):e.texImage2D(n.TEXTURE_2D,at,Ct,mt,Ut,gt);b.generateMipmaps=!1}else if(F){if(lt){let at=he(ct);e.texStorage2D(n.TEXTURE_2D,bt,Ct,at.width,at.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Ut,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ct,mt,Ut,ct);p(b)&&d(j),Et.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function X(R,b,W){if(b.image.length!==6)return;let j=vt(R,b),it=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let K=i.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(n.TEXTURE0+W);let Et=ee.getPrimaries(ee.workingColorSpace),ut=b.colorSpace===pi?null:ee.getPrimaries(b.colorSpace),It=b.colorSpace===pi||Et===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let St=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let tt=0;tt<6;tt++)!St&&!ct?mt[tt]=x(b.image[tt],!0,s.maxCubemapSize):mt[tt]=ct?b.image[tt].image:b.image[tt],mt[tt]=Ce(b,mt[tt]);let Ut=mt[0],Ct=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Wt=v(b.internalFormat,Ct,gt,b.colorSpace),F=b.isVideoTexture!==!0,lt=K.__version===void 0||j===!0,dt=it.dataReady,bt=T(b,Ut);ft(n.TEXTURE_CUBE_MAP,b);let at;if(St){F&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Wt,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){at=mt[tt].mipmaps;for(let At=0;At<at.length;At++){let Vt=at[At];b.format!==bn?Ct!==null?F?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,Vt.width,Vt.height,Ct,gt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,Wt,Vt.width,Vt.height,0,Ct,gt,Vt.data)}}}else{if(at=b.mipmaps,F&&lt){at.length>0&&bt++;let tt=he(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ct){F?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,mt[tt].width,mt[tt].height,Ct,gt,mt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,mt[tt].width,mt[tt].height,0,Ct,gt,mt[tt].data);for(let At=0;At<at.length;At++){let ie=at[At].image[tt].image;F?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,ie.width,ie.height,Ct,gt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Wt,ie.width,ie.height,0,Ct,gt,ie.data)}}else{F?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct,gt,mt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,Ct,gt,mt[tt]);for(let At=0;At<at.length;At++){let Vt=at[At];F?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,Ct,gt,Vt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,Wt,Ct,gt,Vt.image[tt])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),K.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,W,j,it,K){let Et=r.convert(W.format,W.colorSpace),ut=r.convert(W.type),It=v(W.internalFormat,Et,ut,W.colorSpace),St=i.get(b),ct=i.get(W);if(ct.__renderTarget=b,!St.__hasExternalTextures){let mt=Math.max(1,b.width>>K),Ut=Math.max(1,b.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,It,mt,Ut,b.depth,0,Et,ut,null):e.texImage2D(it,K,It,mt,Ut,0,Et,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),wt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,ct.__webglTexture,0,Kt(b)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,ct.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(R,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let j=b.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=_(b.stencilBuffer,it),Et=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Kt(b);wt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,K,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,R)}else{let j=b.textures;for(let it=0;it<j.length;it++){let K=j[it],Et=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),It=v(K.internalFormat,Et,ut,K.colorSpace),St=Kt(b);W&&wt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,It,b.width,b.height):wt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,It,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,It,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let it=j.__webglTexture,K=Kt(b);if(b.depthTexture.format===Vs)wt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(b.depthTexture.format===Qs)wt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function pt(R){let b=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?st(b.__webglFramebuffer[0],R):st(b.__webglFramebuffer,R)}else if(W){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),nt(b.__webglDepthbuffer[j],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),nt(b.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,b,W){let j=i.get(R);b!==void 0&&Q(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&pt(R)}function P(R){let b=R.texture,W=i.get(R),j=i.get(b);R.addEventListener("dispose",E);let it=R.textures,K=R.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ut]=[];for(let It=0;It<b.mipmaps.length;It++)W.__webglFramebuffer[ut][It]=n.createFramebuffer()}else W.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)W.__webglFramebuffer[ut]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ut=0,It=it.length;ut<It;ut++){let St=i.get(it[ut]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&wt(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let It=it[ut];W.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ut]);let St=r.convert(It.format,It.colorSpace),ct=r.convert(It.type),mt=v(It.internalFormat,St,ct,It.colorSpace,R.isXRRenderTarget===!0),Ut=Kt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,mt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,W.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Q(W.__webglFramebuffer[ut][It],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,It);else Q(W.__webglFramebuffer[ut],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,It=it.length;ut<It;ut++){let St=it[ut],ct=i.get(St),mt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,ct.__webglTexture),ft(mt,St),Q(W.__webglFramebuffer,R,St,n.COLOR_ATTACHMENT0+ut,mt,0),p(St)&&d(mt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),ft(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Q(W.__webglFramebuffer[It],R,b,n.COLOR_ATTACHMENT0,ut,It);else Q(W.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ut,0);p(b)&&d(ut),e.unbindTexture()}R.depthBuffer&&pt(R)}function Mt(R){let b=R.textures;for(let W=0,j=b.length;W<j;W++){let it=b[W];if(p(it)){let K=y(R),Et=i.get(it).__webglTexture;e.bindTexture(K,Et),d(K),e.unbindTexture()}}}let rt=[],ot=[];function _t(R){if(R.samples>0){if(wt(R)===!1){let b=R.textures,W=R.width,j=R.height,it=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(R),ut=b.length>1;if(ut)for(let St=0;St<b.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let It=R.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<b.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let ct=i.get(b[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,W,j,0,0,W,j,it,n.NEAREST),l===!0&&(rt.length=0,ot.length=0,rt.push(n.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(K),ot.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<b.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let ct=i.get(b[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Kt(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ce(R,b){let W=R.colorSpace,j=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ns&&W!==pi&&(ee.getTransfer(W)===ae?(j!==bn||it!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=L,this.rebindTextures=zt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=wt}function Hx(n,t){function e(i,s=pi){let r,o=ee.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===La)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return n.BYTE;if(i===Pc)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Pa)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===$s)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Nc)return n.RGB;if(i===bn)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===js)return n.RED;if(i===Ua)return n.RED_INTEGER;if(i===Fc)return n.RG;if(i===Na)return n.RG_INTEGER;if(i===Fa)return n.RGBA_INTEGER;if(i===io||i===so||i===ro||i===oo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===za||i===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Ha||i===Ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Ha)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wa||i===Xa||i===qa||i===Ya||i===Za||i===Ja||i===$a||i===Ka||i===Qa||i===ja||i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:Gx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new ih,d={},y=e.getContextAttributes(),v=null,_=null,T=[],w=[],E=new Jt,I=null,S=new Ge;S.viewport=new Te;let M=new Ge;M.viewport=new Te;let C=[S,M],D=new ya,V=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=T[O];return X===void 0&&(X=new qs,T[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=T[O];return X===void 0&&(X=new qs,T[O]=X),X.getGripSpace()},this.getHand=function(O){let X=T[O];return X===void 0&&(X=new qs,T[O]=X),X.getHandSpace()};function U(O){let X=w.indexOf(O.inputSource);if(X===-1)return;let Q=T[X];Q!==void 0&&(Q.update(O.inputSource,O.frame,c||o),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let O=0;O<T.length;O++){let X=w[O];X!==null&&(w[O]=null,T[O].disconnect(X))}V=null,N=null,p.reset();for(let O in d)delete d[O];t.setRenderTarget(v),m=null,f=null,u=null,s=null,_=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,nt=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=y.stencil?Qs:Vs,nt=y.stencil?Ks:Oi);let pt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new kn(f.textureWidth,f.textureHeight,{format:bn,type:Un,depthTexture:new kr(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new kn(m.framebufferWidth,m.framebufferHeight,{format:bn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(O){for(let X=0;X<O.removed.length;X++){let Q=O.removed[X],nt=w.indexOf(Q);nt>=0&&(w[nt]=null,T[nt].disconnect(Q))}for(let X=0;X<O.added.length;X++){let Q=O.added[X],nt=w.indexOf(Q);if(nt===-1){for(let pt=0;pt<T.length;pt++)if(pt>=w.length){w.push(Q),nt=pt;break}else if(w[pt]===null){w[pt]=Q,nt=pt;break}if(nt===-1)break}let st=T[nt];st&&st.connect(Q)}}let L=new z,k=new z;function J(O,X,Q){L.setFromMatrixPosition(X.matrixWorld),k.setFromMatrixPosition(Q.matrixWorld);let nt=L.distanceTo(k),st=X.projectionMatrix.elements,pt=Q.projectionMatrix.elements,zt=st[14]/(st[10]-1),P=st[14]/(st[10]+1),Mt=(st[9]+1)/st[5],rt=(st[9]-1)/st[5],ot=(st[8]-1)/st[0],_t=(pt[8]+1)/pt[0],Kt=zt*ot,wt=zt*_t,Xt=nt/(-ot+_t),Ce=Xt*-ot;if(X.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ce),O.translateZ(Xt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),st[10]===-1)O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let he=zt+Xt,R=P+Xt,b=Kt-Ce,W=wt+(nt-Ce),j=Mt*P/R*he,it=rt*P/R*he;O.projectionMatrix.makePerspective(b,W,j,it,he,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function et(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,Q=O.far;p.texture!==null&&(p.depthNear>0&&(X=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),D.near=M.near=S.near=X,D.far=M.far=S.far=Q,(V!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,N=D.far),D.layers.mask=O.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let nt=O.parent,st=D.cameras;et(D,nt);for(let pt=0;pt<st.length;pt++)et(st[pt],nt);st.length===2?J(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),ft(O,D,nt)};function ft(O,X,Q){Q===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ta*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(O){return d[O]};let vt=null;function Dt(O,X){if(h=X.getViewerPose(c||o),g=X,h!==null){let Q=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let nt=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,nt=!0);for(let P=0;P<Q.length;P++){let Mt=Q[P],rt=null;if(m!==null)rt=m.getViewport(Mt);else{let _t=u.getViewSubImage(f,Mt);rt=_t.viewport,P===0&&(t.setRenderTargetTextures(_,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(_))}let ot=C[P];ot===void 0&&(ot=new Ge,ot.layers.enable(P),ot.viewport=new Te,C[P]=ot),ot.matrix.fromArray(Mt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Mt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),P===0&&(D.matrix.copy(ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),nt===!0&&D.cameras.push(ot)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(Q[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Q.length;P++){let Mt=Q[P].camera;if(Mt){let rt=d[Mt];rt||(rt=new Vr,d[Mt]=rt);let ot=u.getCameraImage(Mt);rt.sourceTexture=ot}}}}for(let Q=0;Q<T.length;Q++){let nt=w[Q],st=T[Q];nt!==null&&st!==void 0&&st.update(nt,X,c||o)}vt&&vt(O,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let $=new Ef;$.setAnimationLoop(Dt),this.setAnimationLoop=function(O){vt=O},this.dispose=function(){}}},cs=new Xe,Xx=new pe;function qx(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Vc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,y,v):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ze&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ze&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=t.get(d),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),p.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(cs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ze&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",p));let T=v.program;i.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=_.length;w<E;w++){let I=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=I.length;S<M;S++){let C=I[S];if(m(C,w,S,T)===!0){let D=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],N=0;for(let U=0;U<V.length;U++){let B=V[U],q=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+N,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,v,_,T){let w=y.value,E=v+"_"+_;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let I=T[E];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return T[E]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let E=0,I=v.length;E<I;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,C=S.length;M<C;M++){let D=S[M],V=Array.isArray(D.value)?D.value:[D.value];for(let N=0,U=V.length;N<U;N++){let B=V[N],q=x(B),L=_%T,k=L%q.boundary,J=L+k;_+=k,J!==0&&T-J<q.storage&&(_+=T-J),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=q.storage}}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var gl=class{constructor(t={}){let{canvas:e=Ku(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=$e;let w=0,E=0,I=null,S=-1,M=null,C=new Te,D=new Te,V=null,N=new Ft(0),U=0,B=e.width,q=e.height,L=1,k=null,J=null,et=new Te(0,0,B,q),ft=new Te(0,0,B,q),vt=!1,Dt=new Ys,$=!1,O=!1,X=new pe,Q=new z,nt=new Te,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function zt(){return I===null?L:1}let P=i;function Mt(A,H){return e.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let H="webgl2";if(P=Mt(H,A),P===null)throw Mt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,ot,_t,Kt,wt,Xt,Ce,he,R,b,W,j,it,K,Et,ut,It,St,ct,mt,Ut,Ct,gt,Wt;function F(){rt=new u0(P),rt.init(),Ct=new Hx(P,rt),ot=new s0(P,rt,t,Ct),_t=new kx(P,rt),ot.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Kt=new p0(P),wt=new Ax,Xt=new Vx(P,rt,_t,wt,ot,Ct,Kt),Ce=new o0(_),he=new h0(_),R=new vp(P),gt=new n0(P,R),b=new f0(P,R,Kt,gt),W=new g0(P,b,R,Kt),ct=new m0(P,ot,Xt),ut=new r0(wt),j=new Ex(_,Ce,he,rt,ot,gt,ut),it=new qx(_,wt),K=new Rx,Et=new Nx(rt),St=new e0(_,Ce,he,_t,W,m,l),It=new Bx(_,W,ot),Wt=new Yx(P,Kt,ot,_t),mt=new i0(P,rt,Kt),Ut=new d0(P,rt,Kt),Kt.programs=j.programs,_.capabilities=ot,_.extensions=rt,_.properties=wt,_.renderLists=K,_.shadowMap=It,_.state=_t,_.info=Kt}F();let lt=new sh(_,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(A){A!==void 0&&(L=A,this.setSize(B,q,!1))},this.getSize=function(A){return A.set(B,q)},this.setSize=function(A,H,Y=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,q=H,e.width=Math.floor(A*L),e.height=Math.floor(H*L),Y===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(B*L,q*L).floor()},this.setDrawingBufferSize=function(A,H,Y){B=A,q=H,L=Y,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,H,Y,Z){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,H,Y,Z),_t.viewport(C.copy(et).multiplyScalar(L).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,H,Y,Z){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,H,Y,Z),_t.scissor(D.copy(ft).multiplyScalar(L).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){_t.setScissorTest(vt=A)},this.setOpaqueSort=function(A){k=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Y=!0){let Z=0;if(A){let G=!1;if(I!==null){let ht=I.texture.format;G=ht===Fa||ht===Na||ht===Ua}if(G){let ht=I.texture.type,yt=ht===Un||ht===Oi||ht===Js||ht===Ks||ht===Da||ht===La,Rt=St.getClearColor(),Tt=St.getClearAlpha(),Bt=Rt.r,kt=Rt.g,Nt=Rt.b;yt?(g[0]=Bt,g[1]=kt,g[2]=Nt,g[3]=Tt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Bt,x[1]=kt,x[2]=Nt,x[3]=Tt,P.clearBufferiv(P.COLOR,0,x))}else Z|=P.COLOR_BUFFER_BIT}H&&(Z|=P.DEPTH_BUFFER_BIT),Y&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),St.dispose(),K.dispose(),Et.dispose(),wt.dispose(),Ce.dispose(),he.dispose(),W.dispose(),gt.dispose(),Wt.dispose(),j.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ln),lt.removeEventListener("sessionend",pr),ni.stop()};function dt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=Kt.autoReset,H=It.enabled,Y=It.autoUpdate,Z=It.needsUpdate,G=It.type;F(),Kt.autoReset=A,It.enabled=H,It.autoUpdate=Y,It.needsUpdate=Z,It.type=G}function at(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let H=A.target;H.removeEventListener("dispose",tt),At(H)}function At(A){Vt(A),wt.remove(A)}function Vt(A){let H=wt.get(A).programs;H!==void 0&&(H.forEach(function(Y){j.releaseProgram(Y)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,Z,G,ht){H===null&&(H=st);let yt=G.isMesh&&G.matrixWorld.determinant()<0,Rt=Rd(A,H,Y,Z,G);_t.setMaterial(Z,yt);let Tt=Y.index,Bt=1;if(Z.wireframe===!0){if(Tt=b.getWireframeAttribute(Y),Tt===void 0)return;Bt=2}let kt=Y.drawRange,Nt=Y.attributes.position,Qt=kt.start*Bt,ue=(kt.start+kt.count)*Bt;ht!==null&&(Qt=Math.max(Qt,ht.start*Bt),ue=Math.min(ue,(ht.start+ht.count)*Bt)),Tt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Tt.count)):Nt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Nt.count));let Ee=ue-Qt;if(Ee<0||Ee===1/0)return;gt.setup(G,Z,Rt,Y,Tt);let ge,de=mt;if(Tt!==null&&(ge=R.get(Tt),de=Ut,de.setIndex(ge)),G.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*zt()),de.setMode(P.LINES)):de.setMode(P.TRIANGLES);else if(G.isLine){let Ot=Z.linewidth;Ot===void 0&&(Ot=1),_t.setLineWidth(Ot*zt()),G.isLineSegments?de.setMode(P.LINES):G.isLineLoop?de.setMode(P.LINE_LOOP):de.setMode(P.LINE_STRIP)}else G.isPoints?de.setMode(P.POINTS):G.isSprite&&de.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ot=G._multiDrawStarts,be=G._multiDrawCounts,ne=G._multiDrawCount,cn=Tt?R.get(Tt).bytesPerElement:1,Ts=wt.get(Z).currentProgram.getUniforms();for(let hn=0;hn<ne;hn++)Ts.setValue(P,"_gl_DrawID",hn),de.render(Ot[hn]/cn,be[hn])}else if(G.isInstancedMesh)de.renderInstances(Qt,Ee,G.count);else if(Y.isInstancedBufferGeometry){let Ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,be=Math.min(Y.instanceCount,Ot);de.renderInstances(Qt,Ee,be)}else de.render(Qt,Ee)};function ie(A,H,Y){A.transparent===!0&&A.side===Me&&A.forceSinglePass===!1?(A.side=ze,A.needsUpdate=!0,Ao(A,H,Y),A.side=ci,A.needsUpdate=!0,Ao(A,H,Y),A.side=Me):Ao(A,H,Y)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),d=Et.get(Y),d.init(H),v.push(d),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),A!==Y&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Rt=ht[yt];ie(Rt,Y,G),Z.add(Rt)}else ie(ht,Y,G),Z.add(ht)}),d=v.pop(),Z},this.compileAsync=function(A,H,Y=null){let Z=this.compile(A,H,Y);return new Promise(G=>{function ht(){if(Z.forEach(function(yt){wt.get(yt).currentProgram.isReady()&&Z.delete(yt)}),Z.size===0){G(A);return}setTimeout(ht,10)}rt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let te=null;function Cn(A){te&&te(A)}function ln(){ni.stop()}function pr(){ni.start()}let ni=new Ef;ni.setAnimationLoop(Cn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(A){te=A,lt.setAnimationLoop(A),A===null?ni.stop():ni.start()},lt.addEventListener("sessionstart",ln),lt.addEventListener("sessionend",pr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,I),d=Et.get(A,v.length),d.init(H),v.push(d),X.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Dt.setFromProjectionMatrix(X,Dn,H.reversedDepth),O=this.localClippingEnabled,$=ut.init(this.clippingPlanes,O),p=K.get(A,y.length),p.init(),y.push(p),lt.enabled===!0&&lt.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&mr(ht,H,-1/0,_.sortObjects)}mr(A,H,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(k,J),pt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,pt&&St.addToRenderList(p,A),this.info.render.frame++,$===!0&&ut.beginShadows();let Y=d.state.shadowsArray;It.render(Y,A,H),$===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,G=p.transmissive;if(d.setupLights(),H.isArrayCamera){let ht=H.cameras;if(G.length>0)for(let yt=0,Rt=ht.length;yt<Rt;yt++){let Tt=ht[yt];ws(Z,G,A,Tt)}pt&&St.render(A);for(let yt=0,Rt=ht.length;yt<Rt;yt++){let Tt=ht[yt];bs(p,A,Tt,Tt.viewport)}}else G.length>0&&ws(Z,G,A,H),pt&&St.render(A),bs(p,A,H);I!==null&&E===0&&(Xt.updateMultisampleRenderTarget(I),Xt.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(_,A,H),gt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],$===!0&&ut.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function mr(A,H,Y,Z){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Dt.intersectsSprite(A)){Z&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(X);let yt=W.update(A),Rt=A.material;Rt.visible&&p.push(A,yt,Rt,Y,nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Dt.intersectsObject(A))){let yt=W.update(A),Rt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),nt.copy(yt.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(X)),Array.isArray(Rt)){let Tt=yt.groups;for(let Bt=0,kt=Tt.length;Bt<kt;Bt++){let Nt=Tt[Bt],Qt=Rt[Nt.materialIndex];Qt&&Qt.visible&&p.push(A,yt,Qt,Y,nt.z,Nt)}}else Rt.visible&&p.push(A,yt,Rt,Y,nt.z,null)}}let ht=A.children;for(let yt=0,Rt=ht.length;yt<Rt;yt++)mr(ht[yt],H,Y,Z)}function bs(A,H,Y,Z){let G=A.opaque,ht=A.transmissive,yt=A.transparent;d.setupLightsView(Y),$===!0&&ut.setGlobalState(_.clippingPlanes,Y),Z&&_t.viewport(C.copy(Z)),G.length>0&&Yi(G,H,Y),ht.length>0&&Yi(ht,H,Y),yt.length>0&&Yi(yt,H,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ws(A,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?$s:Un,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ht=d.state.transmissionRenderTarget[Z.id],yt=Z.viewport||C;ht.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let Rt=_.getRenderTarget(),Tt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(ht),_.getClearColor(N),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),pt&&St.render(Y);let kt=_.toneMapping;_.toneMapping=di;let Nt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),$===!0&&ut.setGlobalState(_.clippingPlanes,Z),Yi(A,Y,Z),Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,Ee=H.length;ue<Ee;ue++){let ge=H[ue],de=ge.object,Ot=ge.geometry,be=ge.material,ne=ge.group;if(be.side===Me&&de.layers.test(Z.layers)){let cn=be.side;be.side=ze,be.needsUpdate=!0,Eo(de,Y,Z,Ot,be,ne),be.side=cn,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht))}_.setRenderTarget(Rt,Tt,Bt),_.setClearColor(N,U),Nt!==void 0&&(Z.viewport=Nt),_.toneMapping=kt}function Yi(A,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ht=A.length;G<ht;G++){let yt=A[G],Rt=yt.object,Tt=yt.geometry,Bt=yt.group,kt=yt.material;kt.allowOverride===!0&&Z!==null&&(kt=Z),Rt.layers.test(Y.layers)&&Eo(Rt,H,Y,Tt,kt,Bt)}}function Eo(A,H,Y,Z,G,ht){A.onBeforeRender(_,H,Y,Z,G,ht),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,H,Y,Z,A,ht),G.transparent===!0&&G.side===Me&&G.forceSinglePass===!1?(G.side=ze,G.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,G,A,ht),G.side=ci,G.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,G,A,ht),G.side=Me):_.renderBufferDirect(Y,H,Z,G,A,ht),A.onAfterRender(_,H,Y,Z,G,ht)}function Ao(A,H,Y){H.isScene!==!0&&(H=st);let Z=wt.get(A),G=d.state.lights,ht=d.state.shadowsArray,yt=G.state.version,Rt=j.getParameters(A,G.state,ht,H,Y),Tt=j.getProgramCacheKey(Rt),Bt=Z.programs;Z.environment=A.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(A.isMeshStandardMaterial?he:Ce).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",tt),Bt=new Map,Z.programs=Bt);let kt=Bt.get(Tt);if(kt!==void 0){if(Z.currentProgram===kt&&Z.lightsStateVersion===yt)return Bh(A,Rt),kt}else Rt.uniforms=j.getUniforms(A),A.onBeforeCompile(Rt,_),kt=j.acquireProgram(Rt,Tt),Bt.set(Tt,kt),Z.uniforms=Rt.uniforms;let Nt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),Bh(A,Rt),Z.needsLights=Pd(A),Z.lightsStateVersion=yt,Z.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.directionalShadowMap.value=G.state.directionalShadowMap,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotShadowMap.value=G.state.spotShadowMap,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMap.value=G.state.pointShadowMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=kt,Z.uniformsList=null,kt}function Oh(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=nr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Bh(A,H){let Y=wt.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Rd(A,H,Y,Z,G){H.isScene!==!0&&(H=st),Xt.resetTextureUnits();let ht=H.fog,yt=Z.isMeshStandardMaterial?H.environment:null,Rt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ns,Tt=(Z.isMeshStandardMaterial?he:Ce).get(Z.envMap||yt),Bt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,ue=!!Y.morphAttributes.color,Ee=di;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=ge!==void 0?ge.length:0,Ot=wt.get(Z),be=d.state.lights;if($===!0&&(O===!0||A!==M)){let Je=A===M&&Z.id===S;ut.setState(Z,A,Je)}let ne=!1;Z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==be.state.version||Ot.outputColorSpace!==Rt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==Tt||Z.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==kt||Ot.morphTargets!==Nt||Ot.morphNormals!==Qt||Ot.morphColors!==ue||Ot.toneMapping!==Ee||Ot.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Ot.__version=Z.version);let cn=Ot.currentProgram;ne===!0&&(cn=Ao(Z,H,G));let Ts=!1,hn=!1,gr=!1,we=cn.getUniforms(),yn=Ot.uniforms;if(_t.useProgram(cn.program)&&(Ts=!0,hn=!0,gr=!0),Z.id!==S&&(S=Z.id,hn=!0),Ts||M!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",A.projectionMatrix),we.setValue(P,"viewMatrix",A.matrixWorldInverse);let nn=we.map.cameraPosition;nn!==void 0&&nn.setValue(P,Q.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,hn=!0,gr=!0)}if(G.isSkinnedMesh){we.setOptional(P,G,"bindMatrix"),we.setOptional(P,G,"bindMatrixInverse");let Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),we.setValue(P,"boneTexture",Je.boneTexture,Xt))}G.isBatchedMesh&&(we.setOptional(P,G,"batchingTexture"),we.setValue(P,"batchingTexture",G._matricesTexture,Xt),we.setOptional(P,G,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",G._indirectTexture,Xt),we.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",G._colorsTexture,Xt));let vn=Y.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ct.update(G,Y,cn),(hn||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,we.setValue(P,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yn.envMap.value=Tt,yn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),hn&&(we.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Id(yn,gr),ht&&Z.fog===!0&&it.refreshFogUniforms(yn,ht),it.refreshMaterialUniforms(yn,Z,L,q,d.state.transmissionRenderTarget[A.id]),nr.upload(P,Oh(Ot),yn,Xt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(nr.upload(P,Oh(Ot),yn,Xt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(P,"center",G.center),we.setValue(P,"modelViewMatrix",G.modelViewMatrix),we.setValue(P,"normalMatrix",G.normalMatrix),we.setValue(P,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Je=Z.uniformsGroups;for(let nn=0,ql=Je.length;nn<ql;nn++){let Zi=Je[nn];Wt.update(Zi,cn),Wt.bind(Zi,cn)}}return cn}function Id(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Pd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,H,Y){let Z=wt.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),wt.get(A.texture).__webglTexture=H,wt.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Y=wt.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let Dd=P.createFramebuffer();this.setRenderTarget=function(A,H=0,Y=0){I=A,w=H,E=Y;let Z=!0,G=null,ht=!1,yt=!1;if(A){let Tt=wt.get(A);if(Tt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Tt.__webglFramebuffer===void 0)Xt.setupRenderTarget(A);else if(Tt.__hasExternalTextures)Xt.rebindTextures(A,wt.get(A.texture).__webglTexture,wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(Tt.__boundDepthTexture!==Nt){if(Nt!==null&&wt.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(A)}}let Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(yt=!0);let kt=wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?G=kt[H][Y]:G=kt[H],ht=!0):A.samples>0&&Xt.useMultisampledRTT(A)===!1?G=wt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[Y]:G=kt,C.copy(A.viewport),D.copy(A.scissor),V=A.scissorTest}else C.copy(et).multiplyScalar(L).floor(),D.copy(ft).multiplyScalar(L).floor(),V=vt;if(Y!==0&&(G=Dd),_t.bindFramebuffer(P.FRAMEBUFFER,G)&&Z&&_t.drawBuffers(A,G),_t.viewport(C),_t.scissor(D),_t.setScissorTest(V),ht){let Tt=wt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,Y)}else if(yt){let Tt=H;for(let Bt=0;Bt<A.textures.length;Bt++){let kt=wt.get(A.textures[Bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Bt,kt.__webglTexture,Y,Tt)}}else if(A!==null&&Y!==0){let Tt=wt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(A,H,Y,Z,G,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){_t.bindFramebuffer(P.FRAMEBUFFER,Tt);try{let Bt=A.textures[Rt],kt=Bt.format,Nt=Bt.type;if(!ot.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Z&&Y>=0&&Y<=A.height-G&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt),P.readPixels(H,Y,Z,G,Ct.convert(kt),Ct.convert(Nt),ht))}finally{let Bt=I!==null?wt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,Z,G,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt)if(H>=0&&H<=A.width-Z&&Y>=0&&Y<=A.height-G){_t.bindFramebuffer(P.FRAMEBUFFER,Tt);let Bt=A.textures[Rt],kt=Bt.format,Nt=Bt.type;if(!ot.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.bufferData(P.PIXEL_PACK_BUFFER,ht.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt),P.readPixels(H,Y,Z,G,Ct.convert(kt),Ct.convert(Nt),0);let ue=I!==null?wt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,ue);let Ee=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qu(P,Ee,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ht),P.deleteBuffer(Qt),P.deleteSync(Ee),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,Y=0){let Z=Math.pow(2,-Y),G=Math.floor(A.image.width*Z),ht=Math.floor(A.image.height*Z),yt=H!==null?H.x:0,Rt=H!==null?H.y:0;Xt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,yt,Rt,G,ht),_t.unbindTexture()};let Ld=P.createFramebuffer(),Ud=P.createFramebuffer();this.copyTextureToTexture=function(A,H,Y=null,Z=null,G=0,ht=null){ht===null&&(G!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=G,G=0):ht=0);let yt,Rt,Tt,Bt,kt,Nt,Qt,ue,Ee,ge=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(Y!==null)yt=Y.max.x-Y.min.x,Rt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,kt=Y.min.y,Nt=Y.isBox3?Y.min.z:0;else{let vn=Math.pow(2,-G);yt=Math.floor(ge.width*vn),Rt=Math.floor(ge.height*vn),A.isDataArrayTexture?Tt=ge.depth:A.isData3DTexture?Tt=Math.floor(ge.depth*vn):Tt=1,Bt=0,kt=0,Nt=0}Z!==null?(Qt=Z.x,ue=Z.y,Ee=Z.z):(Qt=0,ue=0,Ee=0);let de=Ct.convert(H.format),Ot=Ct.convert(H.type),be;H.isData3DTexture?(Xt.setTexture3D(H,0),be=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xt.setTexture2DArray(H,0),be=P.TEXTURE_2D_ARRAY):(Xt.setTexture2D(H,0),be=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let ne=P.getParameter(P.UNPACK_ROW_LENGTH),cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ts=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),gr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);let we=A.isDataArrayTexture||A.isData3DTexture,yn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let vn=wt.get(A),Je=wt.get(H),nn=wt.get(vn.__renderTarget),ql=wt.get(Je.__renderTarget);_t.bindFramebuffer(P.READ_FRAMEBUFFER,nn.__webglFramebuffer),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let Zi=0;Zi<Tt;Zi++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(A).__webglTexture,G,Nt+Zi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(H).__webglTexture,ht,Ee+Zi)),P.blitFramebuffer(Bt,kt,yt,Rt,Qt,ue,yt,Rt,P.DEPTH_BUFFER_BIT,P.NEAREST);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||wt.has(A)){let vn=wt.get(A),Je=wt.get(H);_t.bindFramebuffer(P.READ_FRAMEBUFFER,Ld),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ud);for(let nn=0;nn<Tt;nn++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,G,Nt+nn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,G),yn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,ht,Ee+nn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,ht),G!==0?P.blitFramebuffer(Bt,kt,yt,Rt,Qt,ue,yt,Rt,P.COLOR_BUFFER_BIT,P.NEAREST):yn?P.copyTexSubImage3D(be,ht,Qt,ue,Ee+nn,Bt,kt,yt,Rt):P.copyTexSubImage2D(be,ht,Qt,ue,Bt,kt,yt,Rt);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(be,ht,Qt,ue,Ee,yt,Rt,Tt,de,Ot,ge.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(be,ht,Qt,ue,Ee,yt,Rt,Tt,de,ge.data):P.texSubImage3D(be,ht,Qt,ue,Ee,yt,Rt,Tt,de,Ot,ge):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ht,Qt,ue,yt,Rt,de,Ot,ge.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ht,Qt,ue,ge.width,ge.height,de,ge.data):P.texSubImage2D(P.TEXTURE_2D,ht,Qt,ue,yt,Rt,de,Ot,ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,ne),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ts),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gr),ht===0&&H.generateMipmaps&&P.generateMipmap(be),_t.unbindTexture()},this.initRenderTarget=function(A){wt.get(A).__webglFramebuffer===void 0&&Xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xt.setTextureCube(A,0):A.isData3DTexture?Xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xt.setTexture2DArray(A,0):Xt.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){w=0,E=0,I=null,_t.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var mi=[{name:"Solara GT",description:"Low, wide and rear-driven. Feed in the throttle as the road opens up.",color:16729367,length:4.54,width:1.96,height:1.31,wheelbase:2.72,track:1.64,radius:.349,mass:1525,power:357,drive:"RWD"},{name:"Mistral S",description:"A quick four-door with all-wheel grip for the tight turns.",color:2320340,length:4.86,width:1.9,height:1.47,wheelbase:2.9,track:1.6,radius:.344,mass:1740,power:276,drive:"AWD"},{name:"Atlas R",description:"A tall, heavy SUV with long suspension travel and all-wheel drive.",color:9741706,length:4.91,width:2.01,height:1.8,wheelbase:2.94,track:1.69,radius:.394,mass:2190,power:265,drive:"AWD"}],{abs:Pe,cos:Zn,sin:je,sqrt:oh,PI:Yn,max:ho,min:ah,exp:co,floor:Zx}=Math,Jn=2*Yn,Ze=(n,t,e)=>n+(t-n)*e,fs=n=>ah(1,ho(0,n)),Jx=(n,t,e)=>n.map((i,s)=>Ze(i,t[s],e)),se=593170,$x=1645858,zi=5265767,Fn=12109780,sr=15077913,lh=15267583,wn=2304307,pn=[-1,1],Kx=new Ft,ds=(...n)=>new z(...n),uo=class{constructor(){this.parts=new Map}patch(t,e,i,s,r){this.parts.has(t)||this.parts.set(t,{p:[],c:[],i:[]});let{p:o,c:a,i:l}=this.parts.get(t),c=Kx.set(e);for(let h=0;h<=s;h++)for(let u=0;u<=i;u++){let f=o.length/3,m=r(u/i,h/s,u,h);o.push(m[0],m[1],m[2]);let g=m[3]??1;a.push(c.r*g,c.g*g,c.b*g),u&&h&&l.push(f-i-2,f-i-1,f,f-i-2,f,f-1)}}quad(t,e,i,s,r,o){this.patch(t,e,1,1,(a,l)=>l?a?r:o:a?s:i)}box(t,e,i,s,r,o,a,l,c){let h=[];for(let u=0;u<8;u++){let f=ds((u&1?.5:-.5)*o,(u&2?.5:-.5)*a,(u&4?.5:-.5)*l);c&&f.applyEuler(c),h.push([f.x+i,f.y+s,f.z+r])}for(let u of[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3]])this.quad(t,e,...u.map(f=>h[f]))}rod(t,e,i,s,r,o=7,a=r,l=!1){let c=ds(...s).sub(ds(...i)).normalize(),h=ds(0,Pe(c.y)<.9?1:0,Pe(c.y)<.9?0:1).cross(c).normalize(),u=c.cross(h).normalize(),f=(m,g,x)=>m.map((p,d)=>p+x*(h.getComponent(d)*Zn(Jn*g)+u.getComponent(d)*je(Jn*g)));this.patch(t,e,o,1,(m,g)=>g?f(s,m,a):f(i,m,r)),l&&this.patch(t,e,o,1,(m,g)=>g?f(s,m,a):s)}line(t,e,i,s,r=5){for(let o=1;o<i.length;o++)this.rod(t,e,i[o-1],i[o],s,r)}finish(t,e=!0){for(let[i,{p:s,c:r,i:o}]of this.parts){let a=new me;a.setAttribute("position",new $t(s,3)),a.setAttribute("color",new $t(r,3)),a.setIndex(o),a.computeVertexNormals();let l=new re(a,i);l.castShadow=e&&!i.isMeshBasicMaterial,l.receiveShadow=!i.isMeshBasicMaterial,t.add(l)}}};function Pf(n,t,e,i,s,r,o,a,l){let{tire:c,metal:h,sport:u,suv:f}=t,m=(T,w,E)=>[i+e*T,s+w,r+E],g=a*.5,x=o*(f?.624:u?.765:.725),p=l?14:38,d=(T,w,E)=>m(E,w*Zn(T),w*je(T)),y=(T,w,E,I,S,M)=>n.patch(T,w,p,1,(C,D)=>d(C*Jn,D?M:I,D?S:E)),v=l?[[-g,.67],[-g,.91],[g,.98],[g,x/o]]:[[-g*.94,.62],[-g,.875],[-g*.9,.98],[-g*.77,1],[-g*.24,1],[-g*.22,.977],[-g*.15,.977],[-g*.13,1],[g*.22,1],[g*.24,.977],[g*.31,.977],[g*.33,1],[g*.78,1],[g*.94,.975],[g,.905],[g*.99,.852],[g*.95,x/o]];for(let T=1;T<v.length;T++){let[w,E]=v[T-1],[I,S]=v[T];y(c,E===.977?se:$x,w,E*o,I,S*o)}if(y(c,se,-g,o*.78,-g,0),y(h,se,g*.94,x,g*.82,0),y(h,f?zi:Fn,g*.968,x,g*.976,x*.935),!l){y(h,zi,g*.83,x*.79,g*.85,0),y(h,wn,g*.86,x*.6,g*.86,x*.36),y(c,2632498,g*1.007,o*.895,g*1.007,o*.883);for(let T=0;T<22;T++){let w=T*Jn/22,E=d(w,x*.71,g*.84);n.rod(c,se,E,[E[0]+.004*e,E[1],E[2]],.005,4,.005,!0)}}let _=u?5:f?6:8;for(let T=0;T<_;T++){let w=Jn*T/_;for(let E of u&&!l?pn:[0]){let I=E*.205+(f?0:.09),S=w+I,M=f?.235:.101,C=(B,q,L)=>d(B,q*x,g*L),D=C(w-.22,.186,.96),V=C(w+.22,.186,.96),N=C(S+M,.958,1.015),U=C(S-M,.958,1.015);n.quad(h,f?zi:7502215,D,V,N,U),l||(n.quad(h,Fn,D,C(w-.13,.19,.977),C(S-.39*M,.95,1.028),U),n.quad(h,wn,N,V,C(w+.22,.19,.78),C(S+M,.958,.79)))}l||n.rod(h,Fn,d(w,x*.185,g*.965),d(w,x*.185,g*1.02),.006,6,.006,!0)}n.rod(h,wn,m(g*.85,0,0),m(g*1.02,0,0),x*.16,12,x*.15,!0),l||n.rod(h,u?14829601:Fn,m(g,0,0),m(g*1.03,0,0),x*.087,6,x*.087,!0)}function Qx(n,t,e){let{spec:i,color:s,paint:r,glass:o,metal:a,tire:l,lights:c,brakes:h,tail:u,lod:f,sport:m,suv:g}=t,x=i.width/2,p=i.length/2,d=i.wheelbase/2,y=i.radius,v=i.height,_=g?.254:m?.128:.16,T=y+(g?.088:.05),w=g?.078:.129,E=$=>co(-(((Pe($)-d)/.58)**2)),I=$=>x*(.961+.04*E($)-(g?.048:.076)*($/p)**10),S=($,O)=>$-Math.sign($)*w*Pe(O)**3*fs((Pe($)-p+.45)/.45)**2,M=$=>{let O=$/p;return(g?1.107:m?.886:.938)+(g?.068:.085)*O-.139*ah(O,0)**6-.041*ho(O,0)**8},C=($,O)=>M($)-.022*O*O-(g?.063:.078)*O**10+E($)*co(-(((Pe(O)-.836)/.242)**2))*(m?.116:.072),D=($,O,X=0)=>[O*I($),C($,O)+X,S($,O)],V=$=>Pe(Pe($)-d)>T?_:y+oh(ho(0,T*T-(Pe($)-d)**2)),N=($,O,X,Q=0)=>{let nt=Ze(V(O),C(O,1),X),pt=(1-fs((V(O)-_)*6))*fs((p-Pe(O))*4)*(g?.57:1),zt=I(O)-pt*(.052*(1-X)**2+.027*co(-(((X-.29)/.22)**2))-.012*co(-(((X-.8)/.1)**2)));return[$*(zt+Q),nt,S(O,1)]},U=[-p,p];for(let $=1;$<(f?20:54);$++){let O=Ze(-p,p,$/(f?20:54));Pe(Pe(O)-d)>T+.02&&U.push(O)}for(let $ of pn){U.push($*d-T-.006,$*d+T+.006);let O=f?9:22;for(let X=0;X<=O;X++)U.push($*d+(T-1e-6)*Zn(Yn*X/O))}U.sort(($,O)=>$-O),n.patch(r,s,f?12:34,U.length-1,($,O,X,Q)=>D(U[Q],$*2-1)),n.box(l,se,0,_+.034,0,i.track-.39,.07,i.length-.4);for(let $ of pn){let O=f?[0,.38,.8,1]:[0,.062,.18,.29,.46,.71,.8,.9,1];n.patch(r,s,U.length-1,O.length-1,(Q,nt,st,pt)=>{let zt=O[pt];return[...N($,U[st],zt),.52+.48*oh(zt)]}),n.patch(l,se,U.length-1,1,(Q,nt,st)=>{let pt=N($,U[st],0);return nt&&(pt[0]=$*(x-.39)),pt}),n.patch(g?a:r,g?wn:s,U.length-1,1,(Q,nt,st)=>{let pt=U[st],zt=N($,pt,0,.006),P=g?.039:.017,Mt=Math.asin(ho(-1,ah(1,(pt-Math.sign(pt)*d)/T)));return nt&&V(pt)>_&&(zt[1]+=P*Zn(Mt),zt[2]+=P*je(Mt)),zt}),n.box(a,wn,$*(x-.063),_+.041,0,.09,.08,2*(d-T));let X=y+T+.029;for(let Q of pn)n.box(l,se,$*(x-.375),(X+_)/2,Q*d,.08,X-_,2*T+.03);if(!f){n.box(a,g?Fn:se,$*(x-.024),_+.019,0,.06,.038,2*(d-T-.04));for(let Q of pn)n.box(l,se,$*(x-.22),_+.07,Q*(p-.22),.22,.14,.174)}}let B=g?-1.19:m?-1.015:-1.18,q=g?2.33:m?1.72:1.815,L=g?-.49:m?-.115:-.316,k=g?1.967:m?.666:1.083,J=x*(g?.814:m?.714:.738),et=g?.933:.902,ft=$=>v-.034-.067*$**4;function vt($,O,X,Q=0){let nt=($?q:B)+($?-1:1)*O*O*(g?.082:.153),st=($?k:L)+($?-1:1)*.058*O*O,pt=D(nt,O*et);return[Ze(pt[0],J*O,X),Ze(pt[1]-.006,ft(O),X)+je(Yn*X)*.036+Q,Ze(nt,st,X)+($?1:-1)*Q]}for(let $ of[!1,!0]){let O=(Q,nt,st)=>vt($,Q,nt,st);n.patch(r,s,f?8:18,5,(Q,nt)=>O(Q*2-1,nt,0));let X=$&&m?.824:.945;if(n.patch(o,1320248,f?8:18,6,(Q,nt)=>[...O((2*Q-1)*X,Ze(.065,.944,nt),.009),.48+nt*.54]),!f){if($)for(let Q=1;Q<10;Q++)n.patch(o,2897218,12,1,(nt,st)=>O((2*nt-1)*X,.09+.08*Q+.003*st,.011));else for(let Q of pn)n.line(a,se,[O(Q*.5,.072,.016),O(Q*.375,.14,.016),O(Q*.018,.124,.016)],.009);for(let Q of pn){let nt=.67*Q;for(let st=0;st<10;st++){let pt=Jn*st/10,zt=.08+.11*je(st*4)**2,P=rt=>O(nt+Zn(pt)*zt*rt,.34+je(pt)*zt*1.39*rt,.014),Mt=P(.51);Mt[0]+=.016*Zn(st),e.line(a,10200500,[P(0),Mt,P(1)],.0019,3)}}}}let Dt=($,O,X=0)=>[J*$,ft($)+.034*je(Yn*O)+X,Ze(L+.058*$*$,k-.058*$*$,O)];n.patch(r,s,14,f?4:10,($,O)=>Dt(2*$-1,O)),f||(m||n.patch(o,1187371,12,8,($,O)=>Dt(1.62*$-.81,Ze(.07,.81,O),.007)),n.box(a,wn,0,v-.012,k-.161,.046,.071,.122,new Xe(.31,0,0)));for(let $ of pn){let O=(Q,nt,st=0)=>{let pt=vt(!1,$,nt),zt=vt(!0,$,nt),[P,Mt,rt]=Jx(pt,zt,Q),ot=je(Yn*Q);return[P+$*(st+.027*ot),Mt+.034*ot*nt+.031*ot*(1-nt),rt]};n.patch(r,s,12,1,(Q,nt)=>{let st=O(Q,0);return st[1]-=nt*.13,st}),n.patch(r,s,12,6,(Q,nt)=>O(Q,nt));let X=(Q,nt,st)=>O(Ze(.032,g?.925:m?.831:.908,Q),Ze(.086,.91,nt),st);if(n.patch(o,1648697,f?6:12,5,(Q,nt)=>[...X(Q,nt,.009),.41+.61*nt]),!f){for(let Mt of[0,1])n.line(a,m?se:Fn,Array.from({length:13},(rt,ot)=>X(ot/12,Mt,.012)),.007);for(let Mt of m?[.718]:g?[.375,.749]:[.468])n.patch(a,se,1,5,(rt,ot)=>X(Mt+(rt-.5)*.047,ot,.018));if(g){for(let Mt of[.1,.85])n.box(a,se,...Dt($*.88,Mt,.03),.055,.072,.16);n.line(a,Fn,Array.from({length:13},(Mt,rt)=>Dt($*.88,.095+rt*.064,.071)),.026)}let Q=(Mt,rt,ot=.006)=>N($,Mt,rt,ot),nt=m?.746:g?-.04:.082;for(let Mt of m?[-.836,nt]:[-.905,nt,.923])n.line(l,se,Array.from({length:13},(rt,ot)=>Q(Mt-.048*je(Yn*ot/12),ot/12)),.0045,4);for(let Mt of m?[nt-.163]:[nt-.149,.788]){let rt=Q(Mt,.778,.011);n.box(a,se,...rt,.026,.036,.179),rt[0]+=.012*$,rt[1]+=.007,n.box(m?r:a,m?s:Fn,...rt,.022,.021,.169)}if(m){let Mt=(rt,ot)=>Q(rt,ot,.017);n.quad(a,se,Mt(.47,.2),Mt(.85,.71),Mt(.93,.653),Mt(.816,.178));for(let rt=0;rt<3;rt++)n.line(a,zi,[Mt(.653+.076*rt,.22),Mt(.823+.032*rt,.58)],.009)}let st=X(.045,.19,.022),pt=$*(x+.065),zt=st[1]+.038,P=st[2]+.04;n.rod(a,se,st,[pt,zt,P],.033,8,.043),n.patch(r,s,16,9,(Mt,rt)=>[pt+.129*Zn(Mt*Jn)*je(rt*Yn),zt+.068*Zn(rt*Yn),P+.084*je(Mt*Jn)*je(rt*Yn)]),n.patch(o,6386307,14,1,(Mt,rt)=>[pt+.104*Zn(Mt*Jn)*rt,zt+.051*je(Mt*Jn)*rt,P+.069+.017*(1-rt)]),n.rod(c,lh,[pt-.078,zt-.016,P-.074],[pt+.078,zt-.016,P-.074],.006)}}jx(n,t,{L:p,W:x,top:C,skin:D,width:I,bend:S,clearance:_,roof:Dt,window:vt});for(let{p:$}of n.parts.values())for(let O=0;O<$.length;O+=3){let X=$[O],Q=$[O+1],nt=$[O+2],st=fs((Pe(nt)-p+.41)/.31);if(!st)continue;let pt=st*st*(3-2*st),zt=Pe(X/x)**5,P=fs((Q-_)/(nt>0?.81:.63)),Mt=co(-(((P-.49)/.147)**2));$[O]*=1-pt*(.056*(1-P)**2+.029*Mt),$[O+2]-=Math.sign(nt)*pt*(.19*zt+.071*(1-P)**5+.032*Mt+.014*P**8)}}function jx(n,t,{L:e,W:i,top:s,skin:r,width:o,bend:a,clearance:l,roof:c,window:h}){let{color:u,paint:f,glass:m,metal:g,lights:x,brakes:p,tail:d,lod:y,sport:v,suv:_}=t;for(let T of pn){let w=T>0,E=T*e,I=o(E),S=s(E,0),M=(N,U,B=0)=>[N*I,U,a(E,N)+T*B],C=(N,U,B,q,L,k,J=.012,et=0)=>n.patch(N,U,y?4:14,1,(ft,vt)=>M(Ze(B+et*vt,q-et*vt,ft),Ze(L,k,vt),J));n.patch(f,u,y?12:34,4,(N,U)=>[...M(N*2-1,Ze(l,s(E,N*2-1),U)),.42+.58*oh(U)]);let D=S-(w?.153:.112),V=w?.33:D-.118;if(C(g,se,-1,1,l,l+.066,.014),C(g,wn,-.86,.86,l+.015,w?_?.403:.336:V,.026,.152),w){C(g,se,-.95,.95,D-.086,D+.071,.024,.036),C(d,16715797,-.82,.82,D+.017,D+.035,.031);let N=_?.565:v?.475:.518;if(C(g,1383461,-.355,.355,N-.094,N+.101,.016,-.045),!y){C(g,se,-.284,.284,N-.074,N+.079,.023),C(g,15001832,-.265,.265,N-.061,N+.064,.029),C(g,2578844,-.264,-.227,N-.059,N+.063,.031);let U=["111101101101111","110010010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001001001001"];["101101111101101","111001010100111","101111111111101","000000111000000",U[0],U[v?2:_?5:1],U[v?7:4]].forEach((q,L)=>{for(let k=0;k<15;k++)q[k]==="1"&&n.box(g,1120553,-.171+.061*L+.014*(k%3),N+.027-.014*Zx(k/3),e+.034,.0144,.015,.005)});for(let q of[-.46,-.28,0,.28,.46])n.box(g,se,q,l+.056,e-.074,.018,.147,.273);if(C(g,se,-.5,.5,l+.072,l+.143,.033,.065),_)n.box(g,wn,...c(0,1,-.02),1.6,.057,.23);else{n.patch(g,wn,28,2,(q,L)=>{let k=q*2-1;return[k*i*.89,S+.017+.045*L-.041*k*k,e-.17+.212*L-.094*k*k]}),n.patch(g,se,28,1,(q,L)=>{let k=q*2-1;return[k*i*.89,S+.061-.031*L-.041*k*k,e+.042-.094*k*k]});for(let q of pn)n.box(g,wn,q*.53,S+.012,e-.12,.112,.069,.125)}n.patch(p,sr,12,1,(q,L)=>h(!0,(q*2-1)*.274,.84+L*.04,.02))}}else if(C(g,se,-.627,.627,l+.054,D-.032,.026,.14),!y)for(let N=1;N<7;N++){let U=N/7,B=.61-.14*U,q=Ze(l+.064,D-.04,U);C(g,N===6&&!v?Fn:wn,-B,B,q,q+.012,.031)}for(let N of pn){let U=(B,q,L=.036)=>M(B*N,q,L);if(w){let B=D,q=(L,k,J,et)=>n.line(L,k,J.map(([ft,vt])=>U(ft,B+vt,.041)),et);if(v){if(q(p,sr,[[.333,.03],[.62,.03],[.87,.041],[.8,-.041],[.506,-.042]],.016),!y)for(let L=0;L<4;L++)q(d,16716827,[[.539+.066*L,.008],[.496+.066*L,-.024]],.009)}else _?(q(p,sr,[[.54,.032],[.862,.033],[.89,-.172]],.029),q(d,sr,[[.56,-.031],[.8,-.033],[.822,-.147]],.014)):q(p,sr,[[.423,.041],[.88,.033],[.818,-.029],[.6,-.048]],.024);if(!y){if(n.line(d,sr,[U(.773,.378),U(.951,.395)],.011),v){n.quad(g,wn,U(.718,.375),U(.922,.4),U(.902,.632),U(.812,.601)),n.quad(g,se,U(.764,.414,.042),U(.895,.427,.042),U(.884,.607,.042),U(.822,.585,.042));for(let k=0;k<4;k++){let J=.437+k*.039;n.line(g,zi,[U(.775+.016*k,J,.051),U(.889,J+.012,.051)],.007,4)}n.line(g,se,[U(.392,.406),U(.464,.398),U(.53,.348),U(.861,.34)],.007)}let L=l+.111;for(let k of v?[.58,.718]:[.668]){let J=v?.062:.078;n.rod(g,zi,U(k,L,-.049),U(k,L,.067),J*1.15,20,J,!0),n.rod(g,Fn,U(k,L,.067),U(k,L,.079),J,20,J,!0),n.rod(g,se,U(k,L,.079),U(k,L,.081),J*.817,20,J*.827,!0)}for(let k=0;k<4;k++){let J=k/4,et=B-.018*k;n.rod(g,k===3?se:Fn,U(.048-.009*k,et,.048),U(.134-.024*k,et+.027,.048),.005,5,.003)}}}else{let B=D;if(n.quad(g,se,U(.44,B-.057),U(.942,B-.094),U(.917,B+.05),U(.36,B+.019)),n.line(x,lh,[U(.41,B+.016,.06),U(.64,B+.02,.06),U(.88,B+.033,.06),U(.912,B-.048,.055)],.015),!y){n.quad(g,se,U(.615,l+.066),U(.942,l+.096),U(.909,B-.124),U(.762,B-.109));for(let L=0;L<3;L++){let k=.539+L*.115;n.rod(g,zi,U(k,B-.024,.026),U(k,B-.024,.059),.033,10,.033,!0),n.rod(x,lh,U(k,B-.024,.059),U(k,B-.024,.061),.024,10,.024,!0)}for(let L=0;L<3;L++)n.line(g,zi,[U(.728,l+.093+L*.049,.047),U(.91,l+.093+L*.049,.047)],.007);let q=[];for(let L=0;L<14;L++)q.push(r(Ze(-e+.09,-1.109,L/13),N*(.46+.242*L/13),.002));if(n.line(g,3483953,q,.003,4),v)for(let L=0;L<5;L++)n.patch(g,se,5,1,(k,J)=>r(-1.63+L*.056+.024*J+.061*k,N*(.36+.16*k),.004))}}}}}function t_(n){let e=new Uint8Array(16384);for(let o=0;o<4096;o++){let a=Pe(o%64-31.5)/32,l=Pe(Math.floor(o/64)-31.5)/32;e[o*4+3]=255*fs((1-a**4-l**6)*1.18)**2}let i=new Pi(e,64,64);i.magFilter=We,i.minFilter=We,i.needsUpdate=!0;let s=new is(n.width*1.32,n.length*1.19).rotateX(-Yn/2),r=new re(s,new Be({map:i,transparent:!0,opacity:.59,depthWrite:!1}));return r.position.y=.025,r}function rr(n,t=n.color,e=!1){let i=new Ae,s=new Ae,r=[],o=new Ae,a=t_(n);i.add(s,o,a),o.visible=!1;let l=(B,q)=>new Sn({roughness:B,metalness:q,side:Me,vertexColors:!0}),c=()=>new Be({vertexColors:!0,side:Me,toneMapped:!1}),h=e?l(.34,.31):new qr({roughness:.192,metalness:.41,clearcoat:1,clearcoatRoughness:.073,side:Me,vertexColors:!0}),u=l(.067,.23),f=e?h:l(.32,.58),m=e?h:l(.8,.03),g=e?h:c(),x=c(),p=e?x:c(),d=n.height<1.4,y=n.height>1.6,v={spec:n,color:t,paint:h,glass:u,metal:f,tire:m,lights:g,brakes:x,tail:p,lod:e,sport:d,suv:y},_=new uo,T=new uo;Qx(_,v,T);for(let B of pn)for(let q of pn){let L=q*n.track/2,k=n.radius,J=B*n.wheelbase/2,et=n.width-n.track-.025;if(e)Pf(_,v,q,L,k,J,k,et,!0);else{let ft=new Ae,vt=new Ae,Dt=new uo;ft.position.set(L,k,J),ft.add(vt),i.add(ft),Pf(Dt,v,q,0,0,0,k,et,!1),Dt.finish(vt),r.push({mount:ft,rim:vt})}}_.finish(s),T.finish(o,!1);let w=e?[]:[...s.children,...o.children].map(B=>{let q=B.geometry,{position:L,color:k}=q.attributes;return{g:q,position:L,color:k,p:L.array.slice(),c:k.array.slice()}}),E=ds(),I=ds(0,1,0),S=ds(),M=new Ke,C=-1,D,V=0;function N(B,q,L=!1,k=!1){if(x.color.setRGB(...L?[1.48,2.1,2.1]:k?[.93,.54,.54]:[.59,.32,.32]),e)return;if(g.color.setScalar(k?2:.83),p.color.setScalar(k?.99:.75),B?.deform&&(B.deformVersion!==C||D!==B)){C=B.deformVersion,D=B,o.visible=B.damage>.36;for(let{g:Dt,position:$,color:O,p:X,c:Q}of w){for(let nt=0;nt<X.length;nt+=3){let st=X[nt],pt=X[nt+1],zt=X[nt+2];B.deform(st,pt,zt,E),E.toArray($.array,nt);let P=fs((Pe(st-E.x)+Pe(pt-E.y)+Pe(zt-E.z)-.028)*3.7),Mt=P*(.11+.14*je(83*pt+je(140*st)+Zn(45*zt)));for(let rt=nt;rt<nt+3;rt++)O.array[rt]=ho(0,Q[rt]*(1-.7*P)+Mt)}O.needsUpdate=$.needsUpdate=!0,Dt.computeVertexNormals(),Dt.computeBoundingSphere()}}V-=(B?.speed||0)*q/n.radius;let J=0,et=0,ft=0,vt=0;if(r.forEach(({mount:Dt,rim:$},O)=>{let X=B?.wheels?.[O];X?.position&&Dt.position.copy(X.position),Dt.rotation.y=-(X?.steer??(O<2&&B?.steer||0)),$.rotation.x=X?.spin??V,Number.isFinite(X?.surface)&&(J+=X.surface,ft+=X.sx||0,vt+=X.sz||0,et++)}),et){M.copy(i.quaternion).invert();let Dt=J/et-i.position.y;a.position.set(0,Dt+.034,0).applyQuaternion(M),S.set(-ft/et,1,-vt/et).normalize().applyQuaternion(M),a.quaternion.setFromUnitVectors(I,S),a.material.opacity=.63/(1+Pe(Dt)*1.6)}}function U(){let B=new Set;i.traverse(q=>{q.geometry&&q.geometry.dispose(),q.material&&B.add(q.material)}),a.material.map.dispose();for(let q of B)q.dispose();i.removeFromParent()}return N(null,0),{group:i,update:N,dispose:U}}var Kn=512,mn=Kn*4,gn=Math.PI;function Df(n){let t=2166136261;for(let e of String(n))t=Math.imul(t^e.charCodeAt(),16777619);return()=>{t=t+1831565813|0;let e=t;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function dh(n,t=n){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function ph(n,t=!1){let e=new zr(n.canvas);return e.colorSpace=$e,e.anisotropy=8,t&&(e.wrapS=e.wrapT=ks),e}function kf(n,t,e){let{width:i,height:s}=n.canvas,r=n.getImageData(0,0,i,s);for(let o=0;o<r.data.length;o+=4){let a=e*(t()+t()-1);r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}n.putImageData(r,0,0)}function e_(n){let t=dh(768),e=768;t.fillStyle="#515457",t.fillRect(0,0,e,e);for(let i=0;i<1500;i++)t.fillStyle=n()<.5?"#aeb9bd09":"#0b1b2a09",t.beginPath(),t.ellipse(n()*e,n()*e,n()*40,n()*16,n()*gn,0,gn*2),t.fill();for(let i=0;i<7;i++){let s=n()*e,r=n()*e,o=n()*6.28;t.beginPath(),t.moveTo(s,r);for(let a=0;a<13;a++)o+=(n()-.5)*1.3,s+=Math.sin(o)*n()*10,r+=Math.cos(o)*n()*10,t.lineTo(s,r);t.strokeStyle="#10151a44",t.lineWidth=.6+n(),t.stroke()}for(let i=0;i<e;i++){let s=Math.abs((i/e-.5)*15.2),r=[.91,2.69,4.51,6.29].reduce((o,a)=>o+Math.exp(-11*(s-a)**2),0);t.fillStyle="rgba(7,14,24,"+(.135*r+.19*Math.max(0,(s-7.12)/.48)+n()*.04)+")",t.fillRect(i,0,1,e)}return kf(t,n,29),ph(t,!0)}var hh=["ROAST   /   COFFEE","MERCADO","EAST   BANK","ATELIER    4","P A R K   H O T E L","SHORELINE","URBAN  FIT","NORTH   &   CO.","Bao  Kitchen","METRO  MART","PIZZA    42","VOLT   MOTORS","O A S I S","CENTRAL   BOOKS","LINEAR","CINEMA   8","BRICK  OVEN","DISTRICT   ONE","FRESH  MARKET","THE    EXCHANGE"],Lf=["Anchor","Seaside","Canyon","Bishop","Victoria","Grand","Kingsway","Central","Sunset","Marina","Harbour","Willow","Pearl","Coast"],Uf=[...Lf.slice(0,11).map(n=>n+" Ave"),...Array.from({length:11},(n,t)=>Lf[(t+7)%14]+" St"),"TEST CIRCUIT   \u279C","CITY LIMITS","HORIZON","PARKING   P","EXIT    \u279C","MUSEUM","HOTEL","DOWNTOWN","RIVERSIDE","GARAGE"];function n_(n){let t=dh(mn),e=(o,a,l,c,h)=>{t.fillStyle=o,t.fillRect(a,l,c,h)},i=o=>t.setTransform(1,0,0,1,o%4*Kn,Math.floor(o/4)*Kn),s=(o,a,l,c)=>{let h=t.createLinearGradient(0,l,0,l+c);return h.addColorStop(0,o),h.addColorStop(1,a),h};e("#fff",0,0,mn,mn);let r=["#33556b","#70808b","#254151","#566f7a","#c6bba7","#925746","#a59682","#cdc9b8"];for(let o=0;o<8;o++){i(2+o);let a=o<4?12:8,l=Kn/a;if(e(r[o],0,0,Kn,Kn),o>=4)for(let h=0;h<128;h++)for(let u=-1;u<38;u++){let f=(u+h%2*.5)*14;e(n()<.6?"#33190413":"#fff1d618",f,4*h,13,3)}let c=["#8cbbc8","#a1bec9","#608996","#7da7bc","#69889e","#6a8691","#777d80","#7493a5"][o];for(let h=0;h<8;h++)for(let u=0;u<a;u++){let f=u*l,m=h*64,g=o<4?1.3:11,x=[54,43,58,50,43,41,39,43][o],p=m+(64-x)*.45;o>=4&&(e("#231d18a8",f+g-2,p-2,l-2*g+4,x+5),e("#3c302460",f+g-3,p+x+4,l-2*g+6,5),e("#e0d6bf",f+g-4,p+x,l-2*g+8,4));let d=f+g,y=l-g*2;e(s(c,o<4?"#34495e":"#273441",p,x),d,p,y,x),e(n()<.5?"#031a2d"+(18+Math.floor(n()*69)).toString(16):"#d3d9de21",d,p,y,x),e("#26354250",d,p+x*(.35+n()*.38),y,x*.18),n()<.15&&e("#fae3bdad",d,p,y,x*n()),n()<.08&&e("#fff0b4ad",d+4,p+x*.36,y-8,2),e("#14212d8c",d,p,y,4),e("#101e28",d,p,1.8,x),e("#e7f8f680",d+y-1.5,p,1.5,x),(o>=4||o===1)&&(e("#233040",d+y*.48,p,2,x),e("#21313b",d,p+x*.58,y,1.8)),o<4&&(e("#111d296b",f,m+61,l,3),e("#e1f1f759",f,m,l,1))}}for(let o=0;o<hh.length;o++){i(10+Math.floor(o/4));let a=o%4*128,l=["#19373d","#a33e24","#17334b","#493633","#977247","#1b5d64","#172026"][o%7];e("#202733",0,a,512,128),e(s("#233341","#466274",a+32,92),0,a+32,512,92);for(let c=0;c<512;c+=64){e("#10172170",c,a+40,64,36+n()*28),e("#ede1c4a0",c+13,a+49,37,2);for(let h=0;h<15;h++)e(["#efcfa161","#657f8266","#e1b15d91","#0f253280"][h%4],c+n()*51,a+62+n()*40,6+n()*9,5+n()*13);e("#bedde124",c,a+63,64,27),e("#0b1b22",c,a+31,5,96),e("#9eacaf",c+4,a+32,1,94),e("#2a3438",c,a+57,64,2)}e("#16232e",0,a+121,512,7),e(l,0,a,512,32),e("#16212a",0,a+31,512,6),e("#dea844",0,a+29,512,2),t.textAlign="center",t.fillStyle="#fff6e0",t.font="bold 22px Arial",t.fillText(hh[o],256,a+23,420)}i(15);for(let o=0;o<Uf.length;o++){let a=o%4*128,l=Math.floor(o/4)*64;e(o===22?"#087359":o>=23?"#343e49":"#185544",a,l,128,64),t.strokeStyle="#efefda",t.lineWidth=2,t.strokeRect(a+4,l+5,120,54),t.font="bold 26px Arial",t.fillStyle="#f8f9df",t.fillText(Uf[o],a+64,l+41,115)}i(1);for(let o=0;o<8;o++)for(let a=0;a<8;a++)e("#7e7b75",o*64,a*64,64,64),e("#ddd9d1",o*64+1,a*64+1,63,63),e(n()<.5?"#bcb7ab":"#b9b5ab",o*64+2,a*64+2,62,62);i(0),e("#141718",274,12,78,78),t.beginPath(),t.arc(313,51,35,0,2*gn),t.fillStyle="#fff",t.fill(),e("#212422",374,15,98,69);for(let o=0;o<12;o++)e("#767974",378+8*o,18,3,63);for(let[o,a]of["HOTEL","PARK"].entries()){let l=402+54*o;e(o?"#17446c":"#a3311d",l,86,51,164),t.strokeStyle="#ffda73",t.lineWidth=2,t.strokeRect(l+3,89,45,158),t.font="bold 30px Arial",t.fillStyle="#fff0dc";for(let c=0;c<a.length;c++)t.fillText(a[c],l+26,118+30*c);o&&t.fillText("\u279C",l+26,235)}e("#4c4845",269,134,116,116),t.strokeStyle="#232629",t.lineWidth=4;for(let o=0;o<24;o++)t.beginPath(),t.moveTo(327,192),t.lineTo(327+55*Math.cos(o*gn/12),192+55*Math.sin(o*gn/12)),t.stroke();for(let o=1;o<5;o++)t.beginPath(),t.arc(327,192,o*12,0,gn*2),t.strokeStyle="#777877",t.lineWidth=1.7,t.stroke();for(let o=0;o<256;o++){let a=Math.round(255-130*Math.pow(1-o/255,1.7));e("rgb("+a+","+a+","+a+")",0,o,256,1)}e("#d8d1bc",256,256,256,256),t.save(),t.beginPath(),t.rect(256,256,256,256),t.clip();for(let o=-3;o<5;o++)t.beginPath(),t.moveTo(256+o*64,512),t.lineTo(288+o*64,512),t.lineTo(416+o*64,256),t.lineTo(384+o*64,256),t.fillStyle="#292f32",t.fill();return t.restore(),kf(t,n,9),ph(t)}function Nf(n,t,e,i=!1){n.top(0,0,e/2,15.2,e,16777215,[0,0,mn,mn*e/15.2]);let s=e-7;if(!(s<=0))for(let r of[-1,1]){if(t.top(.147*r,.013,e/2,.12,s,16299333),i&&r===1){t.top(7.12,.013,(24.4+3.5)/2,.108,24.4-3.5,ki),t.top(7.12,.013,(e-3.5+44.4)/2,.108,e-3.5-44.4,ki);for(let c=0;c<8;c++)t.top(7.12,.013,24.4+1.25+c*2.5,.126,1.2,ki);t.top(7.47,.012,24.4/2,.26,24.4,7698295),t.top(7.47,.012,(e+44.4)/2,.26,e-44.4,7698295)}else t.top(7.12*r,.013,e/2,.108,s,ki),t.top(7.47*r,.012,e/2,.26,e,7698295);let o=Math.floor((s-4)/8);for(let a=0;a<o;a++)t.top(3.6*r,.013,e/2+(a-(o-1)/2)*8,.14,3.15,14868691)}}function i_(n,t,e,i,s,r,o,a,l,c,h,u,f,m){let g=on(n,s,r,f,m),x=on(t,s,r,f,m);if(h){for(let M=-7;M<=7;M++)g.top(M*.95,.015,9.19,.53,2.42,14342346);if(g.top(3.62,.015,11.42,6.94,.37,ki),g.top(7.46,.019,14.4,.26,.66,10198425,[374,15,98,69]),g.top(-7.46,.019,13.4,.26,.66,10198425,[374,15,98,69]),u)for(let M of[1.8,5.4]){g.top(M,.014,19,.235,3.3,ki);for(let C of[-1,1]){let[D,V]=g.xz(M+C*.56-.083,18.57);n.quad(D,.014,V,m*.166,0,-f*.166,-f*1.29-C*m*.56,0,-m*1.29+C*f*.56,0,1,0,ki)}}}if(!h)return;let[p,d]=g.xz(8.46,8.54);if(!u)return;i(p,0,d,.34,6.65,.34,"pole"),g.box(8.46,0,8.54,.21,6.65,.21,tn),x.box(8.46,.1,8.54,.36,.84,.36,5857637),g.box(5.52,6.28,8.54,6.14,.17,.19,tn,!0);let y=3.03;g.box(y,5.21,8.73,.66,1.58,.38,3225145,!0);let[v,_]=g.xz(y,8.73),[T,w]=g.xz(5.52,8.54);i(v,5.21,_,f?.38:.66,1.58,f?.66:.38,"pole"),i(T,6.28,w,f?.19:6.14,.17,f?6.14:.19,"pole"),x.wall(y,5.16,8.94,.74,1.69,2106921);for(let M=0;M<3;M++){let C=6.28-M*.48;x.box(y,C+.34,9,.485,.078,.31,tn,!0);let D=M===0?"red":M===1?"amber":"green";e[c?"ns":"ew"][D].wall(p+(y-8.46)*m+.444*f,C,d-(y-8.46)*f+.444*m,f,m,.382,.382,16777215,[274,12,78,78])}let E=c?l+a:o;g.wall(5.98,5.49,8.72,3.75,.76,16777215,yl(E)),x.box(5.98,5.47,8.63,3.8,.78,.1,uh,!0);let[I,S]=g.xz(5.98,8.65);i(I,5.47,S,f?.14:3.8,.78,f?3.8:.14,"pole"),x.box(8.46,2.31,8.72,.49,.64,.33,tn,!0),x.wall(8.46,2.43,8.893,.28,.32,16044939,[274,12,78,78])}function Ff(n,t,e,i,s,r,o,a=.14,l=1){let c=(7.4+s()*4.8)*l,h=c*(.59+s()*.3),u=s()<.063?3:Math.floor(s()*3),f=[u%2*1024,Math.floor(u/2)*1024,1024,1024],m=[16118747,15331791,15398636,14475655][Math.floor(s()*4)],g=s()*2;i(r,a,o,.36,c*.5,.36,"tree"),t.trunk(r,a,o,c*.49),l<=1&&n.flat(r,a+.01,o,1.38,1.38,16777215,[269,134,116,116]);for(let x=0;x<3;x++){let p=g+x*gn/3;e.wall(r,a,o,Math.sin(p),Math.cos(p),h,c,m,f)}}function s_(n,t,e,i,s,r,o){let a=on(n,i,s,r,o),l=on(t,i,s,r,o);e(i,.14,s,.3,7.55,.3,"pole"),a.box(0,.14,0,.143,7.55,.143,tn),l.box(0,.14,0,.29,.67,.29,tn),a.box(0,7.54,1.07,.162,.15,2.27,tn,!0),a.box(0,7.44,2.25,.47,.23,1.26,5266273,!0),a.box(0,7.38,2.25,.38,.08,1.14,15133660,!0);let[c,h]=a.xz(0,1.44);e(c,7.38,h,r?2.88:.47,.31,r?.47:2.88,"pole")}function Of(n,t,e,i,s,r){let o=on(n,e,i,s,r);t(e,.14,i,s?.7:2.13,.94,s?2.13:.7,"barrier");for(let a of[-.81,.81])o.box(a,.14,0,.09,.47,.65,tn);o.box(0,.55,0,2.1,.084,.66,9724481);for(let a=0;a<3;a++)o.box(0,.69+a*.143,-.29,2.12,.122,.073,9724481)}function r_(n,t,e){Vf(n,51,.004,47,86.8,78.8);let i=(s,r,o,a)=>{n.box(s,0,r,o,1,a,10724513),e(s,0,r,o,1,a,"barrier");let l=o>a?Math.round(o/3.8):Math.round(a/3.8);for(let c=0;c<l;c++){let h=(c+.5)/l-.5;t.box(s+(o>a?o*h:0),.68,r+(o>a?0:a*h),o>a?o/l:o+.025,.245,o>a?a+.025:a/l,c%2?16483121:ki)}};i(51,8,86.5,.52),i(51,86,86.5,.52),i(94,47,.52,77.5),i(8,20,.52,24),i(8,69,.52,34);for(let s of[31,53])n.box(8,1,s,.21,2.49,.21,tn),n.box(8,3.49,s,4,.93,.12,tn,!0),n.wall(8,3.49,s+.07,0,1,4,.93,16777215,yl(22)),e(8,1,s,.25,2.49,.25,"pole"),e(8,3.49,s,4,.93,.12,"pole")}var o_=[374,121,2,2],ch=new Map;function a_(n){return ch.has(n)||ch.set(n,new Ft(n)),ch.get(n)}function _l(n,t=0,e=0,i=Kn,s=Kn){return[n%4*Kn+t,Math.floor(n/4)*Kn+e,i,s]}var yl=n=>_l(15,n%4*128+2,Math.floor(n/4)*64+2,124,60),$n=class{constructor(){this.p=[],this.c=[],this.n=[],this.u=[],this.i=[]}quad(t,e,i,s,r,o,a,l,c,h,u,f,m,g=o_,x=1){let p=this.p.length/3,d=a_(m),y=d.r*x,v=d.g*x,_=d.b*x;this.p.push(t,e,i,t+s,e+r,i+o,t+s+a,e+r+l,i+o+c,t+a,e+l,i+c),this.n.push(h,u,f,h,u,f,h,u,f,h,u,f);for(let S=0;S<4;S++)this.c.push(y,v,_);this.i.push(p,p+1,p+2,p,p+2,p+3);let T=g[0]/mn,w=(g[0]+g[2])/mn,E=1-(g[1]+g[3])/mn,I=1-g[1]/mn;this.u.push(T,E,w,E,w,I,T,I)}wall(t,e,i,s,r,o,a,l,c,h){this.quad(t-r*o/2,e,i+s*o/2,r*o,0,-s*o,0,a,0,s,0,r,l,c,h)}flat(t,e,i,s,r,o,a,l){this.quad(t-s/2,e,i+r/2,s,0,0,0,0,-r,0,1,0,o,a,l)}trunk(t,e,i,s){for(let r=0;r<7;r++){let o=2*gn*r/7,a=o+gn/7,l=.195*Math.sin(o),c=.195*Math.cos(o),h=.195*Math.sin(o+2*gn/7)-l,u=.195*Math.cos(o+2*gn/7)-c;this.quad(t+l,e,i+c,h,0,u,-l*.39,s,-c*.39,Math.sin(a),0,Math.cos(a),r%2?6639160:5850672),this.p[this.p.length-6]=t+(l+h)*.61,this.p[this.p.length-4]=i+(c+u)*.61}}box(t,e,i,s,r,o,a,l=!1){this.wall(t,e,i+o/2,0,1,s,r,a),this.wall(t,e,i-o/2,0,-1,s,r,a),this.wall(t+s/2,e,i,1,0,o,r,a),this.wall(t-s/2,e,i,-1,0,o,r,a),this.flat(t,e+r,i,s,o,a),l&&this.quad(t-s/2,e,i-o/2,s,0,0,0,0,o,0,-1,0,a)}mesh(t,e,i){if(!this.p.length)return;let s=new me;for(let[o,a,l]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])s.setAttribute(o,new $t(a,l));s.setIndex(this.i),s.computeBoundingSphere();let r=new re(s,e);return r.castShadow=i,r.receiveShadow=!0,t.add(r),this.p=this.c=this.u=this.i=this.n=null,r}};function l_(n){let t=dh(1024);function e(i,s,r,o,a){t.beginPath(),t.moveTo(i,s),t.lineTo(r,o),t.strokeStyle="#47352a",t.lineWidth=a,t.stroke(),t.strokeStyle="#827059",t.lineWidth=a*.32,t.stroke()}t.lineCap="round";for(let i=0;i<4;i++){t.setTransform(1,0,0,1,i%2*512,Math.floor(i/2)*512);let s=[["#203d29","#365a2b","#527d35","#78a748","#a5c75b"],["#213b34","#355845","#4c7647","#769a51","#92b965"],["#263f1d","#4b6026","#739034","#97b640","#c1cc59"],["#422f1b","#86411c","#bb681e","#e3a033","#ffcf56"]][i],r=[];e(256,507,255,133,8);for(let o=0;o<37;o++){let a=o*2.4,l=Math.sqrt(n()),c=254+Math.sin(a)*157*l,h=190+Math.cos(a)*125*l,u=255+(c-255)*.32,f=270-110*n();e(256,f+54,u,f,6),e(u,f,c,h,3);for(let m=0;m<5;m++)r.push([c+(n()-.5)*54,h+(n()-.5)*42,24+n()*24])}r.sort((o,a)=>a[1]-o[1]);for(let[o,a,l]of r)for(let c=0;c<180;c++){let h=n()*6.283,u=Math.sqrt(n()),f=Math.sin(h)*u,m=Math.cos(h)*u,g=Math.max(0,Math.min(4,Math.floor(n()*2+1.8-(m+.5*f)*1.55-a/245)));t.fillStyle=s[g],t.beginPath(),t.ellipse(o+f*l,a+m*l*.74,2+n()*5,1.5+n()*3,n()*gn,0,gn*2),t.fill()}}return ph(t)}var tn=3687760,uh=8819098,ki=16051417,c_=11974060,h_=12763057,fo=[[0,1],[1,0],[0,-1],[-1,0]];function on(n,t,e,i,s){let r=(o,a)=>[t+s*o+i*a,e-i*o+s*a];return{wall(o,a,l,c,h,u,f,m){let[g,x]=r(o,l);n.wall(g,a,x,i,s,c,h,u,f,m)},box(o,a,l,c,h,u,f,m=!1){let[g,x]=r(o,l);n.box(g,a,x,i?u:c,h,i?c:u,f,m)},top(o,a,l,c,h,u,f){let[m,g]=r(o-c/2,l+h/2);n.quad(m,a,g,s*c,0,-i*c,-i*h,0,-s*h,0,1,0,u,f)},xz:r}}function Vf(n,t,e,i,s,r){for(let o=0;o<s;o+=14)for(let a=0;a<r;a+=14){let l=Math.min(14,s-o),c=Math.min(14,r-a);n.flat(t-s/2+o+l/2,e,i-r/2+a+c/2,l,c,16777215,_l(1,1,1,510*l/14,510*c/14))}}var Bf=[14931391,14011323,14145747,9935771,13281677],zf=[13033964,15004149,16182496,14805498,12966621];function u_(n,t,e,i,s,r,o,a,l,c,h=!1){let u=4.65+l*3.4,f=c<4,m=f?c===2?2967127:11715272:Bf[Math.floor(i()*Bf.length)],g=zf[Math.floor(i()*zf.length)],x=f?g:16775153,p=(_,T,w,E,I,S,M)=>{let C=Math.max(3,Math.round(T/(S<4?1.82:2.8))),D=T/C,V=S<4?12:8;for(let N=0;N<I;N+=8)for(let U=0;U<C;U+=V){let B=Math.min(V,C-U),q=Math.min(8,I-N);_.wall((U+B/2)*D-T/2,E+N*3.4,w,B*D,q*3.4,M,_l(2+S,1,1,510*B/V,510*q/8),N===0?.88:1)}};e(s,.14,r,o+.18,u+.27,a+.18,"building");let d=f?4084577:7366235;for(let[_,T]of fo){let w=_?a:o,E=(_?o:a)/2,I=on(n,s,r,_,T),S=on(t,s,r,_,T);if((_===1||T===1)&&l>3&&(Math.floor(s+r)%5===0||_===1&&s<0&&s>-32&&r>20&&r<60)){let[D,V]=I.xz(-w*.29,E+1.11),N=f&&l%2===1?1:0;S.box(-w*.29,4.81,E+1.11,.4,5,1.55,tn,!0),e(D,4.81,V,_?1.55:.4,5,_?.4:1.55,"building");for(let U of[-1,1])t.wall(D+T*.212*U,4.87,V-_*.212*U,T*U,-_*U,1.49,4.89,16777215,[402+54*N,86,51,164]);for(let U of[5.3,9.2])S.box(-w*.29,U,E+.21,.18,.22,.66,tn,!0)}p(I,w,E,4.65,l,c,x);let M=Math.max(1,Math.round(w/13)),C=w/M;for(let D=0;D<M;D++){let V=Math.floor(i()*hh.length),N=C*(D+.5)-w/2;I.wall(N,.14,E,C,4.51,16777215,_l(10+Math.floor(V/4),2,V%4*128+1,508,126)),S.box(N-C/2+.13,.14,E,.35,4.55,.18,m),S.box(N,3.39,E+.36,C-.42,.14,.88,f?tn:7428680,!0),S.box(N,.14,E+.045,2.7,.14,.09,9474706),S.wall(N,.28,E+.03,2.52,2.87,2373445);for(let U of[-1,1])S.wall(N+U*.63,.39,E+.06,1.12,2.64,5466229);if(!f&&i()<.44){let U=[4349013,10179385,4807027,7492179][V%4];S.box(N,2.99,E+.78,C-.63,.17,1.67,U,!0),S.wall(N,2.74,E+1.64,C-.63,.42,U);let[B,q]=I.xz(N,E+.82);e(B,2.74,q,_?1.64:C-.63,.42,_?C-.63:1.64,"building")}}if(f&&c!==2){let D=Math.max(2,Math.round(w/6));for(let V=0;V<=D;V++){let N=(V/D-.5)*(w-.25);S.box(N,4.62,E,.25,u-4.48,.48,m)}}else if(!f&&c!==5){for(let D=7.9;D<u-.4;D+=6.8)S.box(0,D,E+.08,w,.24,.39,m,!0);if(c===6&&l>=4)for(let D=7.9;D<u-.4&&D<26;D+=3.4)S.box(0,D,E+.43,w*.65,.23,1.23,m,!0),S.wall(0,D+.21,E+1.03,w*.65,.79,7374477),S.box(0,D+1,E+1,w*.65,.065,.13,tn)}if((h||l>=13&&i()<.32)&&T!==0){let D=h?24:25+Math.floor(i()*7);I.wall(0,u-3.05,E+.24,Math.min(w*.8,10.4),2.7,16777215,yl(D))}}n.box(s,4.47,r,o+.84,.29,a+.84,m,!0),n.box(s,u-.14,r,o+.55,.46,a+.55,d,!0),n.box(s,u+.25,r,o+.72,.16,a+.72,m);let y=h?3:f&&l>8?1:0,v=u+.41;for(let _=0;_<y;_++){let T=.84-_*.19,w=h?3:1;for(let[E,I]of fo)p(on(n,s,r,E,I),(E?a:o)*T,(E?o:a)*T*.5,v,w,2,g);v+=w*3.4,n.box(s,v,r,o*T+.65,.38,a*T+.65,m),v+=.38}if(n.box(s,v,r,Math.min(o*.45,8),1.9,Math.min(a*.4,6),uh),(h||i()<.14)&&(n.box(s,v+1.9,r,.48,h?17:5,.48,uh),h&&n.box(s,v+18.9,r,.24,6,.24,14898742)),!y)for(let _=0;_<3;_++)t.box(s+o*.33,v,r+_*2.4-2.4,2,1.1,1.85,10592672)}var fh=class{constructor(){this.list=[]}box(...t){this.list.push([0,t])}wall(...t){this.list.push([1,t])}flat(...t){this.list.push([2,t])}trunk(...t){this.list.push([3,t])}bake(t,e){let i=new $n;for(let[s,r]of this.list)s===0?i.box(...r):s===1?i.wall(...r):s===2?i.flat(...r):i.trunk(...r);return i.mesh(t,e,!0)}};function f_(n,t,e,i,s,r,o,a,l,c,h){i(r,0,o,a,.14,l,"kerb"),n.box(r,-.04,o,a,.175,l,c_),Vf(n,r,.14,o,a-.59,l-.59);for(let[w,E]of fo){let I=w?a:l,S=w?l:a,M=on(n,r,o,w,E);M.box(0,0,I/2-.15,S-.012,.145,.3,h_);let C=Math.max(2,Math.floor(S/10));for(let D=0;D<C;D++){let V=((D+.5)/C-.5)*S;if(D%4===1){let N=c===5&&h===4&&E===1&&D===1?6.7:0,[U,B]=M.xz(V+N,I/2-.91);s_(n,t,i,U,B,w,E)}else if(s()<.87||Math.abs(r)<105&&Math.abs(o)<120){let[N,U]=M.xz(V,I/2-1.85);Ff(n,t,e,i,s,N,U)}else if(s()<.42){let[N,U]=M.xz(V,I/2-2.18);Of(t,i,N,U,w,E)}}for(let D=-S/2+1.72;D<S/2;D+=1.72){let[V,N]=M.xz(D,I/2-.16);t.flat(V,.148,N,w?.275:.022,w?.022:.275,7894638)}for(let D of[-1,1])M.top(D*(S/2-1.75),.151,I/2-.68,1.92,.64,14200661)}let u=Math.abs(r)<155&&o<98&&o>-255;if(c===3&&h===5||c===6&&h===3||!u&&s()<.1){let w=a/2-7,E=l/2-7;for(let I of[-1,1])for(let S of[-1,1]){let M=r+I*(w/2+1.5),C=o+S*(E/2+1.5);n.flat(M,.16,C,w,E,7903305);for(let D=0;D<5;D++)Ff(n,t,e,i,s,M+(s()-.5)*(w-2),C+(s()-.5)*(E-2),.16,1.4);Of(t,i,r+I*2,o+S*5,-I,0)}return}let m=a-10.6,g=l-10.6,x=m>82&&s()>.44?3:2,p=g>82&&s()>.51?3:2,d=m/x,y=g/p,v=Math.hypot(r*.93,o+84),_=Math.max(0,1-v/402),T=r<-290&&o>101||r>305&&o<-260;for(let w=0;w<x;w++)for(let E=0;E<p;E++){let I=r+(w-(x-1)/2)*d,S=o+(E-(p-1)/2)*y,M=c===4&&w===x-1&&h===3&&E===0||c===5&&w===0&&h===2&&E===1||c===7&&h===6&&!w&&!E,C=M||!T&&s()<.14+_*.65,D=T?1+Math.floor(s()*2):Math.floor(2+_*4+s()**1.6*(3+_*(C?26:9)));c===4&&h===5&&(D=Math.min(7,D)),M&&(D=32+Math.floor(s()*5));let V=C?Math.floor(s()*4):T?5:4+Math.floor(s()*4),N=.93+Math.max(.1,s()**2)*(C?5.1:2.7),U=.96+s()**2*3.3;u_(n,t,i,s,I,S,d-N,y-U,D,V,M)}}function d_(n,t,e,i,s,r,o,a,l){let c=on(n,i,s,o,a),[h,u]=c.xz(0,-7.96);t(h,0,u,o?.72:r,1.28,o?r:.72,"barrier"),c.box(0,0,-7.96,r,1.28,.72,10854555),c.box(0,.765,-7.573,r,.285,.076,5791328);for(let f=0;f<r;f+=11)c.wall(f-r/2+.6,.805,-7.52,.73,.207,16764498);for(let f of l){let m=(f-(o?s:i))*(o?-o:a);c.wall(m,.22,-7.48,8.1,.72,16439909,[259,259,248,248]),c.box(m,1.24,-7.96,.134,1.92,.15,tn),c.wall(m,2.42,-7.83,3.9,1.01,16777215,yl(23));let[g,x]=c.xz(m,-7.91);t(g,1.28,x,.15,1.14,.15,"pole"),t(g,2.42,x,o?.17:3.9,1.01,o?3.9:.17,"pole")}for(let f=-r/2+25;f<r/2-14;f+=40){let m=7+Math.pow(e(),2)*43;c.box(f,-.1,-55,22+e()*17,m,24,9016730),c.box(f,m-.12,-55,13,2.5,13,8621977)}}function Hf(n=1){let t=Df(n),e=Df("art:"+n),i=L=>L.map((k,J)=>J===5||J===6?k:k+Math.floor(t()*9)-4),s=i([-503,-391,-286,-212,-95,0,102,180,287,392,498]),r=i([-498,-398,-293,-177,-77,0,94,189,302,378,492]),o=[],a=new Ae,l=[],c=[];a.name="Horizon metropolitan district";let h=(L,k,J,et,ft,vt,Dt)=>o.push({x:L,y:k+ft*.5,z:J,hx:et/2,hy:ft/2,hz:vt/2,yaw:0,kind:Dt}),u=n_(e),f=l_(e),m=e_(e),g=new Ui({vertexColors:!0,map:u}),x=new Ui({side:Me,vertexColors:!0,map:f,alphaTest:.38}),p=new Ui({vertexColors:!0,map:m}),d=new Ui({vertexColors:!0,map:u,polygonOffset:!0,polygonOffsetFactor:-.8,polygonOffsetUnits:-2});c.push(u,f,m,g,x,p,d);let y={ns:{},ew:{}},v={};for(let L of["ns","ew"])for(let k of["red","amber","green"])y[L][k]=new $n;let _=new $n,T=new $n,w=new $n,E=new $n,I=s[10]-s[0]+16.7,S=r[10]-r[0]+16.7,M=(s[0]+s[10])/2,C=(r[0]+r[10])/2;_.flat(M,-.17,C,2350,2350,12373675,[0,0,mn*134,mn*134]);for(let[L,k]of fo){let J=L?s[L===1?0:10]:M,et=k?r[k===1?0:10]:C;d_(w,h,t,J,et,L?S:I,L,k,L?r:s)}for(let L=0;L<11;L++)for(let k=0;k<11;k++){let J=s[L],et=r[k],ft=L>0&&k>0&&L<10&&k<10;_.flat(J,0,et,15.2,15.2,16316664,[0,0,mn,mn]),L<10&&Nf(on(_,J+7.6,et,1,0),on(T,J+7.6,et,1,0),s[L+1]-J-15.2),k<10&&Nf(on(_,J,et+7.6,0,1),on(T,J,et+7.6,0,1),r[k+1]-et-15.2,L===5&&k===5);for(let[vt,Dt]of fo){let $=L+vt>=0&&L+vt<=10&&k+Dt>=0&&k+Dt<=10;i_(w,E,y,h,J,et,L,k,11,Dt!==0,$,ft,vt,Dt)}}_.mesh(a,p,!1),T.mesh(a,d,!1),w.mesh(a,g,!0),E.mesh(a,g,!1);for(let L of["ns","ew"])for(let k of["red","amber","green"]){let J=new Be({map:u});y[L][k].mesh(a,J,!1),v[L+k]=J,c.push(J)}let D;function V(L){if(L!==D){D=L;for(let k of["ns","ew"]){let J=k==="ns"?L:!L;v[k+"red"].color.setHex(J?5905434:16722968),v[k+"amber"].color.setHex(5584663),v[k+"green"].color.setHex(J?4587412:1588265)}}}V(!0);for(let L=0;L<10;L+=2)for(let k=0;k<10;k+=2){let J=new $n,et=new $n;for(let ft=L;ft<L+2;ft++)for(let vt=k;vt<k+2;vt++){let Dt=(s[ft]+s[ft+1])*.5,$=(r[vt]+r[vt+1])*.5,O=s[ft+1]-s[ft]-15.2,X=r[vt+1]-r[vt]-15.2,Q=new fh;ft===5&&vt===5?r_(J,Q,h):f_(J,Q,et,h,t,Dt,$,O,X,ft,vt),l.push({x:Dt,z:$,w:O/2,d:X/2,trim:Q,mesh:null})}J.mesh(a,g,!0),et.mesh(a,x,!0)}let N=NaN,U=NaN;function B(L){let{x:k,z:J}=L.position||L;if(!(Math.abs(N-k)<5&&Math.abs(U-J)<5)){N=k,U=J;for(let et of l){let ft=Math.hypot(Math.max(0,Math.abs(k-et.x)-et.w),Math.max(0,Math.abs(J-et.z)-et.d));ft<120&&!et.mesh&&(et.mesh=et.trim.bake(a,g)),et.mesh&&(et.mesh.visible=ft<145,ft>226&&(a.remove(et.mesh),et.mesh.geometry.dispose(),et.mesh=null))}}}B({x:1.8,z:65});function q(){a.removeFromParent(),a.traverse(L=>L.geometry?.dispose()),a.clear();for(let L of c)L.dispose();l.length=o.length=0}return{group:a,boxes:o,xs:s,zs:r,update:B,setSignals:V,dispose:q}}var{abs:Zt,min:_e,max:oe,sin:Oe,cos:en,tan:mh,atan:p_,atan2:Z1,hypot:Yf,sqrt:Ml,exp:Vi,sign:go,PI:gh}=Math,le=(n,t,e)=>_e(e,oe(t,n)),an=n=>le(n,0,1),Sl=9.81,or=new Xe,yh=new z,Tn=new z,m_=[],On=5,vh=3,Hi=9,po=On*vh,Zf=(n,t,e)=>n+t*On+e*po;function g_(n){let{width:t,length:e,height:i}=n.spec,s=n.nodes=[],r=n.beams=[],o=i>1.6,a=n.heights=[.58,.61,.66,.84,.97,.98,o?.98:.9,o?.97:.73,o?.92:.65].map(h=>h*i),l=n.widths=[.9,.94,.93,.84,.77,.74,o?.8:.82,o?.81:.9,o?.84:.91],c=n.belt=.366*i;for(let h=0;h<Hi;h++)for(let u=0;u<vh;u++)for(let f=0;f<On;f++){let m=new z(t*(f/(On-1)-.5)*(u===2?l[h]:1),u===2?a[h]:u===1?c:.12,e*(h/(Hi-1)-.5)),x=Zt(h-4)>=3?1:(f===0||f===On-1)&&u<2?1.48:3.2;s.push({base:m,p:m.clone(),anchor:m.clone(),v:new z,a:new z,stiff:x});let p=s.length-1;for(let[d,y,v]of[[-1,0,0],[0,-1,0],[0,0,-1],[-1,-1,0],[1,-1,0],[-1,0,-1],[1,0,-1],[0,-1,-1],[0,1,-1],[(f+h)%2?1:-1,-1,-1]]){if(f+d<0||f+d>=On||u+y<0||u+y>=vh||h+v<0)continue;let _=Zf(f+d,u+y,h+v),T=m.distanceTo(s[_].base),w=_e(x,s[_].stiff);r.push({a:_,b:p,original:T,rest:T,stiffness:w})}}n.offsets=new Float32Array(s.length*3)}function bl(n,t,e,i,s,r,o,a,l=0){if(o<1.35)return;let c=n.spec,h=_e(1.45,(o-1.35)/26),u=.34+_e(.75,a*.24)+.35*h,f=-r,m=s,g=0;for(let x of n.nodes){let p=x.p.x-t,d=x.p.z-i,y=x.p.y-e,v=p*s+d*r,_=p*f+d*m,T=Vi(-((_/u)**2+2.8*v*v+1.8*y*y))/x.stiff,w=_e(78,1.62*(o-1.35))*T,E=.24*Oe(++g*35.89);x.v.x+=w*(s+E*f),x.v.z+=w*(r+E*m),x.v.y+=w*(l+.15+Oe(g*8.07)*.29)}if(!l)for(let x of n.wheels){let p=Yf(x.position.x-t,x.position.z-i);x.damage=an(x.damage+h*oe(0,1-p/1.75))}n.damage=an(n.damage+(1-n.damage)*_e(.985,h**1.35*.83)),n.engineDamage=an(n.engineDamage+h*(i<-c.length*.28?.65:.12)),n.awake=.94}function x_(n,t){let e=(t.base.z-n.base.z)*.11-(t.p.z-n.p.z);if(e>0){let i=t.stiff/(n.stiff+t.stiff);n.p.z-=e*i,t.p.z+=e*(1-i);let s=oe(0,n.v.z-t.v.z);n.v.z-=s*i,t.v.z+=s*(1-i)}}function __(n,t){if(n.awake<=0)return;let{nodes:e,beams:i}=n,s=Math.ceil(t*480-1e-7),r=t/s,o=1500/n.spec.mass,a=le(o,.58,1.35);for(let m=0;m<s;m++){for(let g of e){let x=Tn.subVectors(g.p,g.anchor),p=x.length(),d=.047*g.stiff;p>d&&g.anchor.addScaledVector(x,(1-d/p)*_e(1,r*64/g.stiff)),g.a.copy(x).multiplyScalar(-a*1140*g.stiff).addScaledVector(g.v,-17)}for(let g of i){let x=e[g.a],p=e[g.b],d=g.stiffness,y=Tn.subVectors(p.p,x.p),v=y.length();if(v<1e-6)continue;let _=v-g.rest,T=g.original*.033*Ml(d);if(Zt(_)>T){let I=(_-go(_)*T)*_e(1,r*89/d);g.rest=le(g.rest+I,.26*g.original,1.3*g.original)}let w=(y.x*(p.v.x-x.v.x)+y.y*(p.v.y-x.v.y)+y.z*(p.v.z-x.v.z))/v,E=(a*2050*d*(v-g.rest)+13*Ml(d)*w)/v;x.a.addScaledVector(y,E),p.a.addScaledVector(y,-E)}for(let g of e){g.v.addScaledVector(g.a,r).clampLength(0,80),g.p.addScaledVector(g.v,r);let x=.85/g.stiff;Tn.subVectors(g.p,g.base).clampLength(0,x),g.p.copy(g.base).add(Tn)}for(let g=1;g<Hi;g++)for(let x=0;x<po;x++){let p=g*po+x;x_(e[p-po],e[p])}}let l=!1,c=0,h=n.offsets;for(let m of e){let g=Tn.subVectors(m.p,m.base);Zt(g.x-h[c])+Zt(g.y-h[c+1])+Zt(g.z-h[c+2])>45e-5&&(h[c]=g.x,h[c+1]=g.y,h[c+2]=g.z,l=!0),n.awake<=t&&m.v.set(0,0,0),c+=3}l&&n.deformVersion++;let u=3*On+2,f=u+3*(Hi-1)*po;n.frontCrush=le(_e(h[u],h[u+3*(On-1)]),0,.52),n.rearCrush=le(-oe(h[f],h[f+3*(On-1)]),0,.52),n.awake=oe(0,n.awake-t)}function Jf(n,t,e,i,s){let r=0,o=0,a=0;n.ramp=!1;for(let l of i){if(l.disabled)continue;let c=l.kind==="ramp",h=l.kind==="bump",u=l.y+l.hy;if(u<=r||u<=0||!c&&!h&&u>.21)continue;let f=en(l.yaw||0),m=Oe(l.yaw||0),g=t-l.x,x=e-l.z,p=g*f-x*m,d=g*m+x*f,y=u,v=0,_=0;if(c||h){if(Zt(p)>l.hx||Zt(d)>l.hz)continue;c?(y=l.y-d*l.hy/l.hz,_=-l.hy/l.hz):(y=l.y+l.hy*en(gh*d/l.hz),_=-gh*l.hy/l.hz*Oe(gh*d/l.hz))}else{let T=oe(Zt(p)-l.hx,0),w=oe(Zt(d)-l.hz,0),E=T*T+w*w;if(E>s*s)continue;let I=Ml(oe(1e-5,s*s-E));y-=s-I,v=-go(p)*T/I,_=-go(d)*w/I}y>r&&(r=y,n.ramp=c,o=v*f+_*m,a=-v*m+_*f)}n.surface=r,n.sx=o,n.sz=a}function y_(n,t,e,i){let s=n.spec,r=s.mass,o=s.radius,a=n.wheels,l=n.position,c=n.velocity,h=en(n.yaw),u=Oe(n.yaw),f=en(n.pitch),m=Oe(n.pitch),g=en(n.roll),x=Oe(n.roll),p=-c.x*u-c.z*h,d=c.x*h-c.z*u,y=Zt(p),v=an(Number(e.throttle)||0),_=an(Number(e.brake)||0),T=an(Number(e.handbrake)||0),w=le(Number(e.steer)||0,-1,1),E=le((s.steering||1)*(.022+.57/(1+(y/11)**2)),.027,.79),I=w*E;n.steer+=le((I-n.steer)*(1-Vi(-t*(w?10:16))),-t*2.7,t*2.7);let S=_>.02&&v<.02&&p<.36,M=v>.01&&p<-.42,C=M?0:S?-_:v,D=S?0:M?v:_,V=s.power*1e3*(1-.63*n.engineDamage),N=_e(r*10.2,V*.87/oe(13,y)),U=C<0?C*_e(r*4.1,N)*an((14+p)*.4):C*N,B=s.drive==="FWD"?1:s.drive==="RWD"?0:.46,q=r*Sl*.25,L=an(Zt(mh(n.steer))*p*p/(s.wheelbase*11)+Zt(d)*.18),k=r*(s.height>1.6?25:33),J=r*3.5,et=s.height*.375,ft=0,vt=0,Dt=-r*Sl,$=0,O=0,X=0,Q=0,nt=-1/0,st=0,pt=0;for(let rt=0;rt<4;rt++){let ot=a[rt],_t=ot.x,Kt=ot.z,wt=l.x+_t*h+Kt*u,Xt=l.z-_t*u+Kt*h;Jf(ot,wt,Xt,i,o);let Ce=l.y+_t*x*f-Kt*m,he=ot.surface-Ce,R=d+n.yawRate*Kt,b=p+n.yawRate*_t,W=ot.sx*h-ot.sz*u,j=ot.sx*u+ot.sz*h,it=W*R-j*b,K=it-(c.y+_t*n.rollRate-Kt*n.pitchRate),Et=rt<2,ut=s.height>1.6?.205:.157;ot.compression=le(he,-ut,ut),nt=oe(nt,he-ut),ot.ramp&&he>ut&&it>0&&(pt=oe(pt,it));let It=oe(0,he-.085),St=he<-ut?0:le(q+k*he+J*le(K,-5,5)+k*2.3*It,0,q*6.5);ot.load=St,ot.grounded=St>1,ot.grounded&&Q++;let ct=n.steer;ot.steer=(Et?p_(mh(ct)/(1-_t*mh(ct)/s.wheelbase)):0)+ot.damage*go(_t)*.097;let mt=Oe(ot.steer),Ut=en(ot.steer),Ct=R*mt+b*Ut,gt=R*Ut-b*mt,Wt=Et?B:1-B,F=Et?0:T,lt=U*Wt*.5*(1-F),bt=r*(D*(Et?3.8:2.9)+F*5)+r*(.035+.21*ot.damage+(C===0?.09:0)),at=(s.grip||1)*(s.height>1.62?.99:1.12)*(1-ot.damage*.32)*(Et?.975:1.04),tt=St*at*(1-F*.31),At=tt*(1.15-.84*L),Vt=le(lt,-At,At)-le(Ct*r*.25/t,-bt,bt),ie=le(Vt,-tt,tt),te=tt>1?ie/tt:0,Cn=tt*Ml(oe(.08,1-te*te*.92))*(1-F*.83),ln=gt/oe(3.8,Zt(Ct)),pr=-Cn*Math.tanh(ln*(Et?9.7:12.4)),ni=ie*mt+pr*Ut,mr=ie*Ut-pr*mt,bs=ni-St*W,ws=mr+St*j;ft+=bs,vt+=ws,Dt+=St,$+=-Kt*St+et*ws,X+=_t*St+et*bs,O+=Kt*bs+_t*ws;let Yi=ot.grounded?an(oe(Zt(ln)*1.85,Zt(Vt-ie)/oe(500,q*1.4),F*Zt(Ct)*.12)):0;ot.slip+=(Yi-ot.slip)*(1-Vi(-t*24)),st=oe(st,ot.slip);let Eo=ot.grounded?(Ct+go(lt)*Yi*Zt(C)*7)*(1-F):ot.omega*o+t*(lt*o*.02-ot.omega*o*(.5+F*21));ot.omega+=le(Eo/o-ot.omega,-t*1200,t*1200),ot.spin-=t*ot.omega}n.grounded=Q>0,n.slip=st;let zt=.42*s.width*s.height*.46;if(vt-=zt*p*y,ft-=zt*d*Zt(d),c.x+=t*(ft*h-vt*u)/r,c.z+=t*(-ft*u-vt*h)/r,c.y=le(c.y+t*Dt/r,-45,27),n.yawRate=le(n.yawRate+t*(O/n.inertia-n.yawRate*(n.grounded?.48:.09)),-6.8,6.8),n.pitchRate=le(n.pitchRate+t*($/n.pitchInertia-n.pitchRate*.97),-3.7,3.7),n.rollRate=le(n.rollRate+t*(X/n.rollInertia-n.rollRate*1.55),-4.4,4.4),Q||(n.pitchRate-=t*n.pitch*2.3,n.rollRate-=t*n.roll*2.3),nt>.045&&(l.y+=_e(pt?.24:.12,nt-.045),c.y=oe(c.y,pt?_e(24,.84*pt):-1.45)),!n.groundedLast&&n.grounded&&n.lastY<-3.8){let rt=-n.lastY;rt>8&&bl(n,0,.12,0,0,1,(rt-7)*.47,2),n.onImpact?.({x:l.x,y:l.y,z:l.z,nx:0,ny:1,nz:0,speed:rt,box:null,deltaV:rt,impulse:r*rt,impulseX:0,impulseZ:0})}n.lastY=c.y,n.groundedLast=n.grounded,n.gear=S||p<-.7?-1:le(1+Math.floor(oe(0,y-5)/12),1,6);let Mt=850+y*(n.gear<0?380:5500/(6+12*n.gear))+Zt(C)*680+n.slip*790;n.rpm+=(le(Mt,850,7450)-n.rpm)*(1-Vi(-t*10))}var ar=new z,mo=new z,v_=new z,xh=new z(0,1,0),M_=new Ke,ms=new Ke,ps=new z,S_=new z,_h=new z;function wl(n){return Tn.set(0,n.cg,0).applyQuaternion(n.quaternion)}function $f(n,t){n.quaternion.setFromEuler(or.set(n.pitch,n.yaw,n.roll,"YXZ")),n.center.copy(n.position).add(wl(n)),n.angular.set(0,0,t).applyQuaternion(n.quaternion),n.angular.addScaledVector(Tn.set(en(n.yaw),0,-Oe(n.yaw)),n.pitchRate),n.angular.y+=n.yawRate,n.rolling=!0,n.grounded=!1,n.halfWidth=n.spec.width*.5,n.halfLength=n.spec.length*.5,n.low=-n.cg,n.high=n.spec.height-n.cg,n.rollTime=n.restTime=n.impactLock=0;for(let e of n.wheels)e.grounded=!1,e.load=e.slip=e.compression=0}function Kf(n,t){let e=v_.copy(t).applyQuaternion(ms);return e.x/=n.pitchInertia,e.y/=n.inertia,e.z/=n.rollInertia,e.applyQuaternion(n.quaternion)}function Gf(n,t,e,i){mo.crossVectors(ar,t);let s=Kf(n,mo),r=n.spec.mass,o=_e(i,e/(1/r+mo.dot(s)));return n.velocity.addScaledVector(t,o/r),n.angular.addScaledVector(s,o),o}function b_(n,t,e){let i=n.quaternion,s=n.center,r=n.velocity,o=n.angular,a=n.spec;n.grounded=!1,n.rollTime+=t,n.impactLock=oe(0,n.impactLock-t),n.slip=0,n.rpm+=(850-n.rpm)*(1-Vi(-t*5));for(let p of n.wheels)p.omega*=Vi(-t*1.7),p.spin-=t*p.omega,p.surface=p.sx=p.sz=0;if(n.restTime>.36&&r.lengthSq()+o.lengthSq()<1e-4)return;r.y-=Sl*t,r.multiplyScalar(Vi(-t*.015)),s.addScaledVector(r,t),o.multiplyScalar(Vi(-t*.32)).clampLength(0,18);let l=o.length();l>1e-7&&i.premultiply(M_.setFromAxisAngle(Tn.copy(o).multiplyScalar(1/l),l*t)).normalize(),ms.copy(i).invert(),_h.copy(xh).applyQuaternion(i),n.overturned=_h.y<-.22;let c=n.probes,h=1/0,u=0,f=null,m=!1;or.setFromQuaternion(i,"YXZ"),n.yaw=or.y,n.pitch=or.x,n.roll=or.z;let g=en(n.yaw),x=Oe(n.yaw);n.halfWidth=n.halfLength=n.low=n.high=0;for(let p of c)p.r.copy(p.local),p.r.y-=n.cg,p.r.applyQuaternion(i),n.low=_e(n.low,p.r.y),n.high=oe(n.high,p.r.y),n.halfWidth=oe(n.halfWidth,Zt(g*p.r.x-x*p.r.z)),n.halfLength=oe(n.halfLength,Zt(x*p.r.x+g*p.r.z)),Jf(p,p.r.x+s.x,p.r.z+s.z,e,a.radius),p.gap=s.y+p.r.y-p.surface,h=_e(h,p.gap),p.gap<.022&&p.local.y>a.height*.8&&(m=!0);n.roofContact=m;for(let p=0;p<5&&h<.01;p++)for(let d=0;d<c.length;d++){let y=c[p%2?c.length-1-d:d];if(y.gap>.01||(ar.copy(y.r),ps.crossVectors(o,ar).add(r),ps.y>=0))continue;let v=-ps.y;v>u&&(u=v,f=y);let _=Gf(n,xh,v*(v>3?1.14:1),1/0);ps.crossVectors(o,ar).add(r),ps.y=0;let T=ps.length();T>1e-5&&Gf(n,S_.copy(ps).multiplyScalar(-1/T),T,.54*_)}if(h<0&&(s.y-=h),u>4.5&&!n.impactLock){let{local:p,r:d}=f,y=Tn.copy(xh).applyQuaternion(ms),v=_e(22,u*.62);p.y>.1&&bl(n,p.x,p.y,p.z,y.x,y.z,v,1,y.y),n.onImpact?.({x:s.x+d.x,y:s.y+d.y,z:s.z+d.z,nx:0,ny:1,nz:0,speed:u,deltaV:v,impulse:v*a.mass,impulseX:0,impulseZ:0,box:null,roof:m}),n.impactLock=.16}h<.02&&o.lengthSq()<.008&&r.lengthSq()<.01?(n.restTime+=t)>.36&&(r.set(0,0,0),o.set(0,0,0)):n.restTime=0,n.yawRate=o.y,n.pitchRate=o.x*en(n.yaw)-o.z*Oe(n.yaw),n.rollRate=o.dot(Tn.set(0,0,1).applyQuaternion(i)),n.position.copy(s).sub(wl(n)),n.rollTime>.17&&_h.y>.96&&h<.08&&Zt(n.rollRate)<3.4&&Zt(n.pitchRate)<3.1&&(n.rolling=n.overturned=n.roofContact=!1,o.set(0,0,0),n.groundedLast=!1,n.lastY=r.y)}var Fe={depth:0,nx:0,nz:0};function vl(n,t,e,i,s,r,o,a,l,c,h,u){let f=n*e+t*i,m=o*Zt(s*e-r*i)+a*Zt(r*e+s*i),g=h*Zt(l*e-c*i)+u*Zt(c*e+l*i),x=m+g-Zt(f);if(x<=0)return!1;if(x<Fe.depth){let p=f>=0?1:-1;Fe.depth=x,Fe.nx=e*p,Fe.nz=i*p,Fe.ra=m}return!0}function Wf(n,t,e,i,s,r,o,a,l){let c=n*o+t*a,h=t*o-n*a,u=l-c,f=e*o-i*a,m=i*o+e*a,g=-1/0,x=1/0;if(Zt(m)>1e-6){let p=f*u/m;g=oe(g,p-s/Zt(m)),x=_e(x,p+s/Zt(m))}if(Zt(f)>1e-6){let p=-m*u/f;g=oe(g,p-r/Zt(f)),x=_e(x,p+r/Zt(f))}Fe.lo=oe(Fe.lo,h+g),Fe.hi=_e(Fe.hi,h+x)}function Xf(n,t,e,i,s,r){let o=n.spec.mass,a=en(n.yaw),l=Oe(n.yaw);if(n.velocity.x+=i/o,n.velocity.z+=s/o,n.rolling){ar.set(t,r-n.center.y,e),mo.crossVectors(ar,Tn.set(i,0,s)),ms.copy(n.quaternion).invert(),n.angular.add(Kf(n,mo)).clampLength(0,17),n.restTime=0;return}n.yawRate=le(n.yawRate+(e*i-t*s)/n.inertia,-6.8,6.8);let c=le(r-n.position.y-n.spec.height*.375,-.32,.32);n.pitchRate=le(n.pitchRate+c*(l*i+a*s)/n.pitchInertia,-3,3),n.rollRate=le(n.rollRate-c*(a*i-l*s)/n.rollInertia,-3,3),n.speed=-l*n.velocity.x-a*n.velocity.z;let h=a*i-l*s;if(Zt(h)>o*12&&Zt(h)>.62*Yf(i,s)){let u=oe(0,n.cg-_e(n.spec.radius,r-n.position.y)),f=n.rollRate+h*u/n.rollInertia;Zt(f)>8.5&&$f(n,le(f,-15,15))}}function qf(n,t,e,i,s,r,o,a){if(n.rolling){ms.copy(n.quaternion).invert();let h=yh.set(t,i-n.center.y,e).applyQuaternion(ms),u=Tn.set(s,0,r).applyQuaternion(ms);bl(n,h.x,h.y+n.cg,h.z,u.x,u.z,o,a,u.y);return}let l=en(n.yaw),c=Oe(n.yaw);bl(n,l*t-c*e,i-n.position.y,c*t+l*e,l*s-c*r,c*s+l*r,o,a)}function w_(n,t){let e=t.car;if(e===n||t.disabled||t.kind==="bump"||t.kind==="ramp"||t.y+t.hy<=.21)return;let i=n.rolling?n.center:n.position,s=n.velocity,r=n.spec,o=i.y+(n.rolling?n.low:.105),a=i.y+(n.rolling?n.high:r.height);if(o>t.y+t.hy||a<t.y-t.hy)return;let l=en(n.yaw),c=Oe(n.yaw),h=en(t.yaw||0),u=Oe(t.yaw||0),f=n.rolling?0:(n.frontCrush-n.rearCrush)*.5,m=i.x+c*f,g=i.z+l*f,x=m-t.x,p=g-t.z;if(t.kind==="rampBack"&&(x*u+p*h>0||s.x*u+s.z*h<0))return;let d=n.rolling?n.halfWidth:r.width*.5,y=n.rolling?n.halfLength:(r.length-n.frontCrush-n.rearCrush)*.5,v=t.hx,_=t.hz,T=d+y+v+_;if(Zt(x)>T||Zt(p)>T||(Fe.depth=1/0,!vl(x,p,l,-c,l,c,d,y,h,u,v,_)||!vl(x,p,c,l,l,c,d,y,h,u,v,_)||!vl(x,p,h,-u,l,c,d,y,h,u,v,_)||!vl(x,p,u,h,l,c,d,y,h,u,v,_)))return;let{nx:w,nz:E,depth:I}=Fe,S=-E,M=w;if(!n.rolling&&o+(c*w+l*E)*y*Oe(n.pitch)>t.y+t.hy)return;let C=m*w+g*E-Fe.ra+I*.5;Fe.lo=-1/0,Fe.hi=1/0,Wf(m,g,l,c,d,y,w,E,C),Wf(t.x,t.z,h,u,v,_,w,E,C);let D=(Fe.lo+Fe.hi)*.5,V=oe(.08,Fe.hi-Fe.lo),N=w*C+S*D,U=E*C+M*D,B=le(i.y+(n.rolling?0:r.height*.36),oe(o,t.y-t.hy),_e(a,t.y+t.hy)),q=e?.rolling?e.center:e?.position,L=N-i.x,k=U-i.z,J=N-(q?.x??t.x),et=U-(q?.z??t.z),ft=1/r.mass,vt=t.mass>0?1/t.mass:0,Dt=1/n.inertia,$=e?1/e.inertia:0,O=e?ft/(ft+vt):1;i.x+=w*(I+1e-4)*O,i.z+=E*(I+1e-4)*O,e&&(q.x-=w*(I+1e-4)*(1-O),q.z-=E*(I+1e-4)*(1-O));let X=s.x+n.yawRate*k-(e?.velocity.x??t.vx??0)-(e?.yawRate||0)*et,Q=s.z-n.yawRate*L-(e?.velocity.z??t.vz??0)+(e?.yawRate||0)*J,nt=-X*w-Q*E;if(nt<=0)return;let st=k*w-L*E,pt=et*w-J*E,zt=k*S-L*M,P=et*S-J*M,Mt=.07+.13*an((9-nt)/9),rt=nt*(1+Mt)/(ft+vt+st*st*Dt+pt*pt*$),ot=le(-(X*S+Q*M)/(ft+vt+zt*zt*Dt+P*P*$),-rt*.27,rt*.27),_t=rt*w+ot*S,Kt=rt*E+ot*M;if(Xf(n,L,k,_t,Kt,B),e&&Xf(e,J,et,-_t,-Kt,B),nt<.72)return;qf(n,L,k,B,w,E,rt*ft,V),e&&qf(e,J,et,B,-w,-E,rt*vt,V);let wt={x:N,y:B,z:U,nx:w,ny:0,nz:E,speed:nt,box:t,impulse:rt,impulseX:-_t,impulseZ:-Kt,deltaV:rt*ft};n.onImpact?.(wt),t.onHit?.(wt),e?.onImpact&&e.onImpact({...wt,nx:-w,nz:-E,box:n.asBox(),impulseX:_t,impulseZ:Kt,deltaV:rt*vt})}var Qn=class{constructor(t,e=0,i=0,s=0){this.spec=t,this.position=new z,this.velocity=new z,this.quaternion=new Ke,this.cg=t.height*.45,this.center=new z,this.angular=new z,this.inertia=t.mass*(t.length**2+t.width**2)/12,this.pitchInertia=t.mass*(t.length**2+t.height**2)/12,this.rollInertia=t.mass*(t.width**2+t.height**2)/12,this.wheels=Array.from({length:4},(o,a)=>({position:new z,x:(a%2?.5:-.5)*t.track,z:(a<2?-.5:.5)*t.wheelbase})),this.deformVersion=0,this.onImpact=null,g_(this),this.probes=[];let r=(o,a,l)=>this.probes.push({local:new z(o,a,l),r:new z});for(let o of[-1,1]){for(let a of[-1,1])r(o*t.track*.5,0,a*t.wheelbase*.5),r(o*t.width*.5,.19,a*t.length*.47),r(o*t.width*.5,t.height*.46,a*t.length*.46);for(let a=0;a<Hi;a++){let l=this.heights[a]+(a===4||a===5?.03*t.height:0);r(o*this.widths[a]*t.width*.5,l,t.length*(a/(Hi-1)-.5))}}this.reset(e,i,s)}reset(t=0,e=0,i=0){this.position.set(t,0,e),this.velocity.set(0,0,0),this.rolling=this.overturned=this.roofContact=!1,this.angular.set(0,0,0),this.yaw=i,this.pitch=this.roll=this.yawRate=this.pitchRate=this.rollRate=0,this.steer=this.speed=this.slip=this.lastY=0,this.gear=1,this.rpm=850,this.grounded=this.groundedLast=!0;for(let s of this.wheels)Object.assign(s,{spin:0,omega:0,compression:0,surface:0,sx:0,sz:0,ramp:!1,steer:0,slip:0,load:this.spec.mass*Sl/4,grounded:!0});return this.repair()}repair(){this.awake=this.damage=this.engineDamage=this.frontCrush=this.rearCrush=0;for(let t of this.nodes)t.p.copy(t.base),t.anchor.copy(t.base),t.v.set(0,0,0),t.a.set(0,0,0);for(let t of this.beams)t.rest=t.original;for(let t of this.wheels)t.damage=0;return this.offsets.fill(0),this.deformVersion++,this.pose(),this}pose(){this.rolling?this.position.copy(this.center).sub(wl(this)):(this.quaternion.setFromEuler(or.set(this.pitch,this.yaw,this.roll,"YXZ")),this.center.copy(this.position).add(wl(this))),this.speed=-Oe(this.yaw)*this.velocity.x-en(this.yaw)*this.velocity.z;for(let t of this.wheels){let e=this.spec.radius+t.compression;t.position.set(t.x,e,t.z),this.damage&&(this.deform(t.x,e,t.z,yh),t.position.lerp(yh,.62))}}step(t,e={},i=m_){if(!(t>0))return;!this.rolling&&Zt(this.roll)>.46&&$f(this,this.rollRate),this.rolling||y_(this,t,e,i);let s=oe(1,_e(12,Math.ceil(this.velocity.length()*t/.34))),r=t/s;for(let o=0;o<s;o++){this.rolling?b_(this,r,i):(this.yaw+=this.yawRate*r,this.pitch=le(this.pitch+this.pitchRate*r,-.65,.65),this.roll+=this.rollRate*r,this.position.addScaledVector(this.velocity,r));for(let a of i)w_(this,a)}__(this,t),this.pose()}asBox(){let t=this.rolling?this.center:this.position,e=this.velocity,i=this.spec;if(this.rolling)return{x:t.x,y:t.y+(this.low+this.high)*.5,z:t.z,hx:this.halfWidth,hy:(this.high-this.low)*.5,hz:this.halfLength,yaw:this.yaw,kind:"car",vx:e.x,vz:e.z,mass:i.mass,car:this};let s=(this.frontCrush-this.rearCrush)*.5;return{x:t.x+Oe(this.yaw)*s,y:t.y+i.height/2,z:t.z+en(this.yaw)*s,hx:i.width/2,hy:i.height/2,hz:(i.length-this.frontCrush-this.rearCrush)*.5,yaw:this.yaw,kind:"car",vx:e.x,vz:e.z,mass:i.mass,car:this}}deform(t,e,i,s){if(!this.damage)return s.set(t,e,i);let r=this.spec,o=this.offsets,a=an(.5+i/r.length)*(Hi-1),l=_e(a|0,Hi-2),c=a-l,h=this.heights[l]*(1-c)+this.heights[l+1]*c,u=e>this.belt?1:0,f=an(u?(e-this.belt)/(h-this.belt):(e-.12)/(this.belt-.12)),m=u?1-f+f*(this.widths[l]*(1-c)+this.widths[l+1]*c):1,g=an(.5+t/(r.width*m))*(On-1),x=_e(g|0,On-2),p=g-x;for(let d=0;d<2;d++)for(let y=0;y<2;y++){let v=(d?c:1-c)*(y?f:1-f),_=3*Zf(x,u+y,l+d);t+=v*(o[_]*(1-p)+o[_+3]*p),e+=v*(o[_+1]*(1-p)+o[_+4]*p),i+=v*(o[_+2]*(1-p)+o[_+5]*p)}return s.set(t,e,i)}};function Tl(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new me,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let g=Qf(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Qf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var fe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Mh=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,gi=(n=0,t=0,e=0)=>new z(n,t,e),Al=n=>Math.atan2(Math.sin(n),Math.cos(n)),Cl=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-i*e));function jf(n,t){let e=new Kr(16772046,3.05),i=new Jr(13822975,16771035,1.74),s=gi(-.15,.94,-.67).normalize();n.add(e,e.target,i),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:260}),e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.043,e.shadow.bias=-13e-5,e.shadow.radius=2,n.fog=new Fr(12901100,.0038);let r=new re(new Xr(1250,52,24),new qe({side:ze,depthWrite:!1,uniforms:{sun:{value:s}},vertexShader:`varying vec3 ray;
    void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform vec3 sun;
    float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float noise(vec2 p){vec2 a=floor(p),b=fract(p); b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
    void main(){
      vec3 d=normalize(ray);
      float h=max(d.y,0.),l=max(dot(d,sun),0.);
      vec3 c=mix(vec3(.69,.81,.92),vec3(.065,.305,.69),pow(h,.46));
      c=mix(c,vec3(.985,.908,.787),pow(l,5.)*.41);
      vec2 p=d.xz/(h+.04)*vec2(.9,1.6);
      float f=.55*noise(p)+.26*noise(p*2.75)+.125*noise(p*6.5)+.063*noise(p*13.5)+.03*noise(p*27.);
      c=mix(c,vec3(.98,.991,1.),smoothstep(.525,.755,f)*smoothstep(.015,.24,h)*.78);
      c+=vec3(1.,.82,.48)*(.32*pow(l,14.)+.7*pow(l,225.)+3.*smoothstep(.99965,.99997,l));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));r.renderOrder=-3,r.frustumCulled=!1,n.add(r);let o=[],a=[],l=Mh(882);for(let g=0;g<2;g++){let x=320,p=[];for(let d=0;d<x;d++){let y=d/x*Math.PI*2,v=990+180*g,_=62+g*55+Math.cos(y*13)*22+Math.cos(y*7)*30+l()*22;p.push([Math.sin(y)*v,_,Math.cos(y)*v])}for(let d=0;d<x;d++){let y=p[d],v=p[(d+1)%x],_=[y[0],-30,y[2]],T=[v[0],-30,v[2]];o.push(...y,...v,..._,..._,...v,...T);let w=.039*g+l()*.017;for(let E=0;E<6;E++)a.push(.33+w,.451+w,.565+w)}}let c=new me;c.setAttribute("position",new $t(o,3)),c.setAttribute("color",new $t(a,3));let h=new re(c,new Be({side:Me,vertexColors:!0,fog:!1}));n.add(h);let u=new Xs(256,{generateMipmaps:!0,minFilter:Xn}),f=new Ws(.15,1400,u);function m(g){let x=Math.round(g.x/2)*2,p=Math.round(g.z/2)*2;e.target.position.set(x,0,p),e.position.copy(s).multiplyScalar(146).add(e.target.position)}return{capture(g){let x=t.shadowMap.enabled;t.shadowMap.enabled=!1,n.environment=null,f.position.copy(g),r.position.copy(g),m(g),f.update(t,n),t.shadowMap.enabled=x,n.environment=u.texture,n.environmentIntensity=1.25},update(g,x){m(g),r.position.copy(x.position)}}}var El=class{constructor(t){this.map=new Map,this.stamp=0;for(let e of t){let i=Math.abs(Math.cos(e.yaw||0)),s=Math.abs(Math.sin(e.yaw||0)),r=i*e.hx+s*e.hz,o=s*e.hx+i*e.hz;e.ax=r,e.az=o;for(let a=Math.floor((e.x-r)/20);a<=Math.floor((e.x+r)/20);a++)for(let l=Math.floor((e.z-o)/20);l<=Math.floor((e.z+o)/20);l++){let c=a*4096+l;this.map.has(c)||this.map.set(c,[]),this.map.get(c).push(e)}}}query(t,e,i=5,s=[]){s.length=0,this.stamp++;for(let r=Math.floor((t-i)/20);r<=Math.floor((t+i)/20);r++)for(let o=Math.floor((e-i)/20);o<=Math.floor((e+i)/20);o++){let a=this.map.get(r*4096+o);if(a)for(let l of a)!l.disabled&&l.tag!==this.stamp&&Math.abs(l.x-t)<l.ax+i&&Math.abs(l.z-e)<l.az+i&&(s.push(l),l.tag=this.stamp)}return s}};function td(n,t,e){let i=t.clone().sub(n),s=i.length();if(s<.01)return;i.divideScalar(s);let r=s;for(let o of e){if(o.y+o.hy<.4||o.hx<.22&&o.hz<.22)continue;let a=Math.cos(o.yaw||0),l=Math.sin(o.yaw||0),c=n.x-o.x,h=n.z-o.z,u=[c*a-h*l,n.y-o.y,h*a+c*l],f=[i.x*a-i.z*l,i.y,i.z*a+i.x*l],m=[o.hx+.15,o.hy+.13,o.hz+.15],g=0,x=r;for(let p=0;p<3;p++){let d=1/(f[p]||1e-9),y=(-m[p]-u[p])*d,v=(m[p]-u[p])*d;if(g=Math.max(g,Math.min(y,v)),x=Math.min(x,Math.max(y,v)),x<g)break}g<=x&&g>.01&&(r=Math.min(r,g-.1))}r<s&&t.copy(n).addScaledVector(i,Math.max(1,r))}function ed(){let n=[],t=[],e=new Ae,i=(p,d)=>{p.index&&(p=p.toNonIndexed()),p.deleteAttribute("uv");let y=[],v=new Ft(d);for(let _=0;_<p.attributes.position.count;_++)y.push(v.r,v.g,v.b);p.setAttribute("color",new $t(y,3)),n.push(p)};function s(p,d,y,v,_,T,w,E=null,I=0,S=0,M=0){i(new Gn(v,_,T).rotateX(I).rotateZ(S).rotateY(M).translate(p,d,y),w),E&&t.push({x:p,y:d,z:y,hx:v/2,hy:_/2,hz:T/2,yaw:M,kind:E})}let r=2239024,o=16184282,a=16760082;for(let[p,d]of[24,50,76].entries()){for(let y of[-1,1])s(d+y*5,.018,46,.16,.009,70,o);for(let y=0;y<8;y++)for(let v of[-1,1])s(d+v*1.12,.022,75-4*y,2.6,.01,.35,o,null,0,0,-v*.49);for(let y=0;y<10;y++)s(d-4.5+y,.02,43,1,.01,.8,y%2?a:r)}let l=24,c=36,h=2.85,u=12,f=8,m=Math.atan(h/u),g=Math.hypot(u,h);s(l,h/2-.06,c,f,.12,g,5001816,null,m);for(let p of[-1,1]){let d=new me,y=l+p*f/2;d.setAttribute("position",new $t([y,0,c+6,y,0,c-6,y,h,c-6],3)),d.computeVertexNormals(),i(d,r),s(l+p*3.8,h/2+.01,c,.33,.04,g,a,null,m)}for(let p=0;p<6;p++)s(l,.04+h*(p+.5)/6,c+5-p*2,6,.025,.31,o,null,m);t.push({kind:"ramp",x:l,z:c,y:h/2,hx:f/2,hy:h/2,hz:u/2,yaw:0}),s(24,h/2,30.05,f,h,.1,r,"rampBack");for(let p=0;p<3;p++){let d=50+(p-1)*3.6;i(new Ln(.35,.35,3.6,16).translate(d,1.8,23),r);for(let y=0;y<5;y++)i(new Ln(.36,.36,.28,16).translate(d,.32+y*.68,23),a);t.push({kind:"post",x:d,y:1.8,z:23,hx:.34,hy:1.8,hz:.34})}s(76,1.7,23,10,3.4,1.3,r,"barrier");for(let p=0;p<4;p++)for(let d=0;d<12;d++)s(76+(d-5.5)*.82,.425+p*.85,23.66,.82,.85,.03,(d+p)%2?a:r);let x=new re(Tl(n),new Sn({vertexColors:!0,side:Me}));return x.castShadow=x.receiveShadow=!0,e.add(x),{group:e,boxes:t}}var Rl=class{constructor(t,e){this.camera=e,this.scene=t,this.yaw=0,this.shake=0,this.mode=0,this.rear=!1,this.tilt=.05,this.orbit=0,this.zoom=1,this.hold=0}wheel(t){this.zoom=fe(this.zoom+t*.001,.63,1.72)}rotate(t,e){this.orbit+=t*.006,this.tilt=fe(this.tilt+e*.004,-.17,1.1),this.hold=3}reset(t){this.orbit=0,this.tilt=.05,this.yaw=t.yaw,this.hold=0,this.shake=0,this.zoom=1,this.rear=!1,this.snap=!0}draw(t,e,i,s,r){let o=this.camera,a=t.rolling?t.center:t.position,l=o.aspect,c=Math.abs(t.speed),h=l>.8,u;if(i){let f=-.79+Math.sin(r*.17)*.09,m=h?(t.spec.length>4.6?7.94:7.35)*Math.max(1,1.74/l):6.6/Math.max(.4,l),g=h?-1.17*Math.max(1,l/1.65):0;o.position.set(a.x+m*Math.sin(f),1.32+.12*Math.cos(r*.2),a.z+m*Math.cos(f)),o.lookAt(a.x+g*Math.cos(f),t.spec.height*.55+(h?.16:-.23),a.z-g*Math.sin(f)),u=h?38:47}else{let f=t.yaw,m=Math.atan2(-t.velocity.x,-t.velocity.z),g=Al(m-f),x=f+(t.speed>3?fe(g,-.8,.8)*.53:0);this.yaw+=Al(x-this.yaw)*(this.snap?1:1-Math.exp(-9.3*s)),this.hold-=s,this.hold<0&&c>1.1&&(this.orbit=Cl(Al(this.orbit),0,5,s),this.tilt=Cl(this.tilt,.05,5,s));let p=this.yaw+this.orbit+(this.rear?Math.PI:0),d=Math.sin(p),y=Math.cos(p);if(this.mode===1&&!this.rear&&!t.rolling){let v=gi(0,t.spec.height*.91,-t.spec.wheelbase*.44).applyQuaternion(t.quaternion).add(a);o.position.copy(v),o.lookAt(v.clone().add(gi(0,-.095,-1).applyQuaternion(t.quaternion))),u=71}else if(this.mode===2)o.position.set(a.x+d*7,a.y+21*this.zoom,a.z+y*7),o.lookAt(a.x-d*5,a.y,a.z-y*5),u=60;else{let v=this.tilt+.25,_=(6.65+fe(c/47)*1.5+(t.spec.length-4.54))*this.zoom;h||(_*=1.23);let T=gi(a.x,a.y+t.spec.height*(t.rolling?.26:.77),a.z),w=gi(a.x+d*_*Math.cos(v),Math.max(.46,T.y+_*Math.sin(v)),a.z+y*_*Math.cos(v));td(T,w,e.query(a.x,a.z,_+1)),o.position.copy(w);let E=this.hold>0?.15:2.55+fe(c/40)*1.65;o.lookAt(a.x-d*E,T.y+(this.hold>0?-.34:-.14),a.z-y*E),u=h?58+fe(c/58)*9:73}this.shake*=Math.exp(-7.5*s),o.position.x+=Math.sin(r*143)*this.shake,o.position.y+=Math.sin(r*121)*this.shake*.55}o.fov=i||this.snap?u:Cl(o.fov,u,7,s),o.updateProjectionMatrix(),this.snap=!1}},Il=class{constructor(t){this.group=new Ae,this.group.visible=!1,t.add(this.group)}update(t,e){if(this.group.visible=e,!e)return;let i=t.beams.length;if(!this.geo){this.geo=new me;for(let a of["position","color"])this.geo.setAttribute(a,new Ie(new Float32Array(i*6),3));let o=new Br(this.geo,new Zs({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,opacity:.46}));o.frustumCulled=!1,o.renderOrder=30,this.group.add(o)}let{position:s,color:r}=this.geo.attributes;this.group.position.copy(t.position),this.group.quaternion.copy(t.quaternion);for(let o=0;o<i;o++){let{a,b:l,original:c,rest:h}=t.beams[o],u=t.nodes[a].p,f=t.nodes[l].p,m=fe((Math.abs(u.distanceTo(f)-c)+Math.abs(h-c))*4.5/c);s.setXYZ(o*2,u.x,u.y,u.z),s.setXYZ(o*2+1,f.x,f.y,f.z);for(let g=0;g<2;g++)r.setXYZ(o*2+g,.025+m*1.6,.85-m*.8,.95-m)}s.needsUpdate=r.needsUpdate=!0}};var nd=[3162452,16381933,8688805,12830155,2500662,1855359,7544357,15381786,2127480],T_={handbrake:!0},Pl=class{constructor(t,e,i,s){this.scene=t,this.city=e,this.random=Mh(i+106),this.t=0,this.list=[];let r=this.random;for(let o=0;o<s;o++){let a=mi[o%5===2?0:o%3?1:2],l=nd[Math.floor(r()*nd.length)],c=rr(a,l,!0),h={model:c,spec:a,paint:l,limit:8+r()*7};this.spawn(h,o),t.add(c.group),this.list.push(h)}}spawn(t,e,i){let s=this.random,{xs:r,zs:o}=this.city;for(let a=0;a<24;a++){let l=e<4||s()>.49,c=(e<4?e%2:s()>.5)?1:-1,h=l?r:o,u=l?o:r,f=e<4?0:h[Math.floor(s()*h.length)],m=e<4?e<2?5.4:1.8:s()>.5?5.4:1.8,g=f+(l?-c:c)*m,x=u[0]+4,p=u.at(-1)-4,d=e<4?[20,-29,-90,160][e]:x+s()*(p-x),y=l?g:d,v=l?d:g;if(!(i&&Math.hypot(y-i.x,v-i.z)<100||Math.hypot(y-1.8,v-65)<18||this.list.some(_=>_!==t&&Math.hypot(y-_.x,v-_.z)<11))){Object.assign(t,{x:y,z:v,ns:l,dir:c,lo:x,hi:p,lines:u,speed:t.limit*.84,dx:l?0:c,dz:l?c:0,yaw:l?c===1?Math.PI:0:-c*Math.PI*.5});break}}Number.isFinite(t.x)||(t.x=1.8,t.z=o[0]+5,t.ns=!0,t.dir=-1,t.dx=0,t.dz=-1,t.yaw=0,t.speed=0,t.lines=o,t.lo=o[0]+4,t.hi=o.at(-1)-4),t.physical&&(t.model.dispose(),t.model=rr(t.spec,t.paint,!0),this.scene.add(t.model.group),t.physical=null),t.wreckTime=0,t.braking=!1,t.model.group.position.set(t.x,0,t.z),t.model.group.rotation.set(0,t.yaw,0)}clearSpawn(t){for(let e of this.list)Math.hypot(e.x-t.x,e.z-t.z)<12&&this.spawn(e,99,t)}step(t,e,i,s){let r=e.position;this.t+=t;let o=this.t%26<13;this.green!==o&&this.city.setSignals?.(this.green=o);for(let a of this.list){let l=r.x-a.x,c=r.z-a.z,h=l*l+c*c;if(a.physical){let x=a.physical;if((a.wreckTime+=t)>12&&h>4900){this.spawn(a,99,r);continue}if(a.wreckTime<6||h<324||x.velocity.lengthSq()>.04){let p=i.query(a.x,a.z,5);for(let d of this.list)d!==a&&d.physical&&a.id<d.id&&Math.abs(a.x-d.x)<6&&Math.abs(a.z-d.z)<6&&p.push(d.physical.asBox());x.step(t,T_,p)}a.x=x.position.x,a.z=x.position.z,h<81&&s.push(x.asBox());continue}let u=a.ns?a.z:a.x,f=u<a.lo&&a.dir===-1||u>a.hi&&a.dir===1;if(f&&h>7225){this.spawn(a,99,r);continue}let m=f?0:60;if(a.ns!==o)for(let x of a.lines){let p=(x-u)*a.dir;p>10&&p-11<m&&(m=p-11)}for(let x of this.list){if(a===x)continue;let p=x.x-a.x,d=x.z-a.z,y=p*a.dx+d*a.dz;y>0&&y<m+6.5&&Math.abs(p*a.dz-d*a.dx)<1.95&&(m=y-6.5)}if(h<1600&&Math.abs(l*a.dz-c*a.dx)<1.9){let x=l*a.dx+c*a.dz;x>0&&(m=Math.min(m,x-6))}let g=Math.min(a.limit,Math.sqrt(Math.max(0,8*m)));if(a.braking=g<a.speed-.1||g<.2,a.speed+=fe(g-a.speed,-7*t,2.8*t),m<.05&&(a.speed=0),a.x+=a.dx*a.speed*t,a.z+=a.dz*a.speed*t,h<64){let x=a.candidate??(a.candidate=new Qn(a.spec,a.x,a.z,a.yaw));x.position.set(a.x,0,a.z),x.yaw=a.yaw,x.velocity.set(a.dx*a.speed,0,a.dz*a.speed),x.pose();let p=x.asBox();x.onImpact=()=>{a.physical||(a.physical=x,a.candidate=null,a.id=this.list.indexOf(a),x.onImpact=null,a.model.dispose(),a.model=rr(a.spec,a.paint),this.scene.add(a.model.group))},s.push(p)}}}show(t,e){for(let i of this.list){let s=i.model.group;s.visible=(i.x-t.x)**2+(i.z-t.z)**2<28900,s.visible&&(i.physical?(s.position.copy(i.physical.position),s.quaternion.copy(i.physical.quaternion)):s.position.set(i.x,0,i.z),i.model.update(i.physical,e,i.braking,!1))}}dispose(){for(let t of this.list)t.model.dispose();this.list=[]}};var{abs:id,random:xn,exp:E_,min:xo,max:sd,sin:rd,cos:A_,floor:cr}=Math,lr=n=>xo(1,sd(0,n)),xi=()=>xn()*2-1,Gi=()=>new z;function C_(){let t=new Uint8Array(9216),e=(o,a)=>{let l=rd(o*53.311+a*81.71)*1733.187;return l-cr(l)},i=o=>o*o*(3-2*o);function s(o,a){let l=cr(o),c=cr(a),h=i(o-l),u=i(a-c);return(e(l,c)*(1-h)+e(l+1,c)*h)*(1-u)+(e(l,c+1)*(1-h)+e(l+1,c+1)*h)*u}for(let o=0;o<t.length;o++){let a=(o%96+.5)/96,l=(cr(o/96)+.5)/96,c=4*((a-.5)**2+(l-.5)**2),h=s(6*a,6*l)*.6+s(13*a,13*l)*.32+s(31*a,31*l)*.18;t[o]=255*lr((1-c)*(h+.25)-c*.17)}let r=new Pi(t,96,96,js);return r.magFilter=r.minFilter=We,r.needsUpdate=!0,r}function Dl(n,t,e,i,s=!1){let r=s?Di:Ie,o=new r(new Float32Array(e*i),i).setUsage(Bc);return n.setAttribute(t,o),o}var Sh=class{constructor(){this.last=Array.from({length:4},()=>({live:!1,left:Gi(),right:Gi()})),this.left=Gi(),this.right=Gi();let t=new me,e=this.capacity=1024;this.pos=Dl(t,"position",4*e,3),this.info=Dl(t,"stamp",4*e,3);let i=[];for(let r=0;r<4*e;r+=4)i.push(r,r+1,r+2,r+2,r+1,r+3);t.setIndex(i);let s=new qe({transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{clock:{value:0}},vertexShader:`
        attribute vec3 stamp;
        varying vec2 data;
        uniform float clock;
        void main(){
          data=vec2(stamp.x,stamp.y*(1.-smoothstep(7.,13.,clock-stamp.z)));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 data;
        void main(){
          float d=abs(data.x);
          float rib=.61+.39*smoothstep(.04,.12,abs(d-.45));
          gl_FragColor=vec4(.032,.037,.046,data.y*rib*(1.-smoothstep(.72,1.,d)));
          #include <colorspace_fragment>
        }`});s.forceSinglePass=!0,this.mesh=new re(t,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.clear()}clear(){this.index=0,this.mesh.geometry.setDrawRange(0,0);for(let t of this.last)t.live=!1}sample(t,e,i,s,r,o,a){let l=this.last[t];if(!o){l.live=!1;return}let c=A_(s)*r,h=-rd(s)*r,u=c*(i.sx||0)+h*(i.sz||0),f=this.left.set(e.x-c,e.y-u+.023,e.z-h),m=this.right.set(e.x+c,e.y+u+.023,e.z+h);if(l.live){let g=f.distanceToSquared(l.left);if(g<.012)return;if(g<70&&id(f.y-l.left.y)<1.9){let x=4*(this.index++%this.capacity);l.left.toArray(this.pos.array,x*3),l.right.toArray(this.pos.array,(x+1)*3),f.toArray(this.pos.array,(x+2)*3),m.toArray(this.pos.array,(x+3)*3),this.info.setXYZ(x,-1,l.strength,l.time),this.info.setXYZ(x+1,1,l.strength,l.time),this.info.setXYZ(x+2,-1,o,a),this.info.setXYZ(x+3,1,o,a),this.pos.needsUpdate=this.info.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,xo(this.index,this.capacity)*6)}}l.left.copy(f),l.right.copy(m),l.live=!0,l.time=a,l.strength=o}},Ll=class{constructor(t){this.treads=new Sh;let e=r=>Array.from({length:r},()=>({p:Gi(),v:Gi(),life:0}));this.fog=e(132),this.shards=e(72),this.flashes=e(168),this.sparks=new Li(new Gn(1,1,1),new Be({color:16777215,transparent:!0,blending:to,depthWrite:!1,toneMapped:!1}),this.flashes.length),this.debris=new Li(new Gr(.62),new Sn({roughness:.42,metalness:.36}),this.shards.length);let i=new Qr;i.setAttribute("position",new $t([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),i.setIndex([0,1,2,2,1,3]),this.centers=Dl(i,"center",this.fog.length,3,!0),this.props=Dl(i,"props",this.fog.length,4,!0);let s=new qe({uniforms:{density:{value:C_()}},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 center;
        attribute vec4 props;
        varying vec4 data;
        void main(){
          float c=cos(props.y),s=sin(props.y);
          vec4 p=modelViewMatrix*vec4(center,1.);
          p.xy+=mat2(c,s,-s,c)*position.xy*props.x;
          gl_Position=projectionMatrix*p;
          data=vec4(position.xy*.5+.5,props.zw);
        }`,fragmentShader:`
        uniform sampler2D density;
        varying vec4 data;
        void main(){
          float alpha=texture2D(density,data.xy).r*data.z;
          vec3 col=mix(vec3(.042,.043,.05),vec3(.75,.774,.78),data.w);
          gl_FragColor=vec4(col,alpha);
          #include <colorspace_fragment>
        }`});this.smoke=new re(i,s),this.smoke.renderOrder=3,this.sparks.renderOrder=4,this.meshes=[this.smoke,this.sparks,this.debris,this.treads.mesh];for(let r of this.meshes)t.add(r),r.frustumCulled=!1;this.obj=new De,this.tint=new Ft,this.pos=Gi(),this.end=Gi(),this.clear()}clear(){this.time=0,this.lastHit=-1,this.fumes=0,this.accum=[0,0,0,0],this.treads.clear(),this.sparkCursor=this.shardCursor=this.fogCursor=0;for(let t of[this.fog,this.shards,this.flashes])for(let e of t)e.life=0;this.smoke.geometry.instanceCount=this.sparks.count=this.debris.count=0}puff(t,e,i,s,r=!1){let o=this.fog[this.fogCursor++%this.fog.length];o.p.copy(t),o.v.set(xi()*.68+.55,.32+xn()*(r?1.8:.54),xi()*.67),o.phase=xn()*6.28,o.size=e,o.alpha=i,o.shade=s,o.max=o.life=.66+xn()*.68+(r?.68:0)}impact(t,e){let i=xo(45,t.deltaV||t.speed),s=t.ny>.5;if(i<2.6||this.time-this.lastHit<.076&&i<12)return;this.lastHit=this.time;let r=this.pos.set(t.x,t.y+.08,t.z),o=e?.wheels?.length?xo(...e.wheels.map(h=>h.surface)):0,a=lr((i-2.6)/22);for(let h=0;h<3+a*10;h++)this.puff(r,.62+.62*a,.245,s?.52:.25),r.x=t.x+xi()*.52,r.z=t.z+xi()*.52;let l=s?i>9?20:0:cr(9+a*84),c=l+(s?0:cr(2+a*30));for(let h=0;h<c;h++){let u=h<l,f=u?this.flashes[this.sparkCursor++%this.flashes.length]:this.shards[this.shardCursor++%this.shards.length];f.ground=o+.018,f.p.set(t.x+xi()*.096,sd(t.y+.065,f.ground),t.z+xi()*.096);let m=(.4+xn()*.72)*(u?6+17*a:3+9*a);f.v.set((xi()+t.nx*.42)*m,(xn()*.47+.09)*m,(xi()+t.nz*.42)*m),e?.velocity&&f.v.addScaledVector(e.velocity,.21),f.size=u?.009+xn()*.016:.048+xn()*.22,f.life=f.max=u?.2+xn()*.61:1.6+xn()*2.1,f.tint=h%4===0?e?.spec?.color??5067873:h%3===0?8886692:1448996,f.phase=xn()*6.28}}fragments(t,e,i,s){let r=this.obj,o=0;for(let a of t){if(a.life<=0||(a.life-=i)<=0)continue;a.v.y-=i*14,a.p.addScaledVector(a.v,i),a.v.multiplyScalar(E_(-i*(s?2.6:1))),a.p.y<a.ground&&(a.p.y=a.ground,a.v.y=id(a.v.y)*.35,a.v.x*=.62,a.v.z*=.62);let l=a.life/a.max,c=a.size*lr(l*4);if(r.position.copy(a.p),s)r.lookAt(this.end.copy(a.p).add(a.v)),r.scale.set(c,c,c+a.v.length()*.023),this.tint.setRGB(1.5*l+.24,l*l*.48+.044,l*l*l*.085);else{let h=a.phase+a.life*(a.p.y===a.ground?0:14);r.rotation.set(h*.79,h,h*.44),r.scale.set(c,c*.33,c*.65),this.tint.setHex(a.tint)}r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,this.tint)}e.count=o,o&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}step(t,e){if(!(e>0))return;this.time+=e;let i=Math.hypot(t.velocity.x,t.velocity.z);this.treads.mesh.material.uniforms.clock.value=this.time;for(let r=0;r<4;r++){let o=t.wheels[r],a=this.pos.copy(o.position).applyQuaternion(t.quaternion).add(t.position);a.y=o.surface;let l=o.grounded?lr((o.slip-.39)*1.95)*lr((i-1.8)*.26):0;for(this.treads.sample(r,a,o,t.yaw-o.steer,(t.spec.width-t.spec.track)*.42,l*.69,this.time),this.accum[r]+=e*l*(11+xo(i,26)*.5);this.accum[r]>=1;)this.accum[r]--,a.y=o.surface+.121,this.puff(a,.51+xn()*.455,.147+.105*l,.96)}if(t.engineDamage>.29)for(this.fumes+=e*17*t.engineDamage;this.fumes>=1;)this.fumes--,this.pos.set(xi()*.28,.64*t.spec.height,-.34*t.spec.length).applyQuaternion(t.quaternion).add(t.position),this.puff(this.pos,.54+.45*xn(),.34,.43*(1-t.engineDamage),!0);let s=0;for(let r of this.fog){if(r.life<=0||(r.life-=e)<=0)continue;let o=1-r.life/r.max;r.p.addScaledVector(r.v,e),r.p.toArray(this.centers.array,s*3),this.props.setXYZW(s++,r.size*(.27+1.38*o),r.phase+o,r.alpha*lr(9*o)*(1-o)**1.42,r.shade)}this.smoke.geometry.instanceCount=s,s&&(this.centers.needsUpdate=this.props.needsUpdate=!0),this.fragments(this.flashes,this.sparks,e,!0),this.fragments(this.shards,this.debris,e,!1)}dispose(){this.smoke.material.uniforms.density.value.dispose();for(let t of this.meshes)t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose?.()}};var Ul=240;function od(n,t={}){t.x=n.position.x,t.y=n.position.y,t.z=n.position.z,t.rotation=(t.rotation||n.quaternion.clone()).copy(n.quaternion),t.velocity=(t.velocity||n.velocity.clone()).copy(n.velocity),t.yaw=n.yaw,t.pitch=n.pitch,t.roll=n.roll,t.rolling=n.rolling,t.damage=n.damage,t.center=(t.center||n.center.clone()).copy(n.center),n.damage&&(t.shape??(t.shape=new Float32Array(n.offsets.length)),t.shape.set(n.offsets)),t.wheels??(t.wheels=new Float32Array(16));for(let e=0;e<4;e++){let i=n.wheels[e];t.wheels.set([i.steer,i.spin,i.surface,i.compression],4*e)}return t}function ad(n,t){n.position.set(t.x,t.y,t.z),n.center.copy(t.center),n.velocity.copy(t.velocity),n.quaternion.copy(t.rotation),n.yaw=t.yaw,n.pitch=t.pitch,n.roll=t.roll,n.rolling=t.rolling,n.damage=t.damage,t.damage?n.offsets.set(t.shape):n.offsets.fill(0);for(let[e,i]of n.wheels.entries()){let s=e*4;i.steer=t.wheels[s],i.spin=t.wheels[s+1],i.surface=t.wheels[s+2],i.compression=t.wheels[s+3]}n.pose();for(let e=0;e<n.nodes.length;e++){let i=n.nodes[e];i.p.fromArray(n.offsets,e*3).add(i.base)}n.deformVersion++}var Nl=class{constructor(){this.frames=[],this.reset()}reset(){this.length=this.cursor=this.ticks=0,this.playing=!1,this.active=!1,this.last=-1}capture(t,e,i,s){var o,a,l,c;if(this.ticks++%4)return;let r=(o=this.frames)[a=this.cursor]??(o[a]={actors:[],drums:[]});this.cursor=(this.cursor+1)%Ul,this.length=Math.min(this.length+1,Ul),r.car=od(t,r.car),r.brake=s;for(let h=0;h<e.list.length;h++){let u=e.list[h],f=(l=r.actors)[h]??(l[h]={});f.x=u.x,f.z=u.z,f.yaw=u.yaw,f.physical=!!u.physical,f.physical&&(f.body=od(u.physical,f.body))}for(let h=0;h<i.items.length;h++){let u=i.items[h],f=(c=r.drums)[h]??(c[h]=new Float32Array(3));f[0]=u.x,f[1]=u.y-u.hy,f[2]=u.z}}start(t){this.ghost=new Qn(t.spec),this.playing=!0,this.active=!0,this.at=Math.max(0,this.length-124),this.last=-1,this.others=[]}show(t,e,i){var a,l;this.playing&&(this.at+=t*15),this.at>=this.length-1&&(this.at=this.length-1,this.playing=!1);let s=Math.floor(this.at);if(s===this.last)return;this.last=s;let r=this.frames[(this.cursor-this.length+s+Ul)%Ul];ad(this.ghost,r.car),this.brake=r.brake;for(let c=0;c<e.list.length;c++){let h=e.list[c],u=r.actors[c],f=h.model.group;if(f.visible=!!u&&Math.hypot(u.x-r.car.x,u.z-r.car.z)<170,!!f.visible){if(u.physical){let m=(a=this.others)[c]??(a[c]=new Qn(h.spec));ad(m,u.body),f.position.copy(m.position),f.quaternion.copy(m.quaternion),h.model.update(m,0,!1)}else if(f.position.set(u.x,0,u.z),f.rotation.set(0,u.yaw,0),h.physical){let m=(l=this.others)[c]??(l[c]=new Qn(h.spec));m.damage&&m.reset(),h.model.update(m,0,!1)}}}let o=i.mesh.matrix.clone();for(let c=0;c<r.drums.length;c++)i.mesh.setMatrixAt(c,o.makeTranslation(...r.drums[c]));i.mesh.instanceMatrix.needsUpdate=!0}};var Fl=class{constructor(t){let e=[];for(let[i,s,r,o]of[[.4,.45,.88,15292690],[.435,.08,.155,2435121],[.414,.874,.08,2238772],[.401,.36,.145,16379620],[.401,.64,.145,16379620],[.065,.922,.02,2631986]]){let a=new Ln(i,i,r,18).translate(0,s,0),l=new Ft(o),c=[];for(let h=0;h<a.attributes.position.count;h++)c.push(l.r,l.g,l.b);a.setAttribute("color",new $t(c,3)),e.push(a)}this.items=[];for(let i=0;i<4;i++)for(let s=0;s<=i;s++){let r={kind:"drum",ox:37+(s-i/2)*1.16,oz:29-i*1.23,hx:.4,hz:.4,hy:.46,mass:130};r.onHit=o=>{let a=1/r.mass;r.vx+=o.impulseX*a,r.vz+=o.impulseZ*a,r.vy=Math.max(r.vy,Math.min(5.7,o.speed*.17)),this.awake=!0},this.items.push(r)}this.mesh=new Li(Tl(e),new Sn({vertexColors:!0,roughness:.62}),this.items.length),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.reset()}reset(){for(let t of this.items)Object.assign(t,{x:t.ox,y:t.hy,z:t.oz,vx:0,vy:0,vz:0});this.awake=!1,this.draw()}draw(){let t=new pe;for(let[e,i]of this.items.entries())this.mesh.setMatrixAt(e,t.makeTranslation(i.x,i.y-i.hy,i.z));this.mesh.instanceMatrix.needsUpdate=!0}step(t,e,i,s){let r=!1;for(let o=0;o<this.items.length;o++){let a=this.items[o];if(this.awake){a.x+=a.vx*t,a.z+=a.vz*t,a.vy-=9.81*t,a.y+=a.vy*t;let l=s.query(a.x,a.z,1),c=0;for(let h of l){if(h.y+h.hy<.21){c=Math.max(c,h.y+h.hy);continue}if(h.y-h.hy>a.y+a.hy||h.y+h.hy<a.y-a.hy||h.kind==="ramp")continue;let u=Math.cos(h.yaw||0),f=Math.sin(h.yaw||0),m=a.x-h.x,g=a.z-h.z,x=u*m-f*g,p=f*m+u*g,d=h.hx+a.hx-Math.abs(x),y=h.hz+a.hz-Math.abs(p);if(d<=0||y<=0)continue;let v=d<y?Math.sign(x):0,_=d<y?0:Math.sign(p),T=u*v+f*_,w=-f*v+u*_,E=Math.min(0,T*a.vx+w*a.vz);a.x+=T*Math.min(d,y),a.z+=w*Math.min(d,y),a.vx-=T*E*1.39,a.vz-=w*E*1.39}if(a.y<=c+a.hy){a.y=c+a.hy,a.vy=a.vy<-.9?-a.vy*.24:0;let h=fe(1-t*(.29+4.7/Math.max(.01,Math.hypot(a.vx,a.vz))));a.vx*=h,a.vz*=h}for(let h=0;h<o;h++){let u=this.items[h],f=a.x-u.x,m=a.z-u.z,g=Math.hypot(f,m)||.001;if(g>=.81||Math.abs(a.y-u.y)>.91)continue;let x=f/g,p=m/g,d=-.67*Math.min(0,(a.vx-u.vx)*x+(a.vz-u.vz)*p),y=(.81-g)*.5;a.x+=x*y,a.z+=p*y,u.x-=x*y,u.z-=p*y,a.vx+=x*d,a.vz+=p*d,u.vx-=x*d,u.vz-=p*d}Math.abs(a.vx)+Math.abs(a.vz)+Math.abs(a.vy)>.001&&(r=!0)}Math.abs(e.x-a.x)<5&&Math.abs(e.z-a.z)<5&&i.push(a)}this.awake&&this.draw(),this.awake=r}};var Ol=class{init(){if(this.ctx){this.ctx.resume().catch(()=>{});return}if(!window.AudioContext)return;let t=this.ctx=new AudioContext;this.out=t.createGain(),this.out.gain.value=.48;let e=t.createDynamicsCompressor();this.out.connect(e),e.connect(t.destination);let s=(this.buffer=t.createBuffer(1,t.sampleRate*2,t.sampleRate)).getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.motor=t.createGain(),this.motor.gain.value=0,this.low=t.createBiquadFilter(),this.low.type="lowpass",this.low.frequency.value=290,this.low.Q.value=1,this.motor.connect(this.low),this.low.connect(this.out),this.bank=[.5,1,1.006,1.5,2,3].map((r,o)=>{let a=t.createOscillator(),l=t.createGain();return a.type=o===1?"sawtooth":"triangle",a.frequency.value=35,l.gain.value=[.55,.63,.31,.27,.22,.14][o],a.connect(l),l.connect(this.motor),a.start(),{o:a,mul:r}}),this.wind=this.noise(500,.75),this.skid=this.noise(1320,4)}noise(t,e){let i=this.ctx,s=i.createBufferSource(),r=i.createBiquadFilter(),o=i.createGain();return s.buffer=this.buffer,s.loop=!0,r.type="bandpass",r.frequency.value=t,r.Q.value=e,s.connect(r),r.connect(o),o.connect(this.out),o.gain.value=0,s.start(),{g:o,f:r,o:s}}step(t,e,i,s,r){let o=this.ctx;if(!o)return;let a=o.currentTime,l=s?.6:1;if(this.out.gain.setTargetAtTime(e?.48:0,a,.045),!e)return;let c=Math.max(680,t.rpm)/60*[3,2,2][r]*l;for(let{o:h,mul:u}of this.bank)h.frequency.setTargetAtTime(u*c,a,.045);this.low.frequency.setTargetAtTime(c*2.1+95+i*300,a,.065),this.motor.gain.setTargetAtTime((.13+.22*i+.08*fe(t.rpm/6200))*(1-t.engineDamage*.5),a,.065),this.skid.g.gain.setTargetAtTime(fe(t.slip*1.35-.22)*fe(Math.abs(t.speed)*.13)*.46,a,.05),this.skid.f.frequency.setTargetAtTime((1120+t.slip*450)*l,a,.12),this.wind.g.gain.setTargetAtTime(fe(Math.abs(t.speed)*.018)*.37,a,.12)}impact(t){let e=this.ctx;if(!e||e.currentTime-(this.last??-1)<.1)return;let i=this.last=e.currentTime,s=fe(t.speed/17,.15,1);for(let[r,o,a,l]of[[97,1.1,5,.18],[640,1.1,1.6,.11],[3800,.55,.35,.18]]){let{o:c,g:h,f:u}=this.noise(r,o);h.gain.setValueAtTime(a*s,i),h.gain.exponentialRampToValueAtTime(1e-4,i+l*4),u.frequency.exponentialRampToValueAtTime(r*.44,i+l),c.stop(i+l*4)}}};var hr=(n,t)=>n.reduce((e,i)=>Math.abs(i-t)<Math.abs(e-t)?i:e),bh=["Anchor","Seaside","Canyon","Bishop","Victoria","Grand","Kingsway","Central","Sunset","Marina","Harbour","Willow","Pearl","Coast"];function ld(n,t){let e=hr(n.xs,t.x),i=hr(n.zs,t.z),s=Math.abs(e-t.x),r=Math.abs(i-t.z);return t.x>8&&t.x<94&&t.z>8&&t.z<86?"Test circuit":s<r?bh[n.xs.indexOf(e)]+" Ave":bh[(n.zs.indexOf(i)+7)%bh.length]+" St"}function wh(n,t,e){let i=hr(n.xs,t.x),s=hr(n.zs,t.z);if(Math.abs(t.x-i)<Math.abs(t.z-s)){let a=Math.cos(e)>=0?1:-1;return[i+a*1.8,t.z,a===1?0:Math.PI]}let o=Math.sin(e)<0?1:-1;return[t.x,s+o*1.8,-o*Math.PI/2]}function cd({xs:n,zs:t}){let e=n.indexOf(0),i=t.indexOf(0),s=n[e+2],r=t[i-2],o=n[e-1],a=t[i+1];return[[1.8,11],[1.8,r+13],[s-16,r+1.8],[s-1.8,-15],[s-16,a-1.8],[o+16,a-1.8],[o+1.8,14],[-12,1.8],[1.8,44]]}function Th(n,t,e,i,s,r=!1){let o=n.getContext("2d"),a=n.width,l=n.height,{xs:c,zs:h}=t,u=r?(c.at(-1)+c[0])/2:e.position.x,f=r?(h.at(-1)+h[0])/2:e.position.z,m=a/(r?Math.max(c.at(-1)-c[0],h.at(-1)-h[0])+52:268),g=r?0:e.yaw;o.fillStyle="#192432",o.fillRect(0,0,a,l),o.save(),o.translate(a/2,l/2),o.scale(m,m),o.rotate(g),o.translate(-u,-f),o.lineCap="square",o.fillStyle="#304450";for(let p of t.boxes)(r||Math.abs(p.x-u)<200&&Math.abs(p.z-f)<200)&&p.hx>3&&p.hz>3&&p.hy>1&&o.fillRect(p.x-p.hx,p.z-p.hz,p.hx*2,p.hz*2);o.fillStyle="#526153",o.fillRect(8,8,86,78),o.lineWidth=14,o.strokeStyle="#647282",o.beginPath();for(let p of c)o.moveTo(p,h[0]),o.lineTo(p,h.at(-1));for(let p of h)o.moveTo(c[0],p),o.lineTo(c.at(-1),p);o.stroke(),o.textAlign="center",o.fillStyle="#e0ff43",o.font="bold "+(r?19:11)+"px Arial",o.fillText("TEST",51,51),o.fillStyle="#dce2eb";for(let p of i.list)Math.abs(p.x-u)<220&&Math.abs(p.z-f)<220&&o.fillRect(p.x-1.7,p.z-1.7,3.4,3.4);if(s.length){o.lineWidth=r?6:3.5,o.strokeStyle="#e0ff43",o.beginPath();let p=[e.position.x,e.position.z];o.moveTo(...p);for(let[_,T]of s)Math.abs(_-p[0])>14&&Math.abs(T-p[1])>14&&(Math.abs(p[0]-hr(c,p[0]))<Math.abs(p[1]-hr(h,p[1]))?o.lineTo(p[0],T):o.lineTo(_,p[1])),o.lineTo(_,T),p=[_,T];o.stroke();let[d,y]=s[0],v=Math.hypot(d-u,y-f);!r&&v>116&&(d=u+(d-u)*116/v,y=f+(y-f)*116/v),o.fillStyle="#e0ff43",o.beginPath(),o.arc(d,y,r?15:8,0,Math.PI*2),o.fill()}o.translate(e.position.x,e.position.z),o.rotate(-e.yaw);let x=r?1.9:1;if(o.beginPath(),o.moveTo(0,-13*x),o.lineTo(10*x,11*x),o.lineTo(0,7*x),o.lineTo(-10*x,11*x),o.closePath(),o.fillStyle="white",o.lineWidth=2.6*x,o.strokeStyle="#0c1727",o.stroke(),o.fill(),o.restore(),r)return p=>{let d=n.getBoundingClientRect(),y=Math.min(d.width,d.height);return[u+(p.clientX-d.left-d.width/2)/y*a/m,f+(p.clientY-d.top-d.height/2)/y*l/m]}}function hd(n){let t=new Ae,e=new Be({color:14745411,transparent:!0,opacity:.85,side:Me}),i=new re(new Wr(7.1,7.6,48),e);i.rotation.x=-Math.PI/2,i.position.y=.08,t.add(i);let s=new re(new Ln(7.4,7.4,3,48,1,!0),new Be({color:14745411,transparent:!0,opacity:.13,side:Me,depthWrite:!1}));s.position.y=1.5,t.add(s);let r=new re(new Hr(1.5,2,4),e);return r.rotation.x=Math.PI,t.add(r),t.visible=!1,n.add(t),(o,a)=>{t.visible=!!o,o&&(t.position.set(o[0],0,o[1]),r.position.y=5+.5*Math.sin(a*4),r.rotation.y=a)}}var Pt=n=>document.getElementById(n),xd={seed:7426,graphics:"High",volume:!0,traffic:42,car:0,credits:0,best:{},builds:mi.map(n=>({paint:n.color,engine:0,tyres:0,steering:1}))},_d="horizon_drive_city_1",Ht=xd;try{let n=JSON.parse(localStorage.getItem(_d));if(n?.builds?.length===3)Ht={...xd,...n};else{let t=JSON.parse(localStorage.getItem("horizon_drive_garage_v2"));t&&Number.isFinite(t.credits)&&(Ht.credits=Math.max(0,Math.trunc(t.credits)))}}catch{}var vi=()=>{try{localStorage.setItem(_d,JSON.stringify(Ht))}catch{}},yo=n=>n.toLocaleString("en-US")+" CR",Rh=()=>["Pacific","Harbor","Sierra","Palisade","Alta","Arcadia","Catalina","Marlin"][Ht.seed%8]+" City",Vl=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),ce=new Nl,Hl=new Ol,vs={},jn={throttle:0,steer:0,brake:0,handbrake:0},An=new Or,Mi=new Ge(55,innerWidth/innerHeight,.075,1600),Xi=new gl({canvas:Pt("road"),antialias:!0,powerPreference:"high-performance"});Xi.shadowMap.type=jr;var Ih=jf(An,Xi),Se=new Rl(An,Mi),Ph=new Il(An),To=new Ll(An),Dh=hd(An),yd=ed(),vo=new Fl(An);An.add(yd.group);var ve,ur,En,Bn,Lt,Gt="",ti="",Ms=!1,ei=!1,Wi=null,ud=0,Ss=0,vd=0,_o=0,Mo=0,fd=0,So=0,Lh=0,ke=[],Uh=0,Eh=0,dr=0,Ch=!1,dd,Wl=!1,Gl=!1,pd=0,qi=!0,Md=["Ramp jump","Pole impact","Block wall","Crash drums"],_s=()=>!!Gt&&!ti&&Wl&&!ce.active,bo=()=>Ht.builds[Ht.car],Sd=()=>{let n=mi[Ht.car],t=bo();return{...n,power:Math.round(n.power*(1+t.engine*.12)),grip:1+t.tyres*.07,steering:t.steering,color:t.paint}};function _n(n,t=2200){clearTimeout(dd),Pt("toast").textContent=n,Pt("toast").hidden=!1,dd=setTimeout(()=>Pt("toast").hidden=!0,t)}function Nh(){let n=Ht.graphics==="Low",t=Ht.graphics==="High";Xi.setPixelRatio(Math.min(devicePixelRatio,t?1.6:1)*Math.min(1,Math.sqrt((t?285e4:n?54e4:128e4)/(innerWidth*innerHeight)))),Xi.setSize(innerWidth,innerHeight,!1),Mi.aspect=innerWidth/innerHeight,Mi.updateProjectionMatrix(),Xi.shadowMap.enabled=!n,Xi.shadowMap.autoUpdate=!0,qi=!0}function bd(){ce.reset(),En?.dispose(),En=new Pl(An,ve,Ht.seed,Ht.traffic),En.clearSpawn(Lt.position)}function wd(){ve?.dispose(),En?.dispose(),En=null,Bn?.dispose(),Bn=null,To.clear(),Dh(null,0),Ph.group.visible=!1,ve=Hf(Ht.seed),An.add(ve.group),ur=new El([...ve.boxes,...yd.boxes]),Ih.capture(gi(1.8,1.5,65)),Pt("place").textContent=Rh()+"  /  "+String(Ht.seed).padStart(4,"0"),wo(),bd()}function wo(){let n=Sd(),t=Gt&&Lt?Lt.position:gi(1.8,0,65),e=Gt&&Lt?Lt.yaw:0;Bn?.dispose(),Bn=rr(n),An.add(Bn.group),Lt=new Qn(n,t.x,t.z,e),Lt.onImpact=R_,Pt("carName").textContent=n.name,Pt("carType").textContent=Math.round(n.power*1.341)+" HP   /   "+n.drive,Pt("dots").innerHTML=mi.map((i,s)=>'<i class="'+(s===Ht.car?"on":"")+'"></i>').join(""),Se.reset(Lt),qi=!0}function R_(n){n.speed<1.5||((Ss>=Mo||n.speed>fd)&&(fd=n.speed,Mo=Ss+2.2,Pt("impact").textContent=(n.roof?"Roof strike ":n.box?"Impact ":"Landing ")+Math.round(n.speed*3.6)+" km/h",Pt("impact").hidden=!1),Se.shake=Math.max(Se.shake,fe(n.deltaV*.009,0,.28)),To.impact(n,Lt),Hl.impact(n))}function Xl(){for(let n in vs)vs[n]=!1;Wi=null,Se.rear=!1}function yi(){ti="",Pt("veil").hidden=!0,Pt("dialog").innerHTML="",Xl(),qi=!0,document.activeElement?.blur&&document.activeElement.blur()}function gs(){let n;Gt==="park"?n=[[24,78,0],[50,78,0],[76,78,0],[37,78,0]][dr]:Gt==="race"?(n=[1.8,65,0],ke=cd(ve),Lh=So=0,Ch=!1):n=wh(ve,Lt.position,Lt.yaw),Gt!=="park"&&Gt!=="race"&&(n[0]=fe(n[0],ve.xs[0]-3,ve.xs.at(-1)+3),n[1]=fe(n[1],ve.zs[0]-3,ve.zs.at(-1)+3)),Lt.reset(...n),ce.reset(),vo.reset(),To.clear(),En.clearSpawn(Lt.position),Se.reset(Lt),Pt("impact").hidden=!0,Mo=0,qi=!0}function fr(n){yi(),Pt("toast").hidden=!0,Gt=n,document.body.dataset.screen=Gt?"play":"home",Uh=0,Ms=ei=!1,dr=0,ke=[],_o=0,Se.mode=0,Lt.reset(1.8,65,0),Gt==="delivery"&&(ke=[[ve.xs[2],ve.zs[3]],[ve.xs[7],ve.zs[1]]],_n("Collect the parcel at the yellow gate")),gs(),Gt==="park"&&_n("1 Jump  \xB7  2 Poles  \xB7  3 Wall  \xB7  4 Drums",4200),Gt==="race"&&_n("The clock starts when you move"),Gt||(Lt.reset(1.8,65,0),Se.reset(Lt))}function I_(n){Ht.car=(Ht.car+mi.length+n)%mi.length,vi(),wo(),ti==="garage"&&ys("garage")}function kl(n){Ht.credits+=n,vi()}var Bl=[];function P_(n){ur.query(Lt.position.x,Lt.position.z,5,Bl),En.step(n,Lt,ur,Bl),vo.step(n,Lt.position,Bl,ur),Lt.step(n,jn,Bl),ce.capture(Lt,En,vo,jn.brake>.2||jn.handbrake);let t=Lt.position;if(!Number.isFinite(t.x+t.y+t.z)||t.y<-6||Math.abs(t.x)>800||Math.abs(t.z)>800){fr(Gt);return}if(vd+=n,Uh+=n,Gt==="race"&&(Ch||Math.abs(Lt.speed)>.2)&&(Ch=!0,So+=n),Eh+=Math.min(75,Math.abs(Lt.speed))*n,Eh>=500&&(Eh-=500,kl(250)),ke.length&&Math.hypot(t.x-ke[0][0],t.z-ke[0][1])<7.5)if(ke.shift(),Gt==="race"){if(Lh++,!ke.length){let e=Ht.best[Ht.seed]||1/0;Ht.best[Ht.seed]=Math.min(e,So),kl(2500),vi(),ys("finish")}}else if(Gt==="delivery")if(ke.length)_n("Parcel collected \xB7 Deliver it across town");else{let e=1500+Math.round((1-Lt.damage)*1e3);kl(e),_n("Delivered  +"+yo(e)),Gt="drive"}else _n("Destination reached")}function Fh(n,t){Bn.group.position.copy(Lt.position),Bn.group.quaternion.copy(Lt.quaternion),Bn.update(Lt,t,jn.brake>.2||jn.handbrake,!1),En.show(Lt.position,t),Ph.update(Lt,ei),t>0&&To.step(Lt,t),Dh(ke[0],vd),Se.draw(Lt,ur,!Gt,n,Ss),ve.update(Mi),Ih.update(Lt.position,Mi),Xi.render(An,Mi),Gt&&D_()}function Td(n){let t=0;for(let e of n.nodes)t=Math.max(t,e.p.distanceToSquared(e.base));return Math.round(Math.sqrt(t)*100)+" cm max bend"}function D_(){let n=Math.round(Math.hypot(Lt.velocity.x,Lt.velocity.z)*3.6);Pt("gear").textContent=Lt.gear===-1?"R":Lt.gear,Pt("speed").textContent=String(n).padStart(3,"0"),Pt("rpm").firstElementChild.style.transform="scaleX("+fe(Lt.rpm/7500)+")",Pt("cond").textContent="Body "+Math.round(100*(1-Lt.damage))+"%",Pt("cond").style.color=Lt.damage>.5?"#ff795f":Lt.damage>.18?"#ffd257":"white",Pt("cash").textContent=yo(Ht.credits),Pt("modeTitle").textContent=Gt==="park"?Md[dr]:Gt==="race"?Vl(So):Gt==="delivery"?ke.length===2?"Pickup":"Drop-off":"Free drive",Pt("modeInfo").textContent=Gt==="park"?"Crash park   /   "+(dr+1)+" of 4":Gt==="race"?"Gate "+Lh+" / 9"+(Ht.best[Ht.seed]?"    PB "+Vl(Ht.best[Ht.seed]):""):ke.length?Math.round(Math.hypot(ke[0][0]-Lt.position.x,ke[0][1]-Lt.position.z))+" m to go":Rh(),Pt("assist").textContent=[Ms?"0.25\xD7 speed":"",ei?Td(Lt):""].filter(Boolean).join("  /  "),Pt("shortcut").style.opacity=Uh<9?1:0,Ss>Mo&&(Pt("impact").hidden=!0),(Lt.damage>.72||Lt.overturned)&&Ss>Mo&&(Pt("impact").textContent="R  /  Recover & repair",Pt("impact").hidden=!1),Pt("street").textContent=ld(ve,Lt.position),Th(Pt("map"),ve,Lt,En,ke)}function L_(){let n=navigator.getGamepads?.()[0],t=i=>vs[i]?1:0,e=n?.axes[0]||0;jn.throttle=Math.max(t("KeyW"),t("ArrowUp"),n?.buttons[7]?.value||0),jn.brake=Math.max(t("KeyS"),t("ArrowDown"),n?.buttons[6]?.value||0),jn.handbrake=t("Space")||n?.buttons[0]?.value||0,jn.steer=fe((t("KeyD")||t("ArrowRight"))-(t("KeyA")||t("ArrowLeft"))+(Math.abs(e)>.1?e:0),-1,1)}function Ed(){if(ce.active)ce.active=!1,Pt("review").hidden=!0,document.body.classList.remove("replay"),vo.draw(),Se.reset(Lt),qi=!0,Xl();else if(Gt){if(ce.length<12){_n("Drive a little further to start a replay");return}yi(),ce.start(Lt),To.clear(),Dh(null,0),Se.mode=0,Se.reset(Lt),Se.hold=1e3,Se.orbit=-.78,Se.tilt=.11,Pt("scrub").max=ce.length-1,Pt("review").hidden=!1,document.body.classList.add("replay")}}function U_(n){ce.show(n,En,vo);let t=ce.ghost;Bn.group.position.copy(t.position),Bn.group.quaternion.copy(t.quaternion),Bn.update(t,0,ce.brake),Ph.update(t,ei),Se.hold=1e3,Se.draw(t,ur,!1,n,Ss),ve.update(Mi),Ih.update(t.position,Mi),Xi.render(An,Mi),Pt("scrub").value=Math.floor(ce.at),Pt("replayTime").textContent=((ce.at-ce.length+1)/30).toFixed(1)+"s",Pt("replayButton").textContent=ce.playing?"Pause":"Play",Pt("modeTitle").textContent="Replay  /  0.5\xD7",Pt("modeInfo").textContent=Math.round(t.velocity.length()*3.6)+" KM/H   /   Body "+Math.round((1-t.damage)*100)+"%",Pt("assist").textContent=ei?Td(t):"Drag to look around"}Pt("scrub").oninput=n=>{ce.at=Number(n.target.value),ce.playing=!1};function Ad(n){let t=fe((n-ud)*.001,0,.1);ud=n;let e=0;if(ti||(Ss+=t),_s())for(L_(),_o+=t*(Ms?.25:1);_o>=1/120&&_s();)P_(1/120),e+=1/120,_o-=1/120;else _o=0;ce.active?U_(t):!Gl&&(qi||_s()||!Gt&&!ti&&n-pd>33)&&(Fh(t,e),qi=!1,pd=n),Hl.step(Lt,_s()&&Ht.volume,jn.throttle,Ms,Ht.car),requestAnimationFrame(Ad)}var Ah=n=>'<svg><use href="#'+n+'"/></svg>',ye=(n,t,e="")=>'<button class="'+e+'" data-do="'+n+'">'+t+"</button>",_i=(n,t)=>'<div class="row">'+n+t+"</div>",zl=n=>'<div class="sub">'+n+"</div>",md=(n,t,e)=>'<select id="'+n+'">'+Object.entries(t).map(([i,s])=>'<option value="'+i+'" '+(String(e)===i?"selected":"")+">"+s+"</option>").join("")+"</select>";function ys(n){ti=n,Xl(),Pt("veil").hidden=!1,Pt("veil").classList.toggle("workshop",n==="garage"&&!Gt);let t={pause:"Paused",garage:"Garage",finish:"Finish",map:"City map",settings:"Settings"},e='<button aria-label="Close" class="icon close" data-do="close">'+Ah("close")+"</button><h2>"+t[n]+"</h2>";if(n==="pause"&&(e+=ye("close","Resume","go"),Gt==="park"&&(e+='<div class="row">'+ye("lane0","Jump")+ye("lane1","Poles")+ye("lane2","Wall")+ye("lane3","Drums")+"</div>"),e+=ye("replay","Instant replay")+ye("reset","Recover & repair")+ye("slow",Ms?"Normal speed":"Slow motion")+ye("frame",ei?"Hide frame":"Show frame"),e+=ye("map","Map & jobs")+ye("garage","Garage")+ye("settings","Settings")+ye("home","Main menu")),n==="finish"&&(e+=zl("Nine gates cleared")+_i("Time",Vl(So))+_i("City record",Vl(Ht.best[Ht.seed]))+_i("Reward","+2,500 CR")+ye("race","Run again","go")+ye("home","Main menu")),n==="settings"&&(e+=_i("Quality",md("quality",{High:"High",Medium:"Medium",Low:"Low"},Ht.graphics))+_i("Traffic",md("density",{0:"Empty",18:"Light",42:"Normal",80:"Busy"},Ht.traffic)),e+=zl("Driving controls")+'<div class="keys"><kbd>WASD</kbd> or <kbd>\u2191 \u2190 \u2193 \u2192</kbd> Drive & reverse<br><kbd>Space</kbd> Handbrake &nbsp; <kbd>R</kbd> Recover & repair<br><kbd>C</kbd> Camera &nbsp; <kbd>B</kbd> Look back &nbsp; <kbd>M</kbd> Map<br><kbd>G</kbd> Garage &nbsp; <kbd>J</kbd> Delivery &nbsp; <kbd>P</kbd> Pause<br><kbd>T</kbd> Slow motion &nbsp; <kbd>X</kbd> Frame strain<br><kbd>V</kbd> Instant replay<br><kbd>1\u20134</kbd> Switch lanes at the crash park<br>Aim two wheels off the ramp to try a roll.<br>Drag to orbit the car. Scroll to zoom.<br>Gamepad \xB7 Left stick, triggers and A</div>',e+=ye("close","Done","go")),n==="garage"){let i=bo(),s=Sd();e+=_i(ye("prev",Ah("prev"),"icon"),"<b>"+s.name+"</b>"+ye("next",Ah("next"),"icon"))+"<p>"+Math.round(s.power*1.341)+" HP &nbsp; / &nbsp; "+s.mass+" KG &nbsp; / &nbsp; "+s.drive+"<br>"+s.description+"</p>";let r=[mi[Ht.car].color,16760590,42405,1529545,8394436,9574700,16053484,2303021];e+='<div class="swatches">'+r.map(o=>'<button aria-label="Paint #'+o.toString(16)+'" class="paint '+(i.paint===o?"on":"")+'" style="background:#'+o.toString(16).padStart(6,"0")+'" data-do="paint'+o+'"></button>').join("")+"</div>",e+=zl("Upgrades   /   "+yo(Ht.credits));for(let[o,a]of[["engine","Engine"],["tyres","Tyres"]]){let l=750*(i[o]+1);e+=_i("<span>"+a+" \xB7 "+i[o]+"/3<small>"+(o==="engine"?"+12% power":"+7% grip")+" per level</small></span>",i[o]>=3?"Maxed":ye(o,yo(l),"action"))}e+=_i("Steering response",'<input type="range" aria-label="Steering response" id="steering" min=".7" max="1.3" step=".05" value="'+i.steering+'">'),e+="<p>Earn credits from time trials, deliveries and every 500 m driven."+(Gt?" Changing your build resets the run.":"")+"</p>"+ye("close","Done","go")}if(n==="map"&&(e+=zl(Rh()+" \xB7 "+Ht.seed)+'<canvas id="fullMap" width="1000" height="1000"></canvas>',(!Gt||Gt==="drive")&&(e+="<p>Tap a street to set your destination.</p>"),Gt?e+=ye("delivery","Start delivery   /   Up to 2,500 CR","go")+ye("park","Crash park"):e+=_i("City seed",'<input type="number" min="1" max="999999" step="1" value="'+Ht.seed+'" id="seed">')+ye("create","Build this city","go")+ye("random","Generate a new city")+ye("delivery","Delivery run")),Pt("dialog").innerHTML=e,n==="map"){let i=Th(Pt("fullMap"),ve,Lt,En,ke,!0);(!Gt||Gt==="drive")&&(Pt("fullMap").onclick=s=>{let[r,o]=i(s),[a,l]=wh(ve,{x:r,z:o},0);Gt||fr("drive"),ke=[[fe(a,ve.xs[0],ve.xs.at(-1)),fe(l,ve.zs[0],ve.zs.at(-1))]],yi(),_n("Destination set")})}n==="settings"&&(Pt("density").onchange=i=>{Ht.traffic=+i.target.value,vi(),bd(),qi=!0},Pt("quality").onchange=i=>{Ht.graphics=i.target.value,vi(),Nh()}),n==="garage"&&(Pt("steering").onchange=i=>{bo().steering=+i.target.value,vi(),wo(),Gt&&gs()})}function gd(n){Ht.seed=fe(Math.round(n),1,999999),vi(),yi(),Pt("load").hidden=!1,Gl=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{wd(),fr(""),Gl=!1,Fh(0,0),Pt("load").hidden=!0}))}function Cd(){Pt("soundIcon").setAttribute("href",Ht.volume?"#speaker":"#mute")}function xs(n){if(!(!Wl||Gl)){if(Ht.volume&&Hl.init(),n==="replay"){Ed();return}if(n==="toggleReplay"){ce.at>=ce.length-1&&(ce.at=0),ce.playing=!ce.playing;return}if(n==="close"){if(ti==="finish"){fr("");return}Gt&&ti!=="pause"?ys("pause"):yi()}else if(n==="sound")Ht.volume=!Ht.volume,Ht.volume&&Hl.init(),Cd(),vi();else if(["pause","map","settings","garage"].includes(n))ys(n);else if(n==="home")fr("");else if(["drive","park","race","delivery"].includes(n))fr(n);else if(n==="prev"||n==="next")I_(n==="next"?1:-1),Gt&&gs();else if(n.startsWith("paint"))bo().paint=+n.slice(5),vi(),wo(),Gt&&gs(),ys("garage");else if(n==="engine"||n==="tyres"){let t=bo(),e=750*(t[n]+1);if(Ht.credits<e){_n("Earn "+yo(e-Ht.credits)+" more");return}if(t[n]>=3)return;t[n]++,kl(-e),wo(),Gt&&gs(),ys("garage")}else n==="random"?gd(1+Math.floor(Math.random()*999998)):n==="create"?Pt("seed").valueAsNumber>=1?gd(Pt("seed").valueAsNumber):_n("Enter a seed from 1 to 999999"):n==="reset"?(gs(),yi(),_n(Gt==="race"?"Trial restarted":"Repaired")):n.startsWith("lane")&&Gt==="park"?(dr=+n[4],gs(),yi(),_n(Md[dr])):n==="slow"?(Ms=!Ms,yi()):n==="frame"?(ei=!ei,yi()):n==="cam"&&(Se.mode=(Se.mode+1)%3,Se.reset(Lt),_n(["Chase","Hood","Overhead"][Se.mode],950))}}document.addEventListener("click",n=>{let t=n.target.closest("[data-do]")?.dataset.do;t?(n.target.closest("button")?.blur(),xs(t)):n.target===Pt("veil")&&xs("close")});addEventListener("keydown",n=>{if(!Wl||n.altKey||n.ctrlKey||n.metaKey)return;let t=n.code;if(ce.active){n.repeat||((t==="KeyV"||t==="Escape")&&Ed(),t==="Space"&&(n.preventDefault(),xs("toggleReplay")),t==="KeyX"&&(ei=!ei));return}if(t==="Escape"||t==="KeyP"){n.repeat||(ti?xs("close"):Gt&&xs("pause"));return}if(!(ti||n.target.tagName==="BUTTON")&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&n.preventDefault(),!n.repeat)){if(Gt){let e={KeyV:"replay",KeyM:"map",KeyG:"garage",KeyJ:"delivery",KeyC:"cam",KeyR:"reset",KeyX:"frame",KeyT:"slow",Digit1:"lane0",Digit2:"lane1",Digit3:"lane2",Digit4:"lane3"}[t];e&&xs(e)}else{let e={Enter:"drive",Space:"drive",KeyW:"drive",ArrowUp:"drive",ArrowLeft:"prev",ArrowRight:"next",KeyG:"garage",KeyM:"map",KeyJ:"delivery"}[t];e&&xs(e)}vs[t]=!0,t==="KeyB"&&(Se.rear=!0)}});addEventListener("keyup",n=>{vs[n.code]=!1,n.code==="KeyB"&&(Se.rear=!1)});for(let n of document.querySelectorAll("[data-key]")){let t=n.dataset.key;n.onpointerdown=e=>{n.setPointerCapture(e.pointerId),vs[t]=!0,e.preventDefault()},n.onlostpointercapture=n.onpointercancel=n.onpointerup=()=>vs[t]=!1}Pt("road").onpointerdown=n=>{(_s()||ce.active)&&(Wi={x:n.clientX,y:n.clientY},Pt("road").setPointerCapture(n.pointerId))};Pt("road").onpointermove=n=>{Wi&&(Se.rotate(n.clientX-Wi.x,n.clientY-Wi.y),Wi.x=n.clientX,Wi.y=n.clientY)};Pt("road").onlostpointercapture=()=>Wi=null;Pt("road").onwheel=n=>{(_s()||ce.active)&&Se.wheel(n.deltaY)};addEventListener("blur",()=>{Xl(),_s()&&ys("pause"),ce.active&&(ce.playing=!1)});addEventListener("resize",Nh);function N_(){try{Nh(),Cd(),wd(),Fh(0,0),Wl=!0,Pt("load").hidden=!0,requestAnimationFrame(Ad)}catch(n){throw Pt("loadingText").textContent="Could not start the 3D renderer",n}}N_();})();
