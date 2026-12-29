(()=>{var Xo=["Potato","Low","Medium","High","Ultra","Cinematic"],jn=["Off","Low","High","Ultra"],yg={size:["Display height",["Native",540,720,900,1080,1440,2160],"Canvas height, capped to the display. Lower values save fill rate."],scale:["Internal resolution scale",[50,150,5],"Percent of output resolution. Strong impact on GPU time."],dynamic:["Dynamic resolution",!0,"Vary internal scale to keep the selected frame rate."],target:["Target FPS",[30,45,60,90,120,144],"Higher targets trade detail for speed when adaptive options are on."],limitFPS:["FPS limit",["Display",30,45,60,90,120,144],"Browser display sync is always active. A lower cap saves power."],upsample:["Upscaling",["Linear","Bicubic"],"Bicubic reconstruction takes more texture samples."],aa:["Anti-aliasing",!0,"Edge-aware smoothing. Moderate cost at high resolutions."],sharp:["Sharpening",[0,100,5],"Recover fine detail after resampling. Low cost."],texture:["Texture size",[256,512,1024],"Maximum scanned surface resolution. Affects GPU memory."],aniso:["Anisotropy",[1,2,4,8,16],"Cleaner surfaces at grazing angles. Increases texture bandwidth."],geometry:["Geometry quality",jn,"Distant mesh complexity and material relief. Ultra uses parallax."],detail:["Environmental detail",jn,"Distance and density of small set dressing. Affects draw calls."],lighting:["Lighting",jn,"Local lights, flashes and sky illumination. Affects shading cost."],shadows:["Shadow quality",jn,"Filter softness and refresh frequency. High cost."],sizeShadow:["Shadow resolution",[512,1024,2048,4096],"Larger shadow maps sharpen edges and increase memory use."],shadowDistance:["Shadow distance",[14,42,2],"Shadow coverage in metres. Short distances give sharper nearby detail."],autoShadow:["Adaptive shadows",!0,"Lower shadow resolution under sustained GPU load."],ao:["Ambient occlusion",jn,"Depth-based contact shading. Higher levels take more samples."],reflections:["Reflections",jn,"Room capture probes, then screen-space floor rays on High and Ultra."],volume:["Volumetric lighting",jn,"Light scattering sampled from sun visibility. High GPU cost."],particles:["Particles",jn,"Dust, sparks and fragments per hit. CPU and GPU cost."],decals:["Impact marks",jn,"Bounds the number of persistent marks. Small GPU cost."],debris:["Debris limit",[0,240,10],"Maximum moving chips and fragments. CPU cost."],physics:["Physics quality",jn.slice(1),"Solver quality for loose props. High settings cost CPU time."],animation:["Animation quality",jn.slice(1),"Distant animation frequency. Higher values cost CPU time."],grain:["Film grain",[0,100,5],"Time-varying sensor noise. Low cost."],chroma:["Color fringing",[0,100,5],"RGB separation near the border. Low cost."],distortion:["Lens distortion",[0,100,5],"Wide-angle barrel curve. Low cost."],vignette:["Lens shading",[0,100,5],"Darken the edges of the lens. Low cost."],blur:["Motion blur",[0,100,5],"Optional edge blur during turns. Stops with the mouse. Moderate GPU cost."],dof:["Depth of field",[0,100,5],"Focus on the center distance. Moderate GPU cost."],bloom:["Bloom",[0,100,5],"Glow from bright windows and lamps. Moderate GPU cost."],adaptation:["Exposure adaptation",!0,"Meter the scene and adjust gradually. Low GPU cost."],exposure:["Exposure",[50,165,5],"Sensor brightness. No performance cost."],grade:["Color grading",[0,100,5],"Restrained contrast and cooler shadows. Low cost."],tone:["Tone curve",["Neutral","Filmic","ACES"],"Highlight roll-off. Low cost."],overlay:["FPS and frame time",!0,"Show a small rolling performance readout."]},vg={xSens:["Horizontal sensitivity",[10,250,5]],ySens:["Vertical sensitivity",[10,250,5]],padDead:["Gamepad dead zone",[0,40,1]],invert:["Invert Y",!0],runToggle:["Toggle sprint",!0],duckToggle:["Toggle crouch",!0],fov:["Vertical field of view",[54,94,1]],bob:["Walking motion",[0,100,5]],sway:["Equipment sway",[0,100,5]],roll:["Camera rotation",[0,100,5]],stabilizer:["Stabilization",[0,100,5]],reduced:["Reduce camera motion",!0,"Damp bob, sway, roll, lens distortion and motion blur without changing your sliders."],safe:["Reduce flashes",!0],teamColors:["High-contrast teams",!0],subtitles:["Sound captions",!0],scaleUI:["HUD scale",[75,145,5]],cross:["Center dot",!0]},Ru=Object.fromEntries(["master","equipment","footsteps","ambience","music","interface"].map(s=>[s,[s[0].toUpperCase()+s.slice(1),[0,100,5]]]));Ru.compression=["Headphone compression",!0,"Tame loud peaks and bring out quiet sounds."];Ru.hrtf=["HRTF spatialization",!0,"Use a headphone spatial model for positional sounds."];var _g={mode:["Mode",["ffa","team","target"]],bots:["AI players",[2,4,6,8,12]],difficulty:["Difficulty",["Beginner","Casual","Normal","Advanced","Expert"]],duration:["Time limit",[60,120,180,300,480,600]],limit:["Score limit",[5,150,5]],respawn:["Respawn delay",[1,8,1]],reaction:["Bot reaction time",[50,150,5]],accuracy:["Bot accuracy",[50,150,5]]},ls={rules:_g,visual:yg,controls:vg,audio:Ru},Ti={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",crouch:"KeyC",shoot:"Mouse0",aim:"Mouse2",reload:"KeyR",inspect:"KeyF",next:"WheelDown",prev:"WheelUp",slot1:"Digit1",slot2:"Digit2",slot3:"Digit3",slot4:"Digit4",score:"Tab",pause:"KeyP"},Iu=(s,t)=>["difficulty","physics","animation"].includes(s)?1:t===jn?0:null,Pu=s=>Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&s[2]<s[1],Cu={scale:[65,75,85,100,110,125],texture:[256,512,512,1024,1024,1024],aniso:[1,2,4,8,12,16],geometry:[0,1,2,2,3,3],detail:[0,1,2,3,3,3],lighting:[0,1,2,3,3,3],shadows:[0,1,1,2,3,3],sizeShadow:[512,1024,2048,2048,4096,4096],shadowDistance:[18,22,28,34,36,40],ao:[0,0,1,2,3,3],reflections:[0,1,1,2,3,3],volume:[0,0,0,1,2,3],particles:[1,1,2,2,3,3],decals:[1,1,2,2,3,3],debris:[10,20,50,90,150,240],physics:[1,1,2,2,3,3],animation:[1,1,2,3,3,3],aa:[!1,!0,!0,!0,!0,!0],blur:[0,0,0,0,0,0],dof:[0,0,0,0,10,15],bloom:[0,0,15,25,30,35],sharp:[40,35,30,20,15,15],upsample:["Linear","Linear","Bicubic","Bicubic","Bicubic","Bicubic"]};Cu.aniso[4]=16;function Vs(s){let t={preset:s,dynamic:s<4,autoShadow:s<4};for(let e in Cu)t[e]=Cu[e][s];return t}var bg={...Vs(3),size:"Native",target:60,limitFPS:"Display",overlay:!1,adaptation:!0,exposure:100,grade:45,tone:"Filmic",grain:15,chroma:40,distortion:60,vignette:70,xSens:90,ySens:85,padDead:15,runToggle:!1,duckToggle:!1,invert:!1,reduced:!1,safe:!1,teamColors:!1,subtitles:!1,fov:74,bob:50,sway:65,roll:50,stabilizer:45,scaleUI:100,cross:!0,master:72,equipment:78,footsteps:80,ambience:55,music:50,interface:61,compression:!0,hrtf:!0,mode:"ffa",bots:6,difficulty:3,duration:180,limit:20,respawn:3,reaction:100,accuracy:100},lp="gamez.rawframe.1";function hp(){let s={...bg,bind:{...Ti},stats:{matches:0,wins:0,kills:0,deaths:0,shots:0,hits:0,ffa:0,team:0,target:0,seconds:0},bench:null};try{let t=JSON.parse(localStorage.getItem(lp));if(t?.version!==1)return s;for(let e of Object.values(ls))for(let[n,[,i]]of Object.entries(e)){let r=t[n],o=Iu(n,i);(i===!0?typeof r=="boolean":Pu(i)?Number.isFinite(r)&&r>=i[0]&&r<=i[1]:o!=null?Number.isInteger(r)&&r>=o&&r<o+i.length:i.includes(r))&&(s[n]=r)}Number.isInteger(t.preset)&&t.preset>=-1&&t.preset<6&&(s.preset=t.preset),t.lensRev!==2&&[10,15,20].includes(s.blur)&&(s.blur=0),t.bind&&Object.keys(t.bind).length===Object.keys(Ti).length&&Object.keys(Ti).every(e=>typeof t.bind[e]=="string"&&t.bind[e]!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(t.bind[e]))&&new Set(Object.values(t.bind)).size===Object.keys(Ti).length&&(s.bind=t.bind);for(let e of Object.keys(s.stats))Number.isFinite(t.stats?.[e])&&t.stats[e]>=0&&(s.stats[e]=t.stats[e]);t.bench&&["fps","low","p95","mb","width","height","tier","time"].every(e=>Number.isFinite(t.bench[e]))&&Xo[t.bench.tier]&&(s.bench=t.bench)}catch{}return s}function up(s){try{return localStorage.setItem(lp,JSON.stringify({...s,version:1,lensRev:2})),!0}catch{return!1}}var qp=0,yd=1,Xp=2;var vd=0,Ba=1,Ua=2,Ri=3,Zi=0,yn=1,cn=2,Ji=0,Ys=1,Oa=2,_d=3,bd=4,Yp=5,ys=100,jp=101,Zp=102,$p=103,Kp=104,Jp=200,Qp=201,t0=202,e0=203,Jc=204,Qc=205,n0=206,i0=207,s0=208,r0=209,o0=210,a0=211,c0=212,l0=213,h0=214,Ml=0,Sl=1,Tl=2,js=3,El=4,Al=5,Cl=6,Rl=7,Il=0,u0=1,d0=2,Qi=0,f0=1,p0=2,m0=3,g0=4,x0=5,y0=6,v0=7,od="attached",_0="detached",wd=300,or=301,ar=302,Pl=303,Ll=304,ka=306,Ai=1e3,xs=1001,tl=1002,Rn=1003,b0=1004;var Va=1005;var mn=1006,Fl=1007;var Qn=1008;var vn=1009,Md=1010,Sd=1011,yo=1012,Dl=1013,fi=1014,ti=1015,Ii=1016,Nl=1017,zl=1018,vo=1020,Td=35902,Ed=35899,Ad=1021,Cd=1022,_n=1023,no=1026,_o=1027,Bl=1028,Ul=1029,Rd=1030,Ol=1031;var kl=1033,Ga=33776,Ha=33777,Wa=33778,qa=33779,Vl=35840,Gl=35841,Hl=35842,Wl=35843,ql=36196,Xl=37492,Yl=37496,jl=37808,Zl=37809,$l=37810,Kl=37811,Jl=37812,Ql=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,ch=36492,lh=36494,hh=36495,uh=36283,dh=36284,fh=36285,ph=36286;var ra=2300,el=2301,Kc=2302,ad=2400,cd=2401,ld=2402;var w0=3200,M0=3201;var mh=0,S0=1,pi="",xe="srgb",Zs="srgb-linear",oa="linear",pe="srgb";var Xs=7680;var hd=519,T0=512,E0=513,A0=514,Id=515,C0=516,R0=517,I0=518,P0=519,ud=35044,Xa=35048;var Pd="300 es",hi=2e3,aa=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,ea=Math.PI/180,io=180/Math.PI;function Ms(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Ld(s,t){return(s%t+t)%t}function wg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Mg(s,t,e){return s!==t?(e-s)/(t-s):0}function na(s,t,e){return(1-e)*s+e*t}function Sg(s,t,e,n){return na(s,t,1-Math.exp(-e*n))}function Tg(s,t=1){return t-Math.abs(Ld(s,t*2)-t)}function Eg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ag(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Cg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Rg(s,t){return s+Math.random()*(t-s)}function Ig(s){return s*(.5-Math.random())}function Pg(s){s!==void 0&&(dp=s);let t=dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lg(s){return s*ea}function Fg(s){return s*io}function Dg(s){return(s&s-1)===0&&s!==0}function Ng(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bg(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function to(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ya={DEG2RAD:ea,RAD2DEG:io,generateUUID:Ms,clamp:ne,euclideanModulo:Ld,mapLinear:wg,inverseLerp:Mg,lerp:na,damp:Sg,pingpong:Tg,smoothstep:Eg,smootherstep:Ag,randInt:Cg,randFloat:Rg,randFloatSpread:Ig,seededRandom:Pg,degToRad:Lg,radToDeg:Fg,isPowerOfTwo:Dg,ceilPowerOfTwo:Ng,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Bg,normalize:pn,denormalize:to},yt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==p){let g=1-a,m=c*u+l*f+h*p+d*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),y=Math.atan2(E,m*v);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E}let w=a*v;if(c=c*g+u*w,l=l*g+f*w,h=h*g+p*w,d=d*g+x*w,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lu.copy(this).projectOnVector(t),this.sub(Lu)}reflect(t){return this.sub(Lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lu=new V,fp=new an,Jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],_=i[4],w=i[7],E=i[2],y=i[5],b=i[8];return r[0]=o*x+a*v+c*E,r[3]=o*g+a*_+c*y,r[6]=o*m+a*w+c*b,r[1]=l*x+h*v+d*E,r[4]=l*g+h*_+d*y,r[7]=l*m+h*w+d*b,r[2]=u*x+f*v+p*E,r[5]=u*g+f*_+p*y,r[8]=u*m+f*w+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fu.makeScale(t,e)),this}rotate(t){return this.premultiply(Fu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fu=new Jt;function Fd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function L0(){let s=ca("canvas");return s.style.display="block",s}var pp={};function so(s){s in pp||(pp[s]=!0,console.warn(s))}function F0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mp=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let s={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=eo(i.r),i.g=eo(i.g),i.b=eo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zs]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),s}var oe=Ug();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function eo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=ca("canvas")),Vr.width=t.width,Vr.height=t.height;let i=Vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Og=0,ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Du(i[o].image)):r.push(Du(i[o]))}else r=Du(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Du(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kg=0,Nu=new V,Ge=class s extends $i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xs,i=xs,r=mn,o=Qn,a=_n,c=vn,l=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ms(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=wd;Ge.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,w=(f+1)/2,E=(m+1)/2,y=(h+u)/4,b=(d+x)/4,M=(p+g)/4;return _>w&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=y/n,r=b/n):w>E?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=y/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=b/r,i=M/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Ge(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),Rc.subVectors(this.max,Yo),Gr.subVectors(t.a,Yo),Hr.subVectors(t.b,Yo),Wr.subVectors(t.c,Yo),hs.subVectors(Hr,Gr),us.subVectors(Wr,Hr),Gs.subVectors(Gr,Wr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Gs.z,Gs.y,hs.z,0,-hs.x,us.z,0,-us.x,Gs.z,0,-Gs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Gs.y,Gs.x,0];return!zu(e,Gr,Hr,Wr,Rc)||(e=[1,0,0,0,1,0,0,0,1],!zu(e,Gr,Hr,Wr,Rc))?!1:(Ic.crossVectors(hs,us),e=[Ic.x,Ic.y,Ic.z],zu(e,Gr,Hr,Wr,Rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new V,new V,new V,new V,new V,new V,new V,new V],ai=new V,Cc=new ui,Gr=new V,Hr=new V,Wr=new V,hs=new V,us=new V,Gs=new V,Yo=new V,Rc=new V,Ic=new V,Hs=new V;function zu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hs.fromArray(s,r);let a=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),c=t.dot(Hs),l=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vg=new ui,jo=new V,Bu=new V,Jn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);let e=jo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(jo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(Bu)),this.expandByPoint(jo.copy(t.center).sub(Bu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wi=new V,Uu=new V,Pc=new V,ds=new V,Ou=new V,Lc=new V,ku=new V,ha=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uu.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pc),a=ds.dot(this.direction),c=-ds.dot(Pc),l=ds.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Uu).addScaledVector(Pc,u),f}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,i,r){Ou.subVectors(e,t),Lc.subVectors(n,t),ku.crossVectors(Ou,Lc);let o=this.direction.dot(ku),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let c=a*this.direction.dot(Lc.crossVectors(ds,Lc));if(c<0)return null;let l=a*this.direction.dot(Ou.cross(ds));if(l<0||c+l>o)return null;let h=-a*ds.dot(ku);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Hg)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),fs.crossVectors(n,Nn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),fs.crossVectors(n,Nn)),fs.normalize(),Fc.crossVectors(Nn,fs),i[0]=fs.x,i[4]=Fc.x,i[8]=Nn.x,i[1]=fs.y,i[5]=Fc.y,i[9]=Nn.y,i[2]=fs.z,i[6]=Fc.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],w=n[11],E=n[15],y=i[0],b=i[4],M=i[8],T=i[12],S=i[1],A=i[5],I=i[9],C=i[13],z=i[2],N=i[6],L=i[10],H=i[14],F=i[3],O=i[7],X=i[11],j=i[15];return r[0]=o*y+a*S+c*z+l*F,r[4]=o*b+a*A+c*N+l*O,r[8]=o*M+a*I+c*L+l*X,r[12]=o*T+a*C+c*H+l*j,r[1]=h*y+d*S+u*z+f*F,r[5]=h*b+d*A+u*N+f*O,r[9]=h*M+d*I+u*L+f*X,r[13]=h*T+d*C+u*H+f*j,r[2]=p*y+x*S+g*z+m*F,r[6]=p*b+x*A+g*N+m*O,r[10]=p*M+x*I+g*L+m*X,r[14]=p*T+x*C+g*H+m*j,r[3]=v*y+_*S+w*z+E*F,r[7]=v*b+_*A+w*N+E*O,r[11]=v*M+_*I+w*L+E*X,r[15]=v*T+_*C+w*H+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=d*g*l-x*u*l+x*c*f-a*g*f-d*c*m+a*u*m,_=p*u*l-h*g*l-p*c*f+o*g*f+h*c*m-o*u*m,w=h*x*l-p*d*l+p*a*f-o*x*f-h*a*m+o*d*m,E=p*d*c-h*x*c-p*a*u+o*x*u+h*a*g-o*d*g,y=e*v+n*_+i*w+r*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=v*b,t[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*m-n*u*m)*b,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*b,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*b,t[4]=_*b,t[5]=(h*g*r-p*u*r+p*i*f-e*g*f-h*i*m+e*u*m)*b,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*b,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*b,t[8]=w*b,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*b,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*b,t[12]=E*b,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*g+e*d*g)*b,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,v=c*l,_=c*h,w=c*d,E=n.x,y=n.y,b=n.z;return i[0]=(1-(x+m))*E,i[1]=(f+w)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(f-w)*y,i[5]=(1-(u+m))*y,i[6]=(g+v)*y,i[7]=0,i[8]=(p+_)*b,i[9]=(g-v)*b,i[10]=(1-(u+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=qr.set(i[0],i[1],i[2]).length(),o=qr.set(i[4],i[5],i[6]).length(),a=qr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ci.copy(this);let l=1/r,h=1/o,d=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=hi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===aa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=hi,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===hi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===aa)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qr=new V,ci=new ie,Gg=new V(0,0,0),Hg=new V(1,1,1),fs=new V,Fc=new V,Nn=new V,xp=new ie,yp=new an,$e=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yp.setFromEuler(this),this.setFromQuaternion(yp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wg=0,vp=new V,Xr=new an,qi=new ie,Dc=new V,Zo=new V,qg=new V,Xg=new an,_p=new V(1,0,0),bp=new V(0,1,0),wp=new V(0,0,1),Mp={type:"added"},Yg={type:"removed"},Yr={type:"childadded",child:null},Vu={type:"childremoved",child:null},He=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new $e,n=new an,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Jt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(_p,t)}rotateY(t){return this.rotateOnAxis(bp,t)}rotateZ(t){return this.rotateOnAxis(wp,t)}translateOnAxis(t,e){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_p,t)}translateY(t){return this.translateOnAxis(bp,t)}translateZ(t){return this.translateOnAxis(wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dc.copy(t):Dc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Zo,Dc,this.up):qi.lookAt(Dc,Zo,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Xr.setFromRotationMatrix(qi),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yg),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};He.DEFAULT_UP=new V(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new V,Xi=new V,Gu=new V,Yi=new V,jr=new V,Zr=new V,Sp=new V,Hu=new V,Wu=new V,qu=new V,Xu=new ce,Yu=new ce,ju=new ce,gs=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),li.subVectors(t,e),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){li.subVectors(i,e),Xi.subVectors(n,e),Gu.subVectors(t,e);let o=li.dot(li),a=li.dot(Xi),c=li.dot(Gu),l=Xi.dot(Xi),h=Xi.dot(Gu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Xu.setScalar(0),Yu.setScalar(0),ju.setScalar(0),Xu.fromBufferAttribute(t,e),Yu.fromBufferAttribute(t,n),ju.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(Yu,r.y),o.addScaledVector(ju,r.z),o}static isFrontFacing(t,e,n,i){return li.subVectors(n,e),Xi.subVectors(t,e),li.cross(Xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),li.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;jr.subVectors(i,n),Zr.subVectors(r,n),Hu.subVectors(t,n);let c=jr.dot(Hu),l=Zr.dot(Hu);if(c<=0&&l<=0)return e.copy(n);Wu.subVectors(t,i);let h=jr.dot(Wu),d=Zr.dot(Wu);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(jr,o);qu.subVectors(t,r);let f=jr.dot(qu),p=Zr.dot(qu);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Zr,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Sp.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Sp,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(jr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function Zu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Ld(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zu(o,r,t+1/3),this.g=Zu(o,r,t),this.b=Zu(o,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=D0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return oe.workingToColorSpace(rn.copy(this),t),Math.round(ne(rn.r*255,0,255))*65536+Math.round(ne(rn.g*255,0,255))*256+Math.round(ne(rn.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=xe){oe.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,i=rn.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Nc);let n=na(ps.h,Nc.h,e),i=na(ps.s,Nc.s,e),r=na(ps.l,Nc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Yt;Yt.NAMES=D0;var jg=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Ys,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Qc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Qc&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new V,zc=new yt,Zg=0,on=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zc.fromBufferAttribute(this,e),zc.applyMatrix3(t),this.setXY(e,zc.x,zc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=to(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=to(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=to(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=to(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=to(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),i=pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ud&&(t.usage=this.usage),t}};var $s=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},$g=0,Zn=new ie,$u=new He,$r=new V,zn=new ui,$o=new ui,Ze=new V,Ee=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fd(t)?da:$s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return $u.lookAt(t),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(zn.min,$o.min),zn.expandByPoint(Ze),Ze.addVectors(zn.max,$o.max),zn.expandByPoint(Ze)):(zn.expandByPoint($o.min),zn.expandByPoint($o.max))}zn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&($r.fromBufferAttribute(t,l),Ze.add($r)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new V,c[M]=new V;let l=new V,h=new V,d=new V,u=new yt,f=new yt,p=new yt,x=new V,g=new V;function m(M,T,S){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,M),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),p.sub(u);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[M].add(x),a[T].add(x),a[S].add(x),c[M].add(g),c[T].add(g),c[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,T=v.length;M<T;++M){let S=v[M],A=S.start,I=S.count;for(let C=A,z=A+I;C<z;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new V,w=new V,E=new V,y=new V;function b(M){E.fromBufferAttribute(i,M),y.copy(E);let T=a[M];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),w.crossVectors(y,T);let A=w.dot(c[M])<0?-1:1;o.setXYZW(M,_.x,_.y,_.z,A)}for(let M=0,T=v.length;M<T;++M){let S=v[M],A=S.start,I=S.count;for(let C=A,z=A+I;C<z;C+=3)b(t.getX(C+0)),b(t.getX(C+1)),b(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,d=new V;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new on(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tp=new ie,Ws=new ha,Bc=new Jn,Ep=new V,Uc=new V,Oc=new V,kc=new V,Ku=new V,Vc=new V,Ap=new V,Gc=new V,Fe=class extends He{constructor(t=new Ee,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Vc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Ku.fromBufferAttribute(d,t),o?Vc.addScaledVector(Ku,h):Vc.addScaledVector(Ku.sub(e),h))}e.add(Vc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(Bc.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Bc,Ep)===null||Ws.origin.distanceToSquared(Ep)>(t.far-t.near)**2))&&(Tp.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Tp),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,E=_;w<E;w+=3){let y=a.getX(w),b=a.getX(w+1),M=a.getX(w+2);i=Hc(this,m,t,n,l,h,d,y,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),w=a.getX(g+2);i=Hc(this,o,t,n,l,h,d,v,_,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,E=_;w<E;w+=3){let y=w,b=w+1,M=w+2;i=Hc(this,m,t,n,l,h,d,y,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,w=g+2;i=Hc(this,o,t,n,l,h,d,v,_,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Kg(s,t,e,n,i,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Zi,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Gc);return l<e.near||l>e.far?null:{distance:l,point:Gc.clone(),object:s}}function Hc(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Uc),s.getVertexPosition(c,Oc),s.getVertexPosition(l,kc);let h=Kg(s,t,e,n,Uc,Oc,kc,Ap);if(h){let d=new V;gs.getBarycoord(Ap,Uc,Oc,kc,d),i&&(h.uv=gs.getInterpolatedAttribute(i,a,c,l,d,new yt)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,c,l,d,new yt)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};gs.getNormal(Uc,Oc,kc,u.normal),h.face=u,h.barycoord=d}return h}var Ci=class s extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function p(x,g,m,v,_,w,E,y,b,M,T){let S=w/b,A=E/M,I=w/2,C=E/2,z=y/2,N=b+1,L=M+1,H=0,F=0,O=new V;for(let X=0;X<L;X++){let j=X*A-C;for(let $=0;$<N;$++){let tt=$*S-I;O[x]=tt*v,O[g]=j*_,O[m]=z,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=y>0?1:-1,h.push(O.x,O.y,O.z),d.push($/b),d.push(1-X/M),H+=1}}for(let X=0;X<M;X++)for(let j=0;j<b;j++){let $=u+j+N*X,tt=u+j+N*(X+1),Z=u+(j+1)+N*(X+1),W=u+(j+1)+N*X;c.push($,tt,W),c.push(tt,Z,W),F+=6}a.addGroup(f,F,T),f+=F,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ln(s){let t={};for(let e=0;e<s.length;e++){let n=cr(s[e]);for(let i in n)t[i]=n[i]}return t}function Jg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var N0={clone:cr,merge:ln},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fa=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new V,Cp=new yt,Rp=new yt,Qe=class extends fa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Rp),e.subVectors(Rp,Cp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,Jr=1,ao=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(Kr,Jr,t,e);i.layers=this.layers,this.add(i);let r=new Qe(Kr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Kr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Kr,Jr,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Kr,Jr,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Kr,Jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pa=class extends Ge{constructor(t=[],e=or,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ci(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Fe(i,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=mn),new ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ue=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ma=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ga=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ip=new V,Pp=new ce,Lp=new ce,nx=new V,Fp=new ie,Wc=new V,Ju=new Jn,Dp=new ie,Qu=new ha,xa=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=od,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wc),this.boundingBox.expandByPoint(Wc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wc),this.boundingSphere.expandByPoint(Wc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(i),t.ray.intersectsSphere(Ju)!==!1&&(Dp.copy(i).invert(),Qu.copy(t.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&Qu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===od?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Pp.fromBufferAttribute(i.attributes.skinIndex,t),Lp.fromBufferAttribute(i.attributes.skinWeight,t),Ip.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);Fp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(nx.copy(Ip).applyMatrix4(Fp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ho=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends Ge{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Rn,h=Rn,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new ie,ix=new ie,ya=class s{constructor(t=[],e=[]){this.uuid=Ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ix;Np.multiplyMatrices(a,e[r]),Np.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ks(e,t,t,_n,ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ho),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Js=class extends on{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new ie,zp=new ie,qc=[],Bp=new ui,sx=new ie,Ko=new Fe,Jo=new Jn,va=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Bp.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Jo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qr),zp.multiplyMatrices(n,Qr),Ko.matrixWorld=zp,Ko.raycast(t,qc);for(let o=0,a=qc.length;o<a;o++){let c=qc[o];c.instanceId=r,c.object=this,e.push(c)}qc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(i*this.count),i,this.count,Bl,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},td=new V,rx=new V,ox=new Jt,Ei=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=td.subVectors(n,e).cross(rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(td),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ox.getNormalMatrix(t),i=this.coplanarPoint(td).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new Jn,ax=new yt(.5,.5),Xc=new V,uo=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],w=r[14],E=r[15];if(i[0].setComponents(l-o,f-h,m-p,E-v).normalize(),i[1].setComponents(l+o,f+h,m+p,E+v).normalize(),i[2].setComponents(l+a,f+d,m+x,E+_).normalize(),i[3].setComponents(l-a,f-d,m-x,E-_).normalize(),n)i[4].setComponents(c,u,g,w).normalize(),i[5].setComponents(l-c,f-u,m-g,E-w).normalize();else if(i[4].setComponents(l-c,f-u,m-g,E-w).normalize(),e===hi)i[5].setComponents(l+c,f+u,m+g,E+w).normalize();else if(e===aa)i[5].setComponents(c,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=ax.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Xc.x=i.normal.x>0?t.max.x:t.min.x,Xc.y=i.normal.y>0?t.max.y:t.min.y,Xc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var di=class extends Ge{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vs=class extends Ge{constructor(t,e,n=fi,i,r,o,a=Rn,c=Rn,l,h=no,d=1){if(h!==no&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_a=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ba=class s extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function v(){let w=new V,E=new V,y=0,b=(e-t)/n;for(let M=0;M<=r;M++){let T=[],S=M/r,A=S*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,z=C*c+a,N=Math.sin(z),L=Math.cos(z);E.x=A*N,E.y=-S*n+g,E.z=A*L,d.push(E.x,E.y,E.z),w.set(N,b,L).normalize(),u.push(w.x,w.y,w.z),f.push(C,1-S),T.push(p++)}x.push(T)}for(let M=0;M<i;M++)for(let T=0;T<r;T++){let S=x[T][M],A=x[T+1][M],I=x[T+1][M+1],C=x[T][M+1];(t>0||T!==0)&&(h.push(S,A,C),y+=3),(e>0||T!==r-1)&&(h.push(A,I,C),y+=3)}l.addGroup(m,y,0),m+=y}function _(w){let E=p,y=new yt,b=new V,M=0,T=w===!0?t:e,S=w===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),p++;let A=p;for(let I=0;I<=i;I++){let z=I/i*c+a,N=Math.cos(z),L=Math.sin(z);b.x=T*L,b.y=g*S,b.z=T*N,d.push(b.x,b.y,b.z),u.push(0,S,0),y.x=N*.5+.5,y.y=L*.5*S+.5,f.push(y.x,y.y),p++}for(let I=0;I<i;I++){let C=E+I,z=A+I;w===!0?h.push(z,z+1,C):h.push(z+1,z,C),M+=3}l.addGroup(m,M,w===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sl=class s extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new V,w=new V,E=new V;for(let y=0;y<e.length;y+=3)f(e[y+0],_),f(e[y+1],w),f(e[y+2],E),c(_,w,E,v)}function c(v,_,w,E){let y=E+1,b=[];for(let M=0;M<=y;M++){b[M]=[];let T=v.clone().lerp(w,M/y),S=_.clone().lerp(w,M/y),A=y-M;for(let I=0;I<=A;I++)I===0&&M===y?b[M][I]=T:b[M][I]=T.clone().lerp(S,I/A)}for(let M=0;M<y;M++)for(let T=0;T<2*(y-M)-1;T++){let S=Math.floor(T/2);T%2===0?(u(b[M][S+1]),u(b[M+1][S]),u(b[M][S])):(u(b[M][S+1]),u(b[M+1][S+1]),u(b[M+1][S]))}}function l(v){let _=new V;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(v),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function h(){let v=new V;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let w=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;o.push(w,1-E)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],w=o[v+2],E=o[v+4],y=Math.max(_,w,E),b=Math.min(_,w,E);y>.9&&b<.1&&(_<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let w=v*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function p(){let v=new V,_=new V,w=new V,E=new V,y=new yt,b=new yt,M=new yt;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),y.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),M.set(o[S+4],o[S+5]),E.copy(v).add(_).add(w).divideScalar(3);let A=g(E);x(y,S+0,v,A),x(b,S+2,_,A),x(M,S+4,w,A)}}function x(v,_,w,E){E<0&&v.x===1&&(o[_]=v.x-1),w.x===0&&w.z===0&&(o[_]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new yt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],o=[],a=new V,c=new ie;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends Un{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends fo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nd(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Yc=new V,ed=new Nd,nd=new Nd,id=new Nd,_s=class extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Yc.subVectors(i[0],i[1]).add(i[0]),l=Yc);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Yc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ed.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,x,g),nd.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,x,g),id.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),nd.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),id.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ed.calc(c),nd.calc(c),id.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Up(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function cx(s,t){let e=1-s;return e*e*t}function lx(s,t){return 2*(1-s)*s*t}function hx(s,t){return s*s*t}function ia(s,t,e,n){return cx(s,t)+lx(s,e)+hx(s,n)}function ux(s,t){let e=1-s;return e*e*e*t}function dx(s,t){let e=1-s;return 3*e*e*s*t}function fx(s,t){return 3*(1-s)*s*s*t}function px(s,t){return s*s*s*t}function sa(s,t,e,n,i){return ux(s,t)+dx(s,e)+fx(s,n)+px(s,i)}var wa=class extends Un{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(t,i.x,r.x,o.x,a.x),sa(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Un{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(t,i.x,r.x,o.x,a.x),sa(t,i.y,r.y,o.y,a.y),sa(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Un{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Un{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Un{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ia(t,i.x,r.x,o.x),ia(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Un{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ia(t,i.x,r.x,o.x),ia(t,i.y,r.y,o.y),ia(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Up(a,c.x,l.x,h.x,d.x),Up(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:_s,CubicBezierCurve:wa,CubicBezierCurve3:ol,EllipseCurve:fo,LineCurve:Ma,LineCurve3:al,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ta,SplineCurve:Ea}),ll=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new cl[i.type]().fromJSON(i))}return this}},Qs=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Sa(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new wa(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new fo(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},po=class extends Qs{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qs().fromJSON(i))}return this}};function mx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=z0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=_x(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Aa(r,o,e,a,c,l,0),o}function z0(s,t,e,n,i){let r;if(i===Px(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Op(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Op(o/n|0,s[o],s[o+1],r);return r&&mo(r,r.next)&&(Ra(r),r=r.next),r}function tr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(mo(e,e.next)||Le(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Aa(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Tx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?xx(s,n,i,r):gx(s)){t.push(c.i,s.i,l.i),Ra(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=yx(tr(s),t),Aa(s,t,e,n,i,r,2)):o===2&&vx(s,t,e,n,i,r):Aa(tr(s),t,e,n,i,r,1);break}}}function gx(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),d=Math.min(a,c,l),u=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ta(i,a,r,c,o,l,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Le(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),m=dd(f,p,t,e,n),v=dd(x,g,t,e,n),_=s.prevZ,w=s.nextZ;for(;_&&_.z>=m&&w&&w.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&ta(a,h,c,d,l,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&ta(a,h,c,d,l,u,w.x,w.y)&&Le(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&ta(a,h,c,d,l,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&ta(a,h,c,d,l,u,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function yx(s,t){let e=s;do{let n=e.prev,i=e.next.next;!mo(n,i)&&U0(n,e,e.next,i)&&Ca(n,i)&&Ca(i,n)&&(t.push(n.i,e.i,i.i),Ra(e),Ra(e.next),e=s=i),e=e.next}while(e!==s);return tr(e)}function vx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cx(o,a)){let c=O0(o,a);o=tr(o,o.next),c=tr(c,c.next),Aa(o,t,e,n,i,r,0),Aa(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function _x(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=z0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Ax(l))}i.sort(bx);for(let r=0;r<i.length;r++)e=wx(i[r],e);return e}function bx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function wx(s,t){let e=Mx(s,t);if(!e)return t;let n=O0(e,s);return tr(n,n.next),tr(e,e.next)}function Mx(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(mo(s,e))return e;do{if(mo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&B0(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ca(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Sx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Sx(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function Tx(s,t,e,n){let i=s;do i.z===0&&(i.z=dd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ex(i)}function Ex(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function dd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ax(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function B0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ta(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&B0(s,t,e,n,i,r,o,a)}function Cx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Rx(s,t)&&(Ca(s,t)&&Ca(t,s)&&Ix(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||mo(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function mo(s,t){return s.x===t.x&&s.y===t.y}function U0(s,t,e,n){let i=Zc(Le(s,t,e)),r=Zc(Le(s,t,n)),o=Zc(Le(e,n,s)),a=Zc(Le(e,n,t));return!!(i!==r&&o!==a||i===0&&jc(s,e,t)||r===0&&jc(s,n,t)||o===0&&jc(e,s,n)||a===0&&jc(e,t,n))}function jc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zc(s){return s>0?1:s<0?-1:0}function Rx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&U0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ca(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function Ix(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function O0(s,t){let e=fd(s.i,s.x,s.y),n=fd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Op(s,t,e,n){let i=fd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ra(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Px(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var pd=class{static triangulate(t,e,n=2){return mx(t,e,n)}},$n=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kp(t),Vp(n,t);let o=t.length;e.forEach(kp);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Vp(n,e[c]);let a=pd.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ia=class s extends Ee{constructor(t=new po([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lx,_,w=!1,E,y,b,M;m&&(_=m.getSpacedPoints(h),w=!0,u=!1,E=m.computeFrenetFrames(h,!1),y=new V,b=new V,M=new V),u||(g=0,f=0,p=0,x=0);let T=a.extractPoints(l),S=T.shape,A=T.holes;if(!$n.isClockWise(S)){S=S.reverse();for(let st=0,et=A.length;st<et;st++){let at=A[st];$n.isClockWise(at)&&(A[st]=at.reverse())}}function C(st){let at=10000000000000001e-36,ct=st[0];for(let gt=1;gt<=st.length;gt++){let dt=gt%st.length,xt=st[dt],Ut=xt.x-ct.x,Pt=xt.y-ct.y,B=Ut*Ut+Pt*Pt,R=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(ct.x),Math.abs(ct.y)),K=at*R*R;if(B<=K){st.splice(dt,1),gt--;continue}ct=xt}}C(S),A.forEach(C);let z=A.length,N=S;for(let st=0;st<z;st++){let et=A[st];S=S.concat(et)}function L(st,et,at){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(et,at)}let H=S.length;function F(st,et,at){let ct,gt,dt,xt=st.x-et.x,Ut=st.y-et.y,Pt=at.x-st.x,B=at.y-st.y,R=xt*xt+Ut*Ut,K=xt*B-Ut*Pt;if(Math.abs(K)>Number.EPSILON){let nt=Math.sqrt(R),ut=Math.sqrt(Pt*Pt+B*B),rt=et.x-Ut/nt,Lt=et.y+xt/nt,vt=at.x-B/ut,Nt=at.y+Pt/ut,Tt=((vt-rt)*B-(Nt-Lt)*Pt)/(xt*B-Ut*Pt);ct=rt+xt*Tt-st.x,gt=Lt+Ut*Tt-st.y;let mt=ct*ct+gt*gt;if(mt<=2)return new yt(ct,gt);dt=Math.sqrt(mt/2)}else{let nt=!1;xt>Number.EPSILON?Pt>Number.EPSILON&&(nt=!0):xt<-Number.EPSILON?Pt<-Number.EPSILON&&(nt=!0):Math.sign(Ut)===Math.sign(B)&&(nt=!0),nt?(ct=-Ut,gt=xt,dt=Math.sqrt(R)):(ct=xt,gt=Ut,dt=Math.sqrt(R/2))}return new yt(ct/dt,gt/dt)}let O=[];for(let st=0,et=N.length,at=et-1,ct=st+1;st<et;st++,at++,ct++)at===et&&(at=0),ct===et&&(ct=0),O[st]=F(N[st],N[at],N[ct]);let X=[],j,$=O.concat();for(let st=0,et=z;st<et;st++){let at=A[st];j=[];for(let ct=0,gt=at.length,dt=gt-1,xt=ct+1;ct<gt;ct++,dt++,xt++)dt===gt&&(dt=0),xt===gt&&(xt=0),j[ct]=F(at[ct],at[dt],at[xt]);X.push(j),$=$.concat(j)}let tt;if(g===0)tt=$n.triangulateShape(N,A);else{let st=[],et=[];for(let at=0;at<g;at++){let ct=at/g,gt=f*Math.cos(ct*Math.PI/2),dt=p*Math.sin(ct*Math.PI/2)+x;for(let xt=0,Ut=N.length;xt<Ut;xt++){let Pt=L(N[xt],O[xt],dt);it(Pt.x,Pt.y,-gt),ct===0&&st.push(Pt)}for(let xt=0,Ut=z;xt<Ut;xt++){let Pt=A[xt];j=X[xt];let B=[];for(let R=0,K=Pt.length;R<K;R++){let nt=L(Pt[R],j[R],dt);it(nt.x,nt.y,-gt),ct===0&&B.push(nt)}ct===0&&et.push(B)}}tt=$n.triangulateShape(st,et)}let Z=tt.length,W=p+x;for(let st=0;st<H;st++){let et=u?L(S[st],$[st],W):S[st];w?(b.copy(E.normals[0]).multiplyScalar(et.x),y.copy(E.binormals[0]).multiplyScalar(et.y),M.copy(_[0]).add(b).add(y),it(M.x,M.y,M.z)):it(et.x,et.y,0)}for(let st=1;st<=h;st++)for(let et=0;et<H;et++){let at=u?L(S[et],$[et],W):S[et];w?(b.copy(E.normals[st]).multiplyScalar(at.x),y.copy(E.binormals[st]).multiplyScalar(at.y),M.copy(_[st]).add(b).add(y),it(M.x,M.y,M.z)):it(at.x,at.y,d/h*st)}for(let st=g-1;st>=0;st--){let et=st/g,at=f*Math.cos(et*Math.PI/2),ct=p*Math.sin(et*Math.PI/2)+x;for(let gt=0,dt=N.length;gt<dt;gt++){let xt=L(N[gt],O[gt],ct);it(xt.x,xt.y,d+at)}for(let gt=0,dt=A.length;gt<dt;gt++){let xt=A[gt];j=X[gt];for(let Ut=0,Pt=xt.length;Ut<Pt;Ut++){let B=L(xt[Ut],j[Ut],ct);w?it(B.x,B.y+_[h-1].y,_[h-1].x+at):it(B.x,B.y,d+at)}}}k(),G();function k(){let st=i.length/3;if(u){let et=0,at=H*et;for(let ct=0;ct<Z;ct++){let gt=tt[ct];ht(gt[2]+at,gt[1]+at,gt[0]+at)}et=h+g*2,at=H*et;for(let ct=0;ct<Z;ct++){let gt=tt[ct];ht(gt[0]+at,gt[1]+at,gt[2]+at)}}else{for(let et=0;et<Z;et++){let at=tt[et];ht(at[2],at[1],at[0])}for(let et=0;et<Z;et++){let at=tt[et];ht(at[0]+H*h,at[1]+H*h,at[2]+H*h)}}n.addGroup(st,i.length/3-st,0)}function G(){let st=i.length/3,et=0;q(N,et),et+=N.length;for(let at=0,ct=A.length;at<ct;at++){let gt=A[at];q(gt,et),et+=gt.length}n.addGroup(st,i.length/3-st,1)}function q(st,et){let at=st.length;for(;--at>=0;){let ct=at,gt=at-1;gt<0&&(gt=st.length-1);for(let dt=0,xt=h+g*2;dt<xt;dt++){let Ut=H*dt,Pt=H*(dt+1),B=et+ct+Ut,R=et+gt+Ut,K=et+gt+Pt,nt=et+ct+Pt;pt(B,R,K,nt)}}}function it(st,et,at){c.push(st),c.push(et),c.push(at)}function ht(st,et,at){Ft(st),Ft(et),Ft(at);let ct=i.length/3,gt=v.generateTopUV(n,i,ct-3,ct-2,ct-1);U(gt[0]),U(gt[1]),U(gt[2])}function pt(st,et,at,ct){Ft(st),Ft(et),Ft(ct),Ft(et),Ft(at),Ft(ct);let gt=i.length/3,dt=v.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);U(dt[0]),U(dt[1]),U(dt[3]),U(dt[1]),U(dt[2]),U(dt[3])}function Ft(st){i.push(c[st*3+0]),i.push(c[st*3+1]),i.push(c[st*3+2])}function U(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cl[i.type]().fromJSON(i)),new s(n,t.options)}},Lx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new yt(r,o),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-d),new yt(u,1-p),new yt(x,1-m)]:[new yt(a,1-c),new yt(h,1-d),new yt(f,1-p),new yt(g,1-m)]}};function Fx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pa=class s extends Ee{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new V,u=new yt,f=new V,p=new V,x=new V,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let _=n+v*h*i,w=Math.sin(_),E=Math.cos(_);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*w,d.y=t[y].y,d.z=t[y].x*E,o.push(d.x,d.y,d.z),u.x=v/e,u.y=y/(t.length-1),a.push(u.x,u.y);let b=c[3*y+0]*w,M=c[3*y+1],T=c[3*y+0]*E;l.push(b,M,T)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let w=_+v*t.length,E=w,y=w+t.length,b=w+t.length+1,M=w+1;r.push(E,y,M),r.push(b,M,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},er=class s extends sl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},On=class s extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let _=0;_<l;_++){let w=_*d-r;p.push(w,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,w=v+l*(m+1),E=v+1+l*(m+1),y=v+1+l*m;f.push(_,w,y),f.push(w,E,y)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class s extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new V,u=new V,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,w=0;m===0&&o===0?w=.5/e:m===n&&c===Math.PI&&(w=-.5/e);for(let E=0;E<=e;E++){let y=E/e;d.x=-t*Math.cos(i+y*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(i+y*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(y+w,1-_),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],w=h[m][v],E=h[m+1][v],y=h[m+1][v+1];(m!==0||o>0)&&f.push(_,w,y),(m!==n-1||c<Math.PI)&&f.push(w,E,y)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class s extends Ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new V,d=new V,u=new V;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fa=class s extends Ee{constructor(t=new Ta(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new yt,h=new V,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let w=o.normals[_],E=o.binormals[_];for(let y=0;y<=i;y++){let b=y/i*Math.PI*2,M=Math.sin(b),T=-Math.cos(b);c.x=T*w.x+M*E.x,c.y=T*w.y+M*E.y,c.z=T*w.z+M*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let w=1;w<=i;w++){let E=(i+1)*(_-1)+(w-1),y=(i+1)*_+(w-1),b=(i+1)*_+w,M=(i+1)*(_-1)+w;p.push(E,y,M),p.push(y,b,M)}}function v(){for(let _=0;_<=e;_++)for(let w=0;w<=i;w++)l.x=_/e,l.y=w/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xn=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Da=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $c(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Dx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ir=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends ir{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cd:r=t,a=2*e-n;break;case ld:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cd:o=t,c=2*n-e;break;case ld:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,w=f*g-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+v*o[l+E]+_*o[c+E]+w*o[d+E];return r}},fl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},pl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$c(e,this.TimeBufferType),this.values=$c(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$c(t.times,Array),values:$c(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Dx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=el;var bs=class extends kn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ra;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};ml.prototype.ValueTypeName="color";var gl=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="number";var xl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends kn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ra;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends kn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},k0=new vl,_l=class{constructor(t){this.manager=t!==void 0?t:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},za=class extends go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sd=new ie,Gp=new V,Hp=new V,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gp),Hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hp),e.updateMatrixWorld(),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wp=new ie,Qo=new V,rd=new V,md=class extends bl{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qo),rd.copy(n.position),rd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rd),n.updateMatrixWorld(),i.makeTranslation(-Qo.x,-Qo.y,-Qo.z),Wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wp,n.coordinateSystem,n.reversedDepth)}},sr=class extends go{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rr=class extends fa{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gd=class extends bl{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new gd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zd="\\[\\]\\.:\\/",Nx=new RegExp("["+zd+"]","g"),Bd="[^"+zd+"]",zx="[^"+zd.replace("\\.","")+"]",Bx=/((?:WC+[\/:])*)/.source.replace("WC",Bd),Ux=/(WCOD+)?/.source.replace("WCOD",zx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),Vx=new RegExp("^"+Bx+Ux+Ox+kx+"$"),Gx=["material","materials","bones","map"],xd=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let e=Vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=xd;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CS=new Float32Array(1);function Ud(s,t,e,n){let i=Hx(n);switch(e){case Ad:return s*t;case Bl:return s*t/i.components*i.byteLength;case Ul:return s*t/i.components*i.byteLength;case Rd:return s*t*2/i.components*i.byteLength;case Ol:return s*t*2/i.components*i.byteLength;case Cd:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case kl:return s*t*4/i.components*i.byteLength;case Ga:case Ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case Hl:return Math.max(s,8)*Math.max(t,8)/2;case ql:case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ch:case lh:case hh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case uh:case dh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fh:case ph:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hx(s){switch(s){case vn:case Md:return{byteLength:1,components:1};case yo:case Sd:case Ii:return{byteLength:2,components:1};case Nl:case zl:return{byteLength:2,components:4};case fi:case Dl:case ti:return{byteLength:4,components:1};case Td:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qx(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ry=`#ifdef USE_IRIDESCENCE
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
#endif`,oy=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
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
#endif`,my=`#define PI 3.141592653589793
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
} // validated`,gy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xy=`vec3 transformedNormal = objectNormal;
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
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,by=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",My=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ly=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fy=`#ifdef USE_GRADIENTMAP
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
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,Wy=`struct PhysicalMaterial {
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
}`,qy=`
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ev=`#if defined( USE_POINTS_UV )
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
#endif`,nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,Jv=`#if DEPTH_PACKING == 3200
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
}`,Qv=`#define DISTANCE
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
}`,t2=`#define DISTANCE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,s2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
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
}`,l2=`#define MATCAP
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
}`,h2=`#define MATCAP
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
}`,u2=`#define NORMAL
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
}`,d2=`#define NORMAL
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
}`,f2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
}`,x2=`#define TOON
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
}`,y2=`#define TOON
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
}`,v2=`uniform float size;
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
}`,_2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,M2=`uniform float rotation;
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
}`,S2=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Xx,alphahash_pars_fragment:Yx,alphamap_fragment:jx,alphamap_pars_fragment:Zx,alphatest_fragment:$x,alphatest_pars_fragment:Kx,aomap_fragment:Jx,aomap_pars_fragment:Qx,batching_pars_vertex:ty,batching_vertex:ey,begin_vertex:ny,beginnormal_vertex:iy,bsdfs:sy,iridescence_fragment:ry,bumpmap_pars_fragment:oy,clipping_planes_fragment:ay,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:hy,color_fragment:uy,color_pars_fragment:dy,color_pars_vertex:fy,color_vertex:py,common:my,cube_uv_reflection_fragment:gy,defaultnormal_vertex:xy,displacementmap_pars_vertex:yy,displacementmap_vertex:vy,emissivemap_fragment:_y,emissivemap_pars_fragment:by,colorspace_fragment:wy,colorspace_pars_fragment:My,envmap_fragment:Sy,envmap_common_pars_fragment:Ty,envmap_pars_fragment:Ey,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:Uy,envmap_vertex:Cy,fog_vertex:Ry,fog_pars_vertex:Iy,fog_fragment:Py,fog_pars_fragment:Ly,gradientmap_pars_fragment:Fy,lightmap_pars_fragment:Dy,lights_lambert_fragment:Ny,lights_lambert_pars_fragment:zy,lights_pars_begin:By,lights_toon_fragment:Oy,lights_toon_pars_fragment:ky,lights_phong_fragment:Vy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Hy,lights_physical_pars_fragment:Wy,lights_fragment_begin:qy,lights_fragment_maps:Xy,lights_fragment_end:Yy,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Ky,map_fragment:Jy,map_pars_fragment:Qy,map_particle_fragment:tv,map_particle_pars_fragment:ev,metalnessmap_fragment:nv,metalnessmap_pars_fragment:iv,morphinstance_vertex:sv,morphcolor_vertex:rv,morphnormal_vertex:ov,morphtarget_pars_vertex:av,morphtarget_vertex:cv,normal_fragment_begin:lv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:dv,normal_vertex:fv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:xv,iridescence_pars_fragment:yv,opaque_fragment:vv,packing:_v,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Mv,dithering_pars_fragment:Sv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Cv,shadowmap_vertex:Rv,shadowmask_pars_fragment:Iv,skinbase_vertex:Pv,skinning_pars_vertex:Lv,skinning_vertex:Fv,skinnormal_vertex:Dv,specularmap_fragment:Nv,specularmap_pars_fragment:zv,tonemapping_fragment:Bv,tonemapping_pars_fragment:Uv,transmission_fragment:Ov,transmission_pars_fragment:kv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Hv,worldpos_vertex:Wv,background_vert:qv,background_frag:Xv,backgroundCube_vert:Yv,backgroundCube_frag:jv,cube_vert:Zv,cube_frag:$v,depth_vert:Kv,depth_frag:Jv,distanceRGBA_vert:Qv,distanceRGBA_frag:t2,equirect_vert:e2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:s2,meshbasic_vert:r2,meshbasic_frag:o2,meshlambert_vert:a2,meshlambert_frag:c2,meshmatcap_vert:l2,meshmatcap_frag:h2,meshnormal_vert:u2,meshnormal_frag:d2,meshphong_vert:f2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:x2,meshtoon_frag:y2,points_vert:v2,points_frag:_2,shadow_vert:b2,shadow_frag:w2,sprite_vert:M2,sprite_frag:S2},Et={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Pi={basic:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ln([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ln([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ln([Et.points,Et.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ln([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ln([Et.common,Et.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ln([Et.sprite,Et.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ln([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ln([Et.lights,Et.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Pi.physical={uniforms:ln([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var gh={r:0,b:0,g:0},lr=new $e,T2=new ie;function E2(s,t,e,n,i,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function p(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function x(_){let w=!1,E=p(_);E===null?m(a,c):E&&E.isColor&&(m(E,1),w=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,w){let E=p(w);E&&(E.isCubeTexture||E.mapping===ka)?(h===void 0&&(h=new Fe(new Ci(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:cr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),lr.copy(w.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(lr)),h.material.toneMapped=oe.getTransfer(E.colorSpace)!==pe,(d!==E||u!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Fe(new On(2,2),new gn({name:"BackgroundMaterial",uniforms:cr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(gh,Dd(s)),n.buffers.color.setClear(gh.r,gh.g,gh.b,w,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g,dispose:v}}function A2(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(S,A,I,C,z){let N=!1,L=d(C,I,A);r!==L&&(r=L,l(r.object)),N=f(S,C,I,z),N&&p(S,C,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(S,A,I,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,A,I){let C=I.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let N=z[A.id];N===void 0&&(N={},z[A.id]=N);let L=N[C];return L===void 0&&(L=u(c()),N[C]=L),L}function u(S){let A=[],I=[],C=[];for(let z=0;z<e;z++)A[z]=0,I[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:C,object:S,attributes:{},index:null}}function f(S,A,I,C){let z=r.attributes,N=A.attributes,L=0,H=I.getAttributes();for(let F in H)if(H[F].location>=0){let X=z[F],j=N[F];if(j===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function p(S,A,I,C){let z={},N=A.attributes,L=0,H=I.getAttributes();for(let F in H)if(H[F].location>=0){let X=N[F];X===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));let j={};j.attribute=X,X&&X.data&&(j.data=X.data),z[F]=j,L++}r.attributes=z,r.attributesNum=L,r.index=C}function x(){let S=r.newAttributes;for(let A=0,I=S.length;A<I;A++)S[A]=0}function g(S){m(S,0)}function m(S,A){let I=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,C[S]===0&&(s.enableVertexAttribArray(S),C[S]=1),z[S]!==A&&(s.vertexAttribDivisor(S,A),z[S]=A)}function v(){let S=r.newAttributes,A=r.enabledAttributes;for(let I=0,C=A.length;I<C;I++)A[I]!==S[I]&&(s.disableVertexAttribArray(I),A[I]=0)}function _(S,A,I,C,z,N,L){L===!0?s.vertexAttribIPointer(S,A,I,z,N):s.vertexAttribPointer(S,A,I,C,z,N)}function w(S,A,I,C){x();let z=C.attributes,N=I.getAttributes(),L=A.defaultAttributeValues;for(let H in N){let F=N[H];if(F.location>=0){let O=z[H];if(O===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let X=O.normalized,j=O.itemSize,$=t.get(O);if($===void 0)continue;let tt=$.buffer,Z=$.type,W=$.bytesPerElement,k=Z===s.INT||Z===s.UNSIGNED_INT||O.gpuType===Dl;if(O.isInterleavedBufferAttribute){let G=O.data,q=G.stride,it=O.offset;if(G.isInstancedInterleavedBuffer){for(let ht=0;ht<F.locationSize;ht++)m(F.location+ht,G.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<F.locationSize;ht++)g(F.location+ht);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let ht=0;ht<F.locationSize;ht++)_(F.location+ht,j/F.locationSize,Z,X,q*W,(it+j/F.locationSize*ht)*W,k)}else{if(O.isInstancedBufferAttribute){for(let G=0;G<F.locationSize;G++)m(F.location+G,O.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let G=0;G<F.locationSize;G++)g(F.location+G);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let G=0;G<F.locationSize;G++)_(F.location+G,j/F.locationSize,Z,X,j*W,j/F.locationSize*G*W,k)}}else if(L!==void 0){let X=L[H];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(F.location,X);break;case 3:s.vertexAttrib3fv(F.location,X);break;case 4:s.vertexAttrib4fv(F.location,X);break;default:s.vertexAttrib1fv(F.location,X)}}}}v()}function E(){M();for(let S in n){let A=n[S];for(let I in A){let C=A[I];for(let z in C)h(C[z].object),delete C[z];delete A[I]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let I in A){let C=A[I];for(let z in C)h(C[z].object),delete C[z];delete A[I]}delete n[S.id]}function b(S){for(let A in n){let I=n[A];if(I[S.id]===void 0)continue;let C=I[S.id];for(let z in C)h(C[z].object),delete C[z];delete I[S.id]}}function M(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function C2(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function R2(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==_n&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let M=b===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==vn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ti&&!M)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:E,maxSamples:y}}function I2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ei,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,_=v*4,w=m.clippingState||null;c.value=w,w=h(p,u,_,f);for(let E=0;E!==_;++E)w[E]=e[E];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,w=f;_!==x;++_,w+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function P2(s){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=or:a===Ll&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Ll)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new co(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wo=4,V0=[.125,.215,.35,.446,.526,.582],dr=20,Od=new rr,G0=new Yt,kd=null,Vd=0,Gd=0,Hd=!1,ur=(1+Math.sqrt(5))/2,bo=1/ur,H0=[new V(-ur,bo,0),new V(ur,bo,0),new V(-bo,0,ur),new V(bo,0,ur),new V(0,ur,-bo),new V(0,ur,bo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],L2=new V,So=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=L2}=r;kd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kd,Vd,Gd),this._renderer.xr.enabled=Hd,t.scissorTest=!1,xh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Ii,format:_n,colorSpace:Zs,depthBuffer:!1},i=W0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F2(r)),this._blurMaterial=D2(r,t,e)}return i}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Od)}_sceneToCubeUV(t,e,n,i,r){let c=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(G0),d.toneMapping=Qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new Bn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Fe(new Ci,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(G0),m=!0);for(let _=0;_<6;_++){let w=_%3;w===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):w===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;xh(i,w*E,_>2?E:0,E,E),d.setRenderTarget(i),m&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===or||t.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Od)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=H0[(i-r-1)%H0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Fe(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],v=0;for(let b=0;b<dr;++b){let M=b/x,T=Math.exp(-M*M/2);m.push(T),b===0?v+=T:b<g&&(v+=2*T)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let w=this._sizeLods[i],E=3*w*(i>_-wo?i-_+wo:0),y=4*(this._cubeSize-w);xh(e,E,y,3*w,2*w),c.setRenderTarget(e),c.render(d,Od)}};function F2(s){let t=[],e=[],n=[],i=s,r=s-wo+1+V0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-wo?c=V0[o-s+wo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*f),_=new Float32Array(g*p*f),w=new Float32Array(m*p*f);for(let y=0;y<f;y++){let b=y%3*2/3-1,M=y>2?0:-1,T=[b,M,0,b+2/3,M,0,b+2/3,M+1,0,b,M,0,b+2/3,M+1,0,b,M+1,0];v.set(T,x*p*y),_.set(u,g*p*y);let S=[y,y,y,y,y,y];w.set(S,m*p*y)}let E=new Ee;E.setAttribute("position",new on(v,x)),E.setAttribute("uv",new on(_,g)),E.setAttribute("faceIndex",new on(w,m)),t.push(E),i>wo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function W0(s,t,e){let n=new Kn(s,t,e);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xh(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function D2(s,t,e){let n=new Float32Array(dr),i=new V(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function q0(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function X0(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function N2(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pl||c===Ll,h=c===or||c===ar;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new So(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new So(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function z2(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function B2(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,w=v.length;_<w;_+=3){let E=v[_+0],y=v[_+1],b=v[_+2];u.push(E,y,y,b,b,E)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,w=v.length/3-1;_<w;_+=3){let E=_+0,y=_+1,b=_+2;u.push(E,y,y,b,b,E)}}else return;let g=new(Fd(u)?da:$s)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function U2(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function O2(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function k2(s,t,e){let n=new WeakMap,i=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let T=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let w=a.attributes.position.count*_,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*E*4*d),b=new la(y,w,E,d);b.type=ti,b.needsUpdate=!0;let M=_*4;for(let S=0;S<d;S++){let A=g[S],I=m[S],C=v[S],z=w*E*4*S;for(let N=0;N<A.count;N++){let L=N*M;f===!0&&(i.fromBufferAttribute(A,N),y[z+L+0]=i.x,y[z+L+1]=i.y,y[z+L+2]=i.z,y[z+L+3]=0),p===!0&&(i.fromBufferAttribute(I,N),y[z+L+4]=i.x,y[z+L+5]=i.y,y[z+L+6]=i.z,y[z+L+7]=0),x===!0&&(i.fromBufferAttribute(C,N),y[z+L+8]=i.x,y[z+L+9]=i.y,y[z+L+10]=i.z,y[z+L+11]=C.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new yt(w,E)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function V2(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var um=new Ge,Y0=new vs(1,1),dm=new la,fm=new oo,pm=new pa,j0=[],Z0=[],$0=new Float32Array(16),K0=new Float32Array(9),J0=new Float32Array(4);function To(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=j0[i];if(r===void 0&&(r=new Float32Array(i),j0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _h(s,t){let e=Z0[t];e===void 0&&(e=new Int32Array(t),Z0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function G2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function H2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function W2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function q2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function X2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;J0.set(n),s.uniformMatrix2fv(this.addr,!1,J0),qe(e,n)}}function Y2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;K0.set(n),s.uniformMatrix3fv(this.addr,!1,K0),qe(e,n)}}function j2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;$0.set(n),s.uniformMatrix4fv(this.addr,!1,$0),qe(e,n)}}function Z2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function K2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function J2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Q2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function t_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function i_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Y0.compareFunction=Id,r=Y0):r=um,e.setTexture2D(t||r,i)}function s_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fm,i)}function r_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pm,i)}function o_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dm,i)}function a_(s){switch(s){case 5126:return G2;case 35664:return H2;case 35665:return W2;case 35666:return q2;case 35674:return X2;case 35675:return Y2;case 35676:return j2;case 5124:case 35670:return Z2;case 35667:case 35671:return $2;case 35668:case 35672:return K2;case 35669:case 35673:return J2;case 5125:return Q2;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(s,t){s.uniform1fv(this.addr,t)}function l_(s,t){let e=To(t,this.size,2);s.uniform2fv(this.addr,e)}function h_(s,t){let e=To(t,this.size,3);s.uniform3fv(this.addr,e)}function u_(s,t){let e=To(t,this.size,4);s.uniform4fv(this.addr,e)}function d_(s,t){let e=To(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function f_(s,t){let e=To(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function p_(s,t){let e=To(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function m_(s,t){s.uniform1iv(this.addr,t)}function g_(s,t){s.uniform2iv(this.addr,t)}function x_(s,t){s.uniform3iv(this.addr,t)}function y_(s,t){s.uniform4iv(this.addr,t)}function v_(s,t){s.uniform1uiv(this.addr,t)}function __(s,t){s.uniform2uiv(this.addr,t)}function b_(s,t){s.uniform3uiv(this.addr,t)}function w_(s,t){s.uniform4uiv(this.addr,t)}function M_(s,t,e){let n=this.cache,i=t.length,r=_h(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||um,r[o])}function S_(s,t,e){let n=this.cache,i=t.length,r=_h(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||fm,r[o])}function T_(s,t,e){let n=this.cache,i=t.length,r=_h(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pm,r[o])}function E_(s,t,e){let n=this.cache,i=t.length,r=_h(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||dm,r[o])}function A_(s){switch(s){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return __;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}var qd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}},Xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},Yd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function Q0(s,t){s.seq.push(t),s.map[t.id]=t}function C_(s,t,e){let n=s.name,i=n.length;for(Wd.lastIndex=0;;){let r=Wd.exec(n),o=Wd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Q0(e,l===void 0?new qd(a,s,t):new Xd(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Yd(a),Q0(e,d)),e=d}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);C_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function tm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var R_=37297,I_=0;function P_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var em=new Jt;function L_(s){oe._getMatrix(em,oe.workingColorSpace,s);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P_(s.getShaderSource(t),a)}else return r}function F_(s,t){let e=L_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(s,t){let e;switch(t){case f0:e="Linear";break;case p0:e="Reinhard";break;case m0:e="Cineon";break;case g0:e="ACESFilmic";break;case y0:e="AgX";break;case v0:e="Neutral";break;case x0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yh=new V;function N_(){oe.getLuminanceCoefficients(yh);let s=yh.x.toFixed(4),t=yh.y.toFixed(4),e=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function B_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ja(s){return s!==""}function im(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(s){return s.replace(O_,V_)}var k_=new Map;function V_(s,t){let e=Qt[t];if(e===void 0){let n=k_.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jd(e)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(s){return s.replace(G_,H_)}function H_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function om(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ba?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ua?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function q_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function Y_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Il:t="ENVMAP_BLENDING_MULTIPLY";break;case u0:t="ENVMAP_BLENDING_MIX";break;case d0:t="ENVMAP_BLENDING_ADD";break}return t}function j_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=W_(e),l=q_(e),h=X_(e),d=Y_(e),u=j_(e),f=z_(e),p=B_(r),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(g=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=jd(o),o=im(o,e),o=sm(o,e),a=jd(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,w=v+m+a,E=tm(i,i.VERTEX_SHADER,_),y=tm(i,i.FRAGMENT_SHADER,w);i.attachShader(x,E),i.attachShader(x,y),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(E)||"",z=i.getShaderInfoLog(y)||"",N=I.trim(),L=C.trim(),H=z.trim(),F=!0,O=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,y);else{let X=nm(i,E,"vertex"),j=nm(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+X+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||H==="")&&(O=!1);O&&(A.diagnostics={runnable:F,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:H,prefix:m}})}i.deleteShader(E),i.deleteShader(y),M=new Mo(i,x),T=U_(i,x)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,R_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=y,this}var $_=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $d(t),e.set(t,n)),n}},$d=class{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}};function K_(s,t,e,n,i,r,o){let a=new ua,c=new Zd,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,S,A,I,C){let z=I.fog,N=C.geometry,L=T.isMeshStandardMaterial?I.environment:null,H=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),F=H&&H.mapping===ka?H.image.height:null,O=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=X!==void 0?X.length:0,$=0;N.morphAttributes.position!==void 0&&($=1),N.morphAttributes.normal!==void 0&&($=2),N.morphAttributes.color!==void 0&&($=3);let tt,Z,W,k;if(O){let ue=Pi[O];tt=ue.vertexShader,Z=ue.fragmentShader}else tt=T.vertexShader,Z=T.fragmentShader,c.update(T),W=c.getVertexShaderID(T),k=c.getFragmentShaderID(T);let G=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,ht=C.isBatchedMesh===!0,pt=!!T.map,Ft=!!T.matcap,U=!!H,st=!!T.aoMap,et=!!T.lightMap,at=!!T.bumpMap,ct=!!T.normalMap,gt=!!T.displacementMap,dt=!!T.emissiveMap,xt=!!T.metalnessMap,Ut=!!T.roughnessMap,Pt=T.anisotropy>0,B=T.clearcoat>0,R=T.dispersion>0,K=T.iridescence>0,nt=T.sheen>0,ut=T.transmission>0,rt=Pt&&!!T.anisotropyMap,Lt=B&&!!T.clearcoatMap,vt=B&&!!T.clearcoatNormalMap,Nt=B&&!!T.clearcoatRoughnessMap,Tt=K&&!!T.iridescenceMap,mt=K&&!!T.iridescenceThicknessMap,At=nt&&!!T.sheenColorMap,Ht=nt&&!!T.sheenRoughnessMap,Vt=!!T.specularMap,Rt=!!T.specularColorMap,te=!!T.specularIntensityMap,Y=ut&&!!T.transmissionMap,Mt=ut&&!!T.thicknessMap,St=!!T.gradientMap,zt=!!T.alphaMap,bt=T.alphaTest>0,ft=!!T.alphaHash,kt=!!T.extensions,Kt=Qi;T.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Kt=s.toneMapping);let be={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:tt,fragmentShader:Z,defines:T.defines,customVertexShaderID:W,customFragmentShaderID:k,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ht,batchingColor:ht&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Zs,alphaToCoverage:!!T.alphaToCoverage,map:pt,matcap:Ft,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:F,aoMap:st,lightMap:et,bumpMap:at,normalMap:ct,displacementMap:u&&gt,emissiveMap:dt,normalMapObjectSpace:ct&&T.normalMapType===S0,normalMapTangentSpace:ct&&T.normalMapType===mh,metalnessMap:xt,roughnessMap:Ut,anisotropy:Pt,anisotropyMap:rt,clearcoat:B,clearcoatMap:Lt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Nt,dispersion:R,iridescence:K,iridescenceMap:Tt,iridescenceThicknessMap:mt,sheen:nt,sheenColorMap:At,sheenRoughnessMap:Ht,specularMap:Vt,specularColorMap:Rt,specularIntensityMap:te,transmission:ut,transmissionMap:Y,thicknessMap:Mt,gradientMap:St,opaque:T.transparent===!1&&T.blending===Ys&&T.alphaToCoverage===!1,alphaMap:zt,alphaTest:bt,alphaHash:ft,combine:T.combine,mapUv:pt&&x(T.map.channel),aoMapUv:st&&x(T.aoMap.channel),lightMapUv:et&&x(T.lightMap.channel),bumpMapUv:at&&x(T.bumpMap.channel),normalMapUv:ct&&x(T.normalMap.channel),displacementMapUv:gt&&x(T.displacementMap.channel),emissiveMapUv:dt&&x(T.emissiveMap.channel),metalnessMapUv:xt&&x(T.metalnessMap.channel),roughnessMapUv:Ut&&x(T.roughnessMap.channel),anisotropyMapUv:rt&&x(T.anisotropyMap.channel),clearcoatMapUv:Lt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(T.sheenRoughnessMap.channel),specularMapUv:Vt&&x(T.specularMap.channel),specularColorMapUv:Rt&&x(T.specularColorMap.channel),specularIntensityMapUv:te&&x(T.specularIntensityMap.channel),transmissionMapUv:Y&&x(T.transmissionMap.channel),thicknessMapUv:Mt&&x(T.thicknessMap.channel),alphaMapUv:zt&&x(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ct||Pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(pt||zt),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Kt,decodeVideoTexture:pt&&T.map.isVideoTexture===!0&&oe.getTransfer(T.map.colorSpace)===pe,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&oe.getTransfer(T.emissiveMap.colorSpace)===pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:kt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&T.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let A in T.defines)S.push(A),S.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(v(S,T),_(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function w(T){let S=p[T.type],A;if(S){let I=Pi[S];A=N0.clone(I.uniforms)}else A=T.uniforms;return A}function E(T,S){let A;for(let I=0,C=h.length;I<C;I++){let z=h[I];if(z.cacheKey===S){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Z_(s,S,T,r),h.push(A)),A}function y(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function b(T){c.remove(T)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:E,releaseProgram:y,releaseShaderCache:b,programs:h,dispose:M}}function J_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Q_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function am(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,p,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||Q_),n.length>1&&n.sort(u||am),i.length>1&&i.sort(u||am)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function tb(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new cm,s.set(n,[o])):i>=r.length?(o=new cm,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function eb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Yt};break;case"SpotLight":e={position:new V,direction:new V,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function nb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ib=0;function sb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rb(s){let t=new eb,e=nb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,r=new ie,o=new ie;function a(l){let h=0,d=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,_=0,w=0,E=0,y=0,b=0;l.sort(sb);for(let T=0,S=l.length;T<S;T++){let A=l[T],I=A.color,C=A.intensity,z=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*C,d+=I.g*C,u+=I.b*C;else if(A.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(A.sh.coefficients[L],C);b++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,F=e.get(A);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=L,f++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(I).multiplyScalar(C),L.distance=z,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,n.spot[x]=L;let H=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,H.updateMatrices(A),A.castShadow&&y++),n.spotLightMatrix[x]=H.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=N,w++}x++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(I).multiplyScalar(C),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=L,g++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let H=A.shadow,F=e.get(A);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=A.shadow.matrix,_++}n.point[p]=L,p++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(C),L.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[m]=L,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==f||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==_||M.numSpotShadows!==w||M.numSpotMaps!==E||M.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,M.directionalLength=f,M.pointLength=p,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=_,M.numSpotShadows=w,M.numSpotMaps=E,M.numLightProbes=b,n.version=ib++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let w=n.rectArea[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function lm(s){let t=new rb(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ob(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new lm(s),t.set(i,[a])):r>=o.length?(a=new lm(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`;function lb(s,t,e){let n=new uo,i=new yt,r=new yt,o=new ce,a=new hl({depthPacking:M0}),c=new ul,l={},h=e.maxTextureSize,d={[Zi]:yn,[yn]:Zi,[cn]:cn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ab,fragmentShader:cb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(y,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let T=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Ji),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==Ri&&this.type===Ri,z=m===Ri&&this.type!==Ri;for(let N=0,L=y.length;N<L;N++){let H=y[N],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let O=F.getFrameExtents();if(i.multiply(O),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||C===!0||z===!0){let j=this.type!==Ri?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new Kn(i.x,i.y,j),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let X=F.getViewportCount();for(let j=0;j<X;j++){let $=F.getViewport(j);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(o),F.updateMatrices(H,j),n=F.getFrustum(),w(b,M,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===Ri&&v(F,M),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,S,A)};function v(y,b){let M=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Kn(i.x,i.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(b,null,M,u,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(b,null,M,f,x,null)}function _(y,b,M,T){let S=null,A=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)S=A;else if(S=M.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=S.uuid,C=b.uuid,z=l[I];z===void 0&&(z={},l[I]=z);let N=z[C];N===void 0&&(N=S.clone(),z[C]=N,b.addEventListener("dispose",E)),S=N}if(S.visible=b.visible,S.wireframe=b.wireframe,T===Ri?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:d[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=M}return S}function w(y,b,M,T,S){if(y.visible===!1)return;if(y.layers.test(b.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Ri)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let C=t.update(y),z=y.material;if(Array.isArray(z)){let N=C.groups;for(let L=0,H=N.length;L<H;L++){let F=N[L],O=z[F.materialIndex];if(O&&O.visible){let X=_(y,O,T,S);y.onBeforeShadow(s,y,b,M,C,X,F),s.renderBufferDirect(M,null,C,X,y,F),y.onAfterShadow(s,y,b,M,C,X,F)}}}else if(z.visible){let N=_(y,z,T,S);y.onBeforeShadow(s,y,b,M,C,N,null),s.renderBufferDirect(M,null,C,N,y,null),y.onAfterShadow(s,y,b,M,C,N,null)}}let I=y.children;for(let C=0,z=I.length;C<z;C++)w(I[C],b,M,T,S)}function E(y){y.target.removeEventListener("dispose",E);for(let M in l){let T=l[M],S=y.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var hb={[Ml]:Sl,[Tl]:Cl,[El]:Rl,[js]:Al,[Sl]:Ml,[Cl]:Tl,[Rl]:El,[Al]:js};function ub(s,t){function e(){let Y=!1,Mt=new ce,St=null,zt=new ce(0,0,0,0);return{setMask:function(bt){St!==bt&&!Y&&(s.colorMask(bt,bt,bt,bt),St=bt)},setLocked:function(bt){Y=bt},setClear:function(bt,ft,kt,Kt,be){be===!0&&(bt*=Kt,ft*=Kt,kt*=Kt),Mt.set(bt,ft,kt,Kt),zt.equals(Mt)===!1&&(s.clearColor(bt,ft,kt,Kt),zt.copy(Mt))},reset:function(){Y=!1,St=null,zt.set(-1,0,0,0)}}}function n(){let Y=!1,Mt=!1,St=null,zt=null,bt=null;return{setReversed:function(ft){if(Mt!==ft){let kt=t.get("EXT_clip_control");ft?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ft;let Kt=bt;bt=null,this.setClear(Kt)}},getReversed:function(){return Mt},setTest:function(ft){ft?G(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(ft){St!==ft&&!Y&&(s.depthMask(ft),St=ft)},setFunc:function(ft){if(Mt&&(ft=hb[ft]),zt!==ft){switch(ft){case Ml:s.depthFunc(s.NEVER);break;case Sl:s.depthFunc(s.ALWAYS);break;case Tl:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case El:s.depthFunc(s.EQUAL);break;case Al:s.depthFunc(s.GEQUAL);break;case Cl:s.depthFunc(s.GREATER);break;case Rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}zt=ft}},setLocked:function(ft){Y=ft},setClear:function(ft){bt!==ft&&(Mt&&(ft=1-ft),s.clearDepth(ft),bt=ft)},reset:function(){Y=!1,St=null,zt=null,bt=null,Mt=!1}}}function i(){let Y=!1,Mt=null,St=null,zt=null,bt=null,ft=null,kt=null,Kt=null,be=null;return{setTest:function(ue){Y||(ue?G(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(ue){Mt!==ue&&!Y&&(s.stencilMask(ue),Mt=ue)},setFunc:function(ue,Gi,Si){(St!==ue||zt!==Gi||bt!==Si)&&(s.stencilFunc(ue,Gi,Si),St=ue,zt=Gi,bt=Si)},setOp:function(ue,Gi,Si){(ft!==ue||kt!==Gi||Kt!==Si)&&(s.stencilOp(ue,Gi,Si),ft=ue,kt=Gi,Kt=Si)},setLocked:function(ue){Y=ue},setClear:function(ue){be!==ue&&(s.clearStencil(ue),be=ue)},reset:function(){Y=!1,Mt=null,St=null,zt=null,bt=null,ft=null,kt=null,Kt=null,be=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,_=null,w=null,E=null,y=null,b=new Yt(0,0,0),M=0,T=!1,S=null,A=null,I=null,C=null,z=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,H=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=H>=2);let O=null,X={},j=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),tt=new ce().fromArray(j),Z=new ce().fromArray($);function W(Y,Mt,St,zt){let bt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(Y,ft),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<St;kt++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,zt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(Mt+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return ft}let k={};k[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),k[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),k[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(js),at(!1),ct(yd),G(s.CULL_FACE),st(Ji);function G(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function q(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function it(Y,Mt){return d[Y]!==Mt?(s.bindFramebuffer(Y,Mt),d[Y]=Mt,Y===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Mt),Y===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function ht(Y,Mt){let St=f,zt=!1;if(Y){St=u.get(Mt),St===void 0&&(St=[],u.set(Mt,St));let bt=Y.textures;if(St.length!==bt.length||St[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,kt=bt.length;ft<kt;ft++)St[ft]=s.COLOR_ATTACHMENT0+ft;St.length=bt.length,zt=!0}}else St[0]!==s.BACK&&(St[0]=s.BACK,zt=!0);zt&&s.drawBuffers(St)}function pt(Y){return p!==Y?(s.useProgram(Y),p=Y,!0):!1}let Ft={[ys]:s.FUNC_ADD,[jp]:s.FUNC_SUBTRACT,[Zp]:s.FUNC_REVERSE_SUBTRACT};Ft[$p]=s.MIN,Ft[Kp]=s.MAX;let U={[Jp]:s.ZERO,[Qp]:s.ONE,[t0]:s.SRC_COLOR,[Jc]:s.SRC_ALPHA,[o0]:s.SRC_ALPHA_SATURATE,[s0]:s.DST_COLOR,[n0]:s.DST_ALPHA,[e0]:s.ONE_MINUS_SRC_COLOR,[Qc]:s.ONE_MINUS_SRC_ALPHA,[r0]:s.ONE_MINUS_DST_COLOR,[i0]:s.ONE_MINUS_DST_ALPHA,[a0]:s.CONSTANT_COLOR,[c0]:s.ONE_MINUS_CONSTANT_COLOR,[l0]:s.CONSTANT_ALPHA,[h0]:s.ONE_MINUS_CONSTANT_ALPHA};function st(Y,Mt,St,zt,bt,ft,kt,Kt,be,ue){if(Y===Ji){x===!0&&(q(s.BLEND),x=!1);return}if(x===!1&&(G(s.BLEND),x=!0),Y!==Yp){if(Y!==g||ue!==T){if((m!==ys||w!==ys)&&(s.blendEquation(s.FUNC_ADD),m=ys,w=ys),ue)switch(Y){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFunc(s.ONE,s.ONE);break;case _d:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _d:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,_=null,E=null,y=null,b.set(0,0,0),M=0,g=Y,T=ue}return}bt=bt||Mt,ft=ft||St,kt=kt||zt,(Mt!==m||bt!==w)&&(s.blendEquationSeparate(Ft[Mt],Ft[bt]),m=Mt,w=bt),(St!==v||zt!==_||ft!==E||kt!==y)&&(s.blendFuncSeparate(U[St],U[zt],U[ft],U[kt]),v=St,_=zt,E=ft,y=kt),(Kt.equals(b)===!1||be!==M)&&(s.blendColor(Kt.r,Kt.g,Kt.b,be),b.copy(Kt),M=be),g=Y,T=!1}function et(Y,Mt){Y.side===cn?q(s.CULL_FACE):G(s.CULL_FACE);let St=Y.side===yn;Mt&&(St=!St),at(St),Y.blending===Ys&&Y.transparent===!1?st(Ji):st(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let zt=Y.stencilWrite;a.setTest(zt),zt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),dt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(Y){S!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),S=Y)}function ct(Y){Y!==qp?(G(s.CULL_FACE),Y!==A&&(Y===yd?s.cullFace(s.BACK):Y===Xp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),A=Y}function gt(Y){Y!==I&&(L&&s.lineWidth(Y),I=Y)}function dt(Y,Mt,St){Y?(G(s.POLYGON_OFFSET_FILL),(C!==Mt||z!==St)&&(s.polygonOffset(Mt,St),C=Mt,z=St)):q(s.POLYGON_OFFSET_FILL)}function xt(Y){Y?G(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function Ut(Y){Y===void 0&&(Y=s.TEXTURE0+N-1),O!==Y&&(s.activeTexture(Y),O=Y)}function Pt(Y,Mt,St){St===void 0&&(O===null?St=s.TEXTURE0+N-1:St=O);let zt=X[St];zt===void 0&&(zt={type:void 0,texture:void 0},X[St]=zt),(zt.type!==Y||zt.texture!==Mt)&&(O!==St&&(s.activeTexture(St),O=St),s.bindTexture(Y,Mt||k[Y]),zt.type=Y,zt.texture=Mt)}function B(){let Y=X[O];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function vt(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Nt(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){tt.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function Ht(Y){Z.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function Vt(Y,Mt){let St=l.get(Mt);St===void 0&&(St=new WeakMap,l.set(Mt,St));let zt=St.get(Y);zt===void 0&&(zt=s.getUniformBlockIndex(Mt,Y.name),St.set(Y,zt))}function Rt(Y,Mt){let zt=l.get(Mt).get(Y);c.get(Mt)!==zt&&(s.uniformBlockBinding(Mt,zt,Y.__bindingPointIndex),c.set(Mt,zt))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},O=null,X={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,_=null,w=null,E=null,y=null,b=new Yt(0,0,0),M=0,T=!1,S=null,A=null,I=null,C=null,z=null,tt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:q,bindFramebuffer:it,drawBuffers:ht,useProgram:pt,setBlending:st,setMaterial:et,setFlipSided:at,setCullFace:ct,setLineWidth:gt,setPolygonOffset:dt,setScissorTest:xt,activeTexture:Ut,bindTexture:Pt,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:K,texImage2D:Tt,texImage3D:mt,updateUBOMapping:Vt,uniformBlockBinding:Rt,texStorage2D:vt,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:Lt,scissor:At,viewport:Ht,reset:te}}function db(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,R){return f?new OffscreenCanvas(B,R):ca("canvas")}function x(B,R,K){let nt=1,ut=Pt(B);if((ut.width>K||ut.height>K)&&(nt=K/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let rt=Math.floor(nt*ut.width),Lt=Math.floor(nt*ut.height);d===void 0&&(d=p(rt,Lt));let vt=R?p(rt,Lt):d;return vt.width=rt,vt.height=Lt,vt.getContext("2d").drawImage(B,0,0,rt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+Lt+")."),vt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),B;return B}function g(B){return B.generateMipmaps}function m(B){s.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(B,R,K,nt,ut=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let rt=R;if(R===s.RED&&(K===s.FLOAT&&(rt=s.R32F),K===s.HALF_FLOAT&&(rt=s.R16F),K===s.UNSIGNED_BYTE&&(rt=s.R8)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(rt=s.R8UI),K===s.UNSIGNED_SHORT&&(rt=s.R16UI),K===s.UNSIGNED_INT&&(rt=s.R32UI),K===s.BYTE&&(rt=s.R8I),K===s.SHORT&&(rt=s.R16I),K===s.INT&&(rt=s.R32I)),R===s.RG&&(K===s.FLOAT&&(rt=s.RG32F),K===s.HALF_FLOAT&&(rt=s.RG16F),K===s.UNSIGNED_BYTE&&(rt=s.RG8)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(rt=s.RG8UI),K===s.UNSIGNED_SHORT&&(rt=s.RG16UI),K===s.UNSIGNED_INT&&(rt=s.RG32UI),K===s.BYTE&&(rt=s.RG8I),K===s.SHORT&&(rt=s.RG16I),K===s.INT&&(rt=s.RG32I)),R===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),K===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),K===s.UNSIGNED_INT&&(rt=s.RGB32UI),K===s.BYTE&&(rt=s.RGB8I),K===s.SHORT&&(rt=s.RGB16I),K===s.INT&&(rt=s.RGB32I)),R===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),K===s.UNSIGNED_INT&&(rt=s.RGBA32UI),K===s.BYTE&&(rt=s.RGBA8I),K===s.SHORT&&(rt=s.RGBA16I),K===s.INT&&(rt=s.RGBA32I)),R===s.RGB&&(K===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),R===s.RGBA){let Lt=ut?oa:oe.getTransfer(nt);K===s.FLOAT&&(rt=s.RGBA32F),K===s.HALF_FLOAT&&(rt=s.RGBA16F),K===s.UNSIGNED_BYTE&&(rt=Lt===pe?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(B,R){let K;return B?R===null||R===fi||R===vo?K=s.DEPTH24_STENCIL8:R===ti?K=s.DEPTH32F_STENCIL8:R===yo&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fi||R===vo?K=s.DEPTH_COMPONENT24:R===ti?K=s.DEPTH_COMPONENT32F:R===yo&&(K=s.DEPTH_COMPONENT16),K}function E(B,R){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Rn&&B.minFilter!==mn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function y(B){let R=B.target;R.removeEventListener("dispose",y),M(R),R.isVideoTexture&&h.delete(R)}function b(B){let R=B.target;R.removeEventListener("dispose",b),S(R)}function M(B){let R=n.get(B);if(R.__webglInit===void 0)return;let K=B.source,nt=u.get(K);if(nt){let ut=nt[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(B),Object.keys(nt).length===0&&u.delete(K)}n.remove(B)}function T(B){let R=n.get(B);s.deleteTexture(R.__webglTexture);let K=B.source,nt=u.get(K);delete nt[R.__cacheKey],o.memory.textures--}function S(B){let R=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let ut=0;ut<R.__webglFramebuffer[nt].length;ut++)s.deleteFramebuffer(R.__webglFramebuffer[nt][ut]);else s.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)s.deleteFramebuffer(R.__webglFramebuffer[nt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=B.textures;for(let nt=0,ut=K.length;nt<ut;nt++){let rt=n.get(K[nt]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(K[nt])}n.remove(B)}let A=0;function I(){A=0}function C(){let B=A;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),A+=1,B}function z(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function N(B,R){let K=n.get(B);if(B.isVideoTexture&&xt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let nt=B.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(K,B,R);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function L(B,R){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){k(K,B,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function H(B,R){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){k(K,B,R);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function F(B,R){let K=n.get(B);if(B.version>0&&K.__version!==B.version){G(K,B,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}let O={[Ai]:s.REPEAT,[xs]:s.CLAMP_TO_EDGE,[tl]:s.MIRRORED_REPEAT},X={[Rn]:s.NEAREST,[b0]:s.NEAREST_MIPMAP_NEAREST,[Va]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[Fl]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},j={[T0]:s.NEVER,[P0]:s.ALWAYS,[E0]:s.LESS,[Id]:s.LEQUAL,[A0]:s.EQUAL,[I0]:s.GEQUAL,[C0]:s.GREATER,[R0]:s.NOTEQUAL};function $(B,R){if(R.type===ti&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===mn||R.magFilter===Fl||R.magFilter===Va||R.magFilter===Qn||R.minFilter===mn||R.minFilter===Fl||R.minFilter===Va||R.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,O[R.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,O[R.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,O[R.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,X[R.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,X[R.minFilter]),R.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,j[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Rn||R.minFilter!==Va&&R.minFilter!==Qn||R.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function tt(B,R){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",y));let nt=R.source,ut=u.get(nt);ut===void 0&&(ut={},u.set(nt,ut));let rt=z(R);if(rt!==B.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ut[rt].usedTimes++;let Lt=ut[B.__cacheKey];Lt!==void 0&&(ut[B.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(R)),B.__cacheKey=rt,B.__webglTexture=ut[rt].texture}return K}function Z(B,R,K){return Math.floor(Math.floor(B/K)/R)}function W(B,R,K,nt){let rt=B.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,K,nt,R.data);else{rt.sort((mt,At)=>mt.start-At.start);let Lt=0;for(let mt=1;mt<rt.length;mt++){let At=rt[Lt],Ht=rt[mt],Vt=At.start+At.count,Rt=Z(Ht.start,R.width,4),te=Z(At.start,R.width,4);Ht.start<=Vt+1&&Rt===te&&Z(Ht.start+Ht.count-1,R.width,4)===Rt?At.count=Math.max(At.count,Ht.start+Ht.count-At.start):(++Lt,rt[Lt]=Ht)}rt.length=Lt+1;let vt=s.getParameter(s.UNPACK_ROW_LENGTH),Nt=s.getParameter(s.UNPACK_SKIP_PIXELS),Tt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let mt=0,At=rt.length;mt<At;mt++){let Ht=rt[mt],Vt=Math.floor(Ht.start/4),Rt=Math.ceil(Ht.count/4),te=Vt%R.width,Y=Math.floor(Vt/R.width),Mt=Rt,St=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(s.TEXTURE_2D,0,te,Y,Mt,St,K,nt,R.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,vt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Nt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function k(B,R,K){let nt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=s.TEXTURE_3D);let ut=tt(B,R),rt=R.source;e.bindTexture(nt,B.__webglTexture,s.TEXTURE0+K);let Lt=n.get(rt);if(rt.version!==Lt.__version||ut===!0){e.activeTexture(s.TEXTURE0+K);let vt=oe.getPrimaries(oe.workingColorSpace),Nt=R.colorSpace===pi?null:oe.getPrimaries(R.colorSpace),Tt=R.colorSpace===pi||vt===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let mt=x(R.image,!1,i.maxTextureSize);mt=Ut(R,mt);let At=r.convert(R.format,R.colorSpace),Ht=r.convert(R.type),Vt=_(R.internalFormat,At,Ht,R.colorSpace,R.isVideoTexture);$(nt,R);let Rt,te=R.mipmaps,Y=R.isVideoTexture!==!0,Mt=Lt.__version===void 0||ut===!0,St=rt.dataReady,zt=E(R,mt);if(R.isDepthTexture)Vt=w(R.format===_o,R.type),Mt&&(Y?e.texStorage2D(s.TEXTURE_2D,1,Vt,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Vt,mt.width,mt.height,0,At,Ht,null));else if(R.isDataTexture)if(te.length>0){Y&&Mt&&e.texStorage2D(s.TEXTURE_2D,zt,Vt,te[0].width,te[0].height);for(let bt=0,ft=te.length;bt<ft;bt++)Rt=te[bt],Y?St&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,At,Ht,Rt.data):e.texImage2D(s.TEXTURE_2D,bt,Vt,Rt.width,Rt.height,0,At,Ht,Rt.data);R.generateMipmaps=!1}else Y?(Mt&&e.texStorage2D(s.TEXTURE_2D,zt,Vt,mt.width,mt.height),St&&W(R,mt,At,Ht)):e.texImage2D(s.TEXTURE_2D,0,Vt,mt.width,mt.height,0,At,Ht,mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,Vt,te[0].width,te[0].height,mt.depth);for(let bt=0,ft=te.length;bt<ft;bt++)if(Rt=te[bt],R.format!==_n)if(At!==null)if(Y){if(St)if(R.layerUpdates.size>0){let kt=Ud(Rt.width,Rt.height,R.format,R.type);for(let Kt of R.layerUpdates){let be=Rt.data.subarray(Kt*kt/Rt.data.BYTES_PER_ELEMENT,(Kt+1)*kt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,Kt,Rt.width,Rt.height,1,At,be)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,mt.depth,At,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,Vt,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,Rt.width,Rt.height,mt.depth,At,Ht,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,Vt,Rt.width,Rt.height,mt.depth,0,At,Ht,Rt.data)}else{Y&&Mt&&e.texStorage2D(s.TEXTURE_2D,zt,Vt,te[0].width,te[0].height);for(let bt=0,ft=te.length;bt<ft;bt++)Rt=te[bt],R.format!==_n?At!==null?Y?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?St&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Rt.width,Rt.height,At,Ht,Rt.data):e.texImage2D(s.TEXTURE_2D,bt,Vt,Rt.width,Rt.height,0,At,Ht,Rt.data)}else if(R.isDataArrayTexture)if(Y){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,Vt,mt.width,mt.height,mt.depth),St)if(R.layerUpdates.size>0){let bt=Ud(mt.width,mt.height,R.format,R.type);for(let ft of R.layerUpdates){let kt=mt.data.subarray(ft*bt/mt.data.BYTES_PER_ELEMENT,(ft+1)*bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,At,Ht,kt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Ht,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,mt.width,mt.height,mt.depth,0,At,Ht,mt.data);else if(R.isData3DTexture)Y?(Mt&&e.texStorage3D(s.TEXTURE_3D,zt,Vt,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Ht,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,mt.width,mt.height,mt.depth,0,At,Ht,mt.data);else if(R.isFramebufferTexture){if(Mt)if(Y)e.texStorage2D(s.TEXTURE_2D,zt,Vt,mt.width,mt.height);else{let bt=mt.width,ft=mt.height;for(let kt=0;kt<zt;kt++)e.texImage2D(s.TEXTURE_2D,kt,Vt,bt,ft,0,At,Ht,null),bt>>=1,ft>>=1}}else if(te.length>0){if(Y&&Mt){let bt=Pt(te[0]);e.texStorage2D(s.TEXTURE_2D,zt,Vt,bt.width,bt.height)}for(let bt=0,ft=te.length;bt<ft;bt++)Rt=te[bt],Y?St&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,At,Ht,Rt):e.texImage2D(s.TEXTURE_2D,bt,Vt,At,Ht,Rt);R.generateMipmaps=!1}else if(Y){if(Mt){let bt=Pt(mt);e.texStorage2D(s.TEXTURE_2D,zt,Vt,bt.width,bt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ht,mt)}else e.texImage2D(s.TEXTURE_2D,0,Vt,At,Ht,mt);g(R)&&m(nt),Lt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function G(B,R,K){if(R.image.length!==6)return;let nt=tt(B,R),ut=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+K);let rt=n.get(ut);if(ut.version!==rt.__version||nt===!0){e.activeTexture(s.TEXTURE0+K);let Lt=oe.getPrimaries(oe.workingColorSpace),vt=R.colorSpace===pi?null:oe.getPrimaries(R.colorSpace),Nt=R.colorSpace===pi||Lt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Tt=R.isCompressedTexture||R.image[0].isCompressedTexture,mt=R.image[0]&&R.image[0].isDataTexture,At=[];for(let ft=0;ft<6;ft++)!Tt&&!mt?At[ft]=x(R.image[ft],!0,i.maxCubemapSize):At[ft]=mt?R.image[ft].image:R.image[ft],At[ft]=Ut(R,At[ft]);let Ht=At[0],Vt=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),te=_(R.internalFormat,Vt,Rt,R.colorSpace),Y=R.isVideoTexture!==!0,Mt=rt.__version===void 0||nt===!0,St=ut.dataReady,zt=E(R,Ht);$(s.TEXTURE_CUBE_MAP,R);let bt;if(Tt){Y&&Mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,te,Ht.width,Ht.height);for(let ft=0;ft<6;ft++){bt=At[ft].mipmaps;for(let kt=0;kt<bt.length;kt++){let Kt=bt[kt];R.format!==_n?Vt!==null?Y?St&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,0,0,Kt.width,Kt.height,Vt,Kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,te,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,0,0,Kt.width,Kt.height,Vt,Rt,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,te,Kt.width,Kt.height,0,Vt,Rt,Kt.data)}}}else{if(bt=R.mipmaps,Y&&Mt){bt.length>0&&zt++;let ft=Pt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,te,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){Y?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,At[ft].width,At[ft].height,Vt,Rt,At[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,At[ft].width,At[ft].height,0,Vt,Rt,At[ft].data);for(let kt=0;kt<bt.length;kt++){let be=bt[kt].image[ft].image;Y?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,0,0,be.width,be.height,Vt,Rt,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,te,be.width,be.height,0,Vt,Rt,be.data)}}else{Y?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Vt,Rt,At[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,Vt,Rt,At[ft]);for(let kt=0;kt<bt.length;kt++){let Kt=bt[kt];Y?St&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,0,0,Vt,Rt,Kt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,te,Vt,Rt,Kt.image[ft])}}}g(R)&&m(s.TEXTURE_CUBE_MAP),rt.__version=ut.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function q(B,R,K,nt,ut,rt){let Lt=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),Nt=_(K.internalFormat,Lt,vt,K.colorSpace),Tt=n.get(R),mt=n.get(K);if(mt.__renderTarget=R,!Tt.__hasExternalTextures){let At=Math.max(1,R.width>>rt),Ht=Math.max(1,R.height>>rt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Nt,At,Ht,R.depth,0,Lt,vt,null):e.texImage2D(ut,rt,Nt,At,Ht,0,Lt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,B),dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,ut,mt.__webglTexture,0,gt(R)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,ut,mt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(B,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,B),R.depthBuffer){let nt=R.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,rt=w(R.stencilBuffer,ut),Lt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=gt(R);dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,rt,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,rt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,rt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,B)}else{let nt=R.textures;for(let ut=0;ut<nt.length;ut++){let rt=nt[ut],Lt=r.convert(rt.format,rt.colorSpace),vt=r.convert(rt.type),Nt=_(rt.internalFormat,Lt,vt,rt.colorSpace),Tt=gt(R);K&&dt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,Nt,R.width,R.height):dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt,Nt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Nt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let ut=nt.__webglTexture,rt=gt(R);if(R.depthTexture.format===no)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(R.depthTexture.format===_o)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function pt(B){let R=n.get(B),K=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let nt=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=nt}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let nt=B.texture.mipmaps;nt&&nt.length>0?ht(R.__webglFramebuffer[0],B):ht(R.__webglFramebuffer,B)}else if(K){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=s.createRenderbuffer(),it(R.__webglDepthbuffer[nt],B,!1);else{let ut=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,rt)}}else{let nt=B.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),it(R.__webglDepthbuffer,B,!1);else{let ut=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,rt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(B,R,K){let nt=n.get(B);R!==void 0&&q(nt.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&pt(B)}function U(B){let R=B.texture,K=n.get(B),nt=n.get(R);B.addEventListener("dispose",b);let ut=B.textures,rt=B.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=R.version,o.memory.textures++),rt){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let Nt=0;Nt<R.mipmaps.length;Nt++)K.__webglFramebuffer[vt][Nt]=s.createFramebuffer()}else K.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)K.__webglFramebuffer[vt]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let vt=0,Nt=ut.length;vt<Nt;vt++){let Tt=n.get(ut[vt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&dt(B)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<ut.length;vt++){let Nt=ut[vt];K.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);let Tt=r.convert(Nt.format,Nt.colorSpace),mt=r.convert(Nt.type),At=_(Nt.internalFormat,Tt,mt,Nt.colorSpace,B.isXRRenderTarget===!0),Ht=gt(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,At,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),it(K.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),$(s.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Nt=0;Nt<R.mipmaps.length;Nt++)q(K.__webglFramebuffer[vt][Nt],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Nt);else q(K.__webglFramebuffer[vt],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let vt=0,Nt=ut.length;vt<Nt;vt++){let Tt=ut[vt],mt=n.get(Tt),At=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(At=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,mt.__webglTexture),$(At,Tt),q(K.__webglFramebuffer,B,Tt,s.COLOR_ATTACHMENT0+vt,At,0),g(Tt)&&m(At)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(vt=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),$(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let Nt=0;Nt<R.mipmaps.length;Nt++)q(K.__webglFramebuffer[Nt],B,R,s.COLOR_ATTACHMENT0,vt,Nt);else q(K.__webglFramebuffer,B,R,s.COLOR_ATTACHMENT0,vt,0);g(R)&&m(vt),e.unbindTexture()}B.depthBuffer&&pt(B)}function st(B){let R=B.textures;for(let K=0,nt=R.length;K<nt;K++){let ut=R[K];if(g(ut)){let rt=v(B),Lt=n.get(ut).__webglTexture;e.bindTexture(rt,Lt),m(rt),e.unbindTexture()}}}let et=[],at=[];function ct(B){if(B.samples>0){if(dt(B)===!1){let R=B.textures,K=B.width,nt=B.height,ut=s.COLOR_BUFFER_BIT,rt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(B),vt=R.length>1;if(vt)for(let Tt=0;Tt<R.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Nt=B.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);let mt=n.get(R[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,K,nt,0,0,K,nt,ut,s.NEAREST),c===!0&&(et.length=0,at.length=0,et.push(s.COLOR_ATTACHMENT0+Tt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(et.push(rt),at.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,at)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<R.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);let mt=n.get(R[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function gt(B){return Math.min(i.maxSamples,B.samples)}function dt(B){let R=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xt(B){let R=o.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function Ut(B,R){let K=B.colorSpace,nt=B.format,ut=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==Zs&&K!==pi&&(oe.getTransfer(K)===pe?(nt!==_n||ut!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function Pt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=L,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=Ft,this.setupRenderTarget=U,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=dt}function fb(s,t){function e(n,i=pi){let r,o=oe.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===Nl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Td)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return s.BYTE;if(n===Sd)return s.SHORT;if(n===yo)return s.UNSIGNED_SHORT;if(n===Dl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===ti)return s.FLOAT;if(n===Ii)return s.HALF_FLOAT;if(n===Ad)return s.ALPHA;if(n===Cd)return s.RGB;if(n===_n)return s.RGBA;if(n===no)return s.DEPTH_COMPONENT;if(n===_o)return s.DEPTH_STENCIL;if(n===Bl)return s.RED;if(n===Ul)return s.RED_INTEGER;if(n===Rd)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===kl)return s.RGBA_INTEGER;if(n===Ga||n===Ha||n===Wa||n===qa)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Xl||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Xl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jl||n===Zl||n===$l||n===Kl||n===Jl||n===Ql||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===lh||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===dh||n===fh||n===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends $i{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Kd,m={},v=e.getContextAttributes(),_=null,w=null,E=[],y=[],b=new yt,M=null,T=new Qe;T.viewport=new ce;let S=new Qe;S.viewport=new ce;let A=[T,S],I=new wl,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let G=E[k];return G===void 0&&(G=new lo,E[k]=G),G.getTargetRaySpace()},this.getControllerGrip=function(k){let G=E[k];return G===void 0&&(G=new lo,E[k]=G),G.getGripSpace()},this.getHand=function(k){let G=E[k];return G===void 0&&(G=new lo,E[k]=G),G.getHandSpace()};function N(k){let G=y.indexOf(k.inputSource);if(G===-1)return;let q=E[G];q!==void 0&&(q.update(k.inputSource,k.frame,l||o),q.dispatchEvent({type:k.type,data:k.inputSource}))}function L(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",H);for(let k=0;k<E.length;k++){let G=y[k];G!==null&&(y[k]=null,E[k].disconnect(G))}C=null,z=null,g.reset();for(let k in m)delete m[k];t.setRenderTarget(_),f=null,u=null,d=null,i=null,w=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",L),i.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,it=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=v.stencil?_o:no,it=v.stencil?vo:fi);let pt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Kn(u.textureWidth,u.textureHeight,{format:_n,type:vn,depthTexture:new vs(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Kn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(k){for(let G=0;G<k.removed.length;G++){let q=k.removed[G],it=y.indexOf(q);it>=0&&(y[it]=null,E[it].disconnect(q))}for(let G=0;G<k.added.length;G++){let q=k.added[G],it=y.indexOf(q);if(it===-1){for(let pt=0;pt<E.length;pt++)if(pt>=y.length){y.push(q),it=pt;break}else if(y[pt]===null){y[pt]=q,it=pt;break}if(it===-1)break}let ht=E[it];ht&&ht.connect(q)}}let F=new V,O=new V;function X(k,G,q){F.setFromMatrixPosition(G.matrixWorld),O.setFromMatrixPosition(q.matrixWorld);let it=F.distanceTo(O),ht=G.projectionMatrix.elements,pt=q.projectionMatrix.elements,Ft=ht[14]/(ht[10]-1),U=ht[14]/(ht[10]+1),st=(ht[9]+1)/ht[5],et=(ht[9]-1)/ht[5],at=(ht[8]-1)/ht[0],ct=(pt[8]+1)/pt[0],gt=Ft*at,dt=Ft*ct,xt=it/(-at+ct),Ut=xt*-at;if(G.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ut),k.translateZ(xt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ht[10]===-1)k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Pt=Ft+xt,B=U+xt,R=gt-Ut,K=dt+(it-Ut),nt=st*U/B*Pt,ut=et*U/B*Pt;k.projectionMatrix.makePerspective(R,K,nt,ut,Pt,B),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function j(k,G){G===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(G.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let G=k.near,q=k.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(q=g.depthFar)),I.near=S.near=T.near=G,I.far=S.far=T.far=q,(C!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,z=I.far),I.layers.mask=k.layers.mask|6,T.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let it=k.parent,ht=I.cameras;j(I,it);for(let pt=0;pt<ht.length;pt++)j(ht[pt],it);ht.length===2?X(I,T,S):I.projectionMatrix.copy(T.projectionMatrix),$(k,I,it)};function $(k,G,q){q===null?k.matrix.copy(G.matrixWorld):(k.matrix.copy(q.matrixWorld),k.matrix.invert(),k.matrix.multiply(G.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=io*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(k){return m[k]};let tt=null;function Z(k,G){if(h=G.getViewerPose(l||o),p=G,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let it=!1;q.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let U=0;U<q.length;U++){let st=q[U],et=null;if(f!==null)et=f.getViewport(st);else{let ct=d.getViewSubImage(u,st);et=ct.viewport,U===0&&(t.setRenderTargetTextures(w,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(w))}let at=A[U];at===void 0&&(at=new Qe,at.layers.enable(U),at.viewport=new ce,A[U]=at),at.matrix.fromArray(st.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(st.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(et.x,et.y,et.width,et.height),U===0&&(I.matrix.copy(at.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(at)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(q[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<q.length;U++){let st=q[U].camera;if(st){let et=m[st];et||(et=new _a,m[st]=et);let at=d.getCameraImage(st);et.sourceTexture=at}}}}for(let q=0;q<E.length;q++){let it=y[q],ht=E[q];it!==null&&ht!==void 0&&ht.update(it,G,l||o)}tt&&tt(k,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),p=null}let W=new hm;W.setAnimationLoop(Z),this.setAnimationLoop=function(k){tt=k},this.dispose=function(){}}},hr=new $e,gb=new ie;function xb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Dd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,w=v.envMapRotation;_&&(g.envMap.value=_,hr.copy(w),hr.x*=-1,hr.y*=-1,hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(hr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yb(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let w=_.program;n.uniformBlockBinding(v,w)}function l(v,_){let w=i[v.id];w===void 0&&(p(v),w=h(v),i[v.id]=w,v.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(v,E);let y=t.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){let _=d();v.__bindingPointIndex=_;let w=s.createBuffer(),E=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,w),w}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=i[v.id],w=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let y=0,b=w.length;y<b;y++){let M=Array.isArray(w[y])?w[y]:[w[y]];for(let T=0,S=M.length;T<S;T++){let A=M[T];if(f(A,y,T,E)===!0){let I=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],z=0;for(let N=0;N<C.length;N++){let L=C[N],H=x(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,I+z,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,z),z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,w,E){let y=v.value,b=_+"_"+w;if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:E[b]=y.clone(),!0;{let M=E[b];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return E[b]=y,!0}else if(M.equals(y)===!1)return M.copy(y),!0}return!1}function p(v){let _=v.uniforms,w=0,E=16;for(let b=0,M=_.length;b<M;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,A=T.length;S<A;S++){let I=T[S],C=Array.isArray(I.value)?I.value:[I.value];for(let z=0,N=C.length;z<N;z++){let L=C[z],H=x(L),F=w%E,O=F%H.boundary,X=F+O;w+=O,X!==0&&E-X<H.storage&&(w+=E-X),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=H.storage}}}let y=w%E;return y>0&&(w+=E-y),v.__size=w,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var vh=class{constructor(t={}){let{canvas:e=L0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1;this._outputColorSpace=xe;let y=0,b=0,M=null,T=-1,S=null,A=new ce,I=new ce,C=null,z=new Yt(0),N=0,L=e.width,H=e.height,F=1,O=null,X=null,j=new ce(0,0,L,H),$=new ce(0,0,L,H),tt=!1,Z=new uo,W=!1,k=!1,G=new ie,q=new V,it=new ce,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Ft(){return M===null?F:1}let U=n;function st(D,J){return e.getContext(D,J)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let J="webgl2";if(U=st(J,D),U===null)throw st(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let et,at,ct,gt,dt,xt,Ut,Pt,B,R,K,nt,ut,rt,Lt,vt,Nt,Tt,mt,At,Ht,Vt,Rt,te;function Y(){et=new z2(U),et.init(),Vt=new fb(U,et),at=new R2(U,et,t,Vt),ct=new ub(U,et),at.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),gt=new O2(U),dt=new J_,xt=new db(U,et,ct,dt,at,Vt,gt),Ut=new P2(w),Pt=new N2(w),B=new qx(U),Rt=new A2(U,B),R=new B2(U,B,gt,Rt),K=new V2(U,R,B,gt),mt=new k2(U,at,xt),vt=new I2(dt),nt=new K_(w,Ut,Pt,et,at,Rt,vt),ut=new xb(w,dt),rt=new tb,Lt=new ob(et),Tt=new E2(w,Ut,Pt,ct,K,f,c),Nt=new lb(w,K,at),te=new yb(U,gt,at,ct),At=new C2(U,et,gt),Ht=new U2(U,et,gt),gt.programs=nt.programs,w.capabilities=at,w.extensions=et,w.properties=dt,w.renderLists=rt,w.shadowMap=Nt,w.state=ct,w.info=gt}Y();let Mt=new Jd(w,U);this.xr=Mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(L,H,!1))},this.getSize=function(D){return D.set(L,H)},this.setSize=function(D,J,ot=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,H=J,e.width=Math.floor(D*F),e.height=Math.floor(J*F),ot===!0&&(e.style.width=D+"px",e.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(L*F,H*F).floor()},this.setDrawingBufferSize=function(D,J,ot){L=D,H=J,F=ot,e.width=Math.floor(D*ot),e.height=Math.floor(J*ot),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(j)},this.setViewport=function(D,J,ot,lt){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,J,ot,lt),ct.viewport(A.copy(j).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy($)},this.setScissor=function(D,J,ot,lt){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,J,ot,lt),ct.scissor(I.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(D){ct.setScissorTest(tt=D)},this.setOpaqueSort=function(D){O=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,ot=!0){let lt=0;if(D){let Q=!1;if(M!==null){let wt=M.texture.format;Q=wt===kl||wt===Ol||wt===Ul}if(Q){let wt=M.texture.type,It=wt===vn||wt===fi||wt===yo||wt===vo||wt===Nl||wt===zl,Ot=Tt.getClearColor(),Dt=Tt.getClearAlpha(),qt=Ot.r,Xt=Ot.g,Gt=Ot.b;It?(p[0]=qt,p[1]=Xt,p[2]=Gt,p[3]=Dt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=qt,x[1]=Xt,x[2]=Gt,x[3]=Dt,U.clearBufferiv(U.COLOR,0,x))}else lt|=U.COLOR_BUFFER_BIT}J&&(lt|=U.DEPTH_BUFFER_BIT),ot&&(lt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Tt.dispose(),rt.dispose(),Lt.dispose(),dt.dispose(),Ut.dispose(),Pt.dispose(),K.dispose(),Rt.dispose(),te.dispose(),nt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Si),Mt.removeEventListener("sessionend",ip),Os.stop()};function St(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let D=gt.autoReset,J=Nt.enabled,ot=Nt.autoUpdate,lt=Nt.needsUpdate,Q=Nt.type;Y(),gt.autoReset=D,Nt.enabled=J,Nt.autoUpdate=ot,Nt.needsUpdate=lt,Nt.type=Q}function bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){let J=D.target;J.removeEventListener("dispose",ft),kt(J)}function kt(D){Kt(D),dt.remove(D)}function Kt(D){let J=dt.get(D).programs;J!==void 0&&(J.forEach(function(ot){nt.releaseProgram(ot)}),D.isShaderMaterial&&nt.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,ot,lt,Q,wt){J===null&&(J=ht);let It=Q.isMesh&&Q.matrixWorld.determinant()<0,Ot=dg(D,J,ot,lt,Q);ct.setMaterial(lt,It);let Dt=ot.index,qt=1;if(lt.wireframe===!0){if(Dt=R.getWireframeAttribute(ot),Dt===void 0)return;qt=2}let Xt=ot.drawRange,Gt=ot.attributes.position,se=Xt.start*qt,me=(Xt.start+Xt.count)*qt;wt!==null&&(se=Math.max(se,wt.start*qt),me=Math.min(me,(wt.start+wt.count)*qt)),Dt!==null?(se=Math.max(se,0),me=Math.min(me,Dt.count)):Gt!=null&&(se=Math.max(se,0),me=Math.min(me,Gt.count));let Ne=me-se;if(Ne<0||Ne===1/0)return;Rt.setup(Q,lt,Ot,ot,Dt);let Me,ge=At;if(Dt!==null&&(Me=B.get(Dt),ge=Ht,ge.setIndex(Me)),Q.isMesh)lt.wireframe===!0?(ct.setLineWidth(lt.wireframeLinewidth*Ft()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(Q.isLine){let Wt=lt.linewidth;Wt===void 0&&(Wt=1),ct.setLineWidth(Wt*Ft()),Q.isLineSegments?ge.setMode(U.LINES):Q.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else Q.isPoints?ge.setMode(U.POINTS):Q.isSprite&&ge.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ge.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Wt=Q._multiDrawStarts,Ie=Q._multiDrawCounts,ae=Q._multiDrawCount,Fn=Dt?B.get(Dt).bytesPerElement:1,kr=dt.get(lt).currentProgram.getUniforms();for(let Dn=0;Dn<ae;Dn++)kr.setValue(U,"_gl_DrawID",Dn),ge.render(Wt[Dn]/Fn,Ie[Dn])}else if(Q.isInstancedMesh)ge.renderInstances(se,Ne,Q.count);else if(ot.isInstancedBufferGeometry){let Wt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ie=Math.min(ot.instanceCount,Wt);ge.renderInstances(se,Ne,Ie)}else ge.render(se,Ne)};function be(D,J,ot){D.transparent===!0&&D.side===cn&&D.forceSinglePass===!1?(D.side=yn,D.needsUpdate=!0,Ac(D,J,ot),D.side=Zi,D.needsUpdate=!0,Ac(D,J,ot),D.side=cn):Ac(D,J,ot)}this.compile=function(D,J,ot=null){ot===null&&(ot=D),m=Lt.get(ot),m.init(J),_.push(m),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),D!==ot&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights();let lt=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let wt=Q.material;if(wt)if(Array.isArray(wt))for(let It=0;It<wt.length;It++){let Ot=wt[It];be(Ot,ot,Q),lt.add(Ot)}else be(wt,ot,Q),lt.add(wt)}),m=_.pop(),lt},this.compileAsync=function(D,J,ot=null){let lt=this.compile(D,J,ot);return new Promise(Q=>{function wt(){if(lt.forEach(function(It){dt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){Q(D);return}setTimeout(wt,10)}et.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ue=null;function Gi(D){ue&&ue(D)}function Si(){Os.stop()}function ip(){Os.start()}let Os=new hm;Os.setAnimationLoop(Gi),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(D){ue=D,Mt.setAnimationLoop(D),D===null?Os.stop():Os.start()},Mt.addEventListener("sessionstart",Si),Mt.addEventListener("sessionend",ip),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(J),J=Mt.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,J,M),m=Lt.get(D,_.length),m.init(J),_.push(m),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(G,hi,J.reversedDepth),k=this.localClippingEnabled,W=vt.init(this.clippingPlanes,k),g=rt.get(D,v.length),g.init(),v.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let wt=w.xr.getDepthSensingMesh();wt!==null&&Eu(wt,J,-1/0,w.sortObjects)}Eu(D,J,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(O,X),pt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,pt&&Tt.addToRenderList(g,D),this.info.render.frame++,W===!0&&vt.beginShadows();let ot=m.state.shadowsArray;Nt.render(ot,D,J),W===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=g.opaque,Q=g.transmissive;if(m.setupLights(),J.isArrayCamera){let wt=J.cameras;if(Q.length>0)for(let It=0,Ot=wt.length;It<Ot;It++){let Dt=wt[It];rp(lt,Q,D,Dt)}pt&&Tt.render(D);for(let It=0,Ot=wt.length;It<Ot;It++){let Dt=wt[It];sp(g,D,Dt,Dt.viewport)}}else Q.length>0&&rp(lt,Q,D,J),pt&&Tt.render(D),sp(g,D,J);M!==null&&b===0&&(xt.updateMultisampleRenderTarget(M),xt.updateRenderTargetMipmap(M)),D.isScene===!0&&D.onAfterRender(w,D,J),Rt.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],W===!0&&vt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Eu(D,J,ot,lt){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){lt&&it.setFromMatrixPosition(D.matrixWorld).applyMatrix4(G);let It=K.update(D),Ot=D.material;Ot.visible&&g.push(D,It,Ot,ot,it.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){let It=K.update(D),Ot=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),it.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),it.copy(It.boundingSphere.center)),it.applyMatrix4(D.matrixWorld).applyMatrix4(G)),Array.isArray(Ot)){let Dt=It.groups;for(let qt=0,Xt=Dt.length;qt<Xt;qt++){let Gt=Dt[qt],se=Ot[Gt.materialIndex];se&&se.visible&&g.push(D,It,se,ot,it.z,Gt)}}else Ot.visible&&g.push(D,It,Ot,ot,it.z,null)}}let wt=D.children;for(let It=0,Ot=wt.length;It<Ot;It++)Eu(wt[It],J,ot,lt)}function sp(D,J,ot,lt){let Q=D.opaque,wt=D.transmissive,It=D.transparent;m.setupLightsView(ot),W===!0&&vt.setGlobalState(w.clippingPlanes,ot),lt&&ct.viewport(A.copy(lt)),Q.length>0&&Ec(Q,J,ot),wt.length>0&&Ec(wt,J,ot),It.length>0&&Ec(It,J,ot),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function rp(D,J,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[lt.id]===void 0&&(m.state.transmissionRenderTarget[lt.id]=new Kn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ii:vn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let wt=m.state.transmissionRenderTarget[lt.id],It=lt.viewport||A;wt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let Ot=w.getRenderTarget(),Dt=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(z),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),pt&&Tt.render(ot);let Xt=w.toneMapping;w.toneMapping=Qi;let Gt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),m.setupLightsView(lt),W===!0&&vt.setGlobalState(w.clippingPlanes,lt),Ec(D,ot,lt),xt.updateMultisampleRenderTarget(wt),xt.updateRenderTargetMipmap(wt),et.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let me=0,Ne=J.length;me<Ne;me++){let Me=J[me],ge=Me.object,Wt=Me.geometry,Ie=Me.material,ae=Me.group;if(Ie.side===cn&&ge.layers.test(lt.layers)){let Fn=Ie.side;Ie.side=yn,Ie.needsUpdate=!0,op(ge,ot,lt,Wt,Ie,ae),Ie.side=Fn,Ie.needsUpdate=!0,se=!0}}se===!0&&(xt.updateMultisampleRenderTarget(wt),xt.updateRenderTargetMipmap(wt))}w.setRenderTarget(Ot,Dt,qt),w.setClearColor(z,N),Gt!==void 0&&(lt.viewport=Gt),w.toneMapping=Xt}function Ec(D,J,ot){let lt=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,wt=D.length;Q<wt;Q++){let It=D[Q],Ot=It.object,Dt=It.geometry,qt=It.group,Xt=It.material;Xt.allowOverride===!0&&lt!==null&&(Xt=lt),Ot.layers.test(ot.layers)&&op(Ot,J,ot,Dt,Xt,qt)}}function op(D,J,ot,lt,Q,wt){D.onBeforeRender(w,J,ot,lt,Q,wt),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(w,J,ot,lt,D,wt),Q.transparent===!0&&Q.side===cn&&Q.forceSinglePass===!1?(Q.side=yn,Q.needsUpdate=!0,w.renderBufferDirect(ot,J,lt,Q,D,wt),Q.side=Zi,Q.needsUpdate=!0,w.renderBufferDirect(ot,J,lt,Q,D,wt),Q.side=cn):w.renderBufferDirect(ot,J,lt,Q,D,wt),D.onAfterRender(w,J,ot,lt,Q,wt)}function Ac(D,J,ot){J.isScene!==!0&&(J=ht);let lt=dt.get(D),Q=m.state.lights,wt=m.state.shadowsArray,It=Q.state.version,Ot=nt.getParameters(D,Q.state,wt,J,ot),Dt=nt.getProgramCacheKey(Ot),qt=lt.programs;lt.environment=D.isMeshStandardMaterial?J.environment:null,lt.fog=J.fog,lt.envMap=(D.isMeshStandardMaterial?Pt:Ut).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,qt===void 0&&(D.addEventListener("dispose",ft),qt=new Map,lt.programs=qt);let Xt=qt.get(Dt);if(Xt!==void 0){if(lt.currentProgram===Xt&&lt.lightsStateVersion===It)return cp(D,Ot),Xt}else Ot.uniforms=nt.getUniforms(D),D.onBeforeCompile(Ot,w),Xt=nt.acquireProgram(Ot,Dt),qt.set(Dt,Xt),lt.uniforms=Ot.uniforms;let Gt=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Gt.clippingPlanes=vt.uniform),cp(D,Ot),lt.needsLights=pg(D),lt.lightsStateVersion=It,lt.needsLights&&(Gt.ambientLightColor.value=Q.state.ambient,Gt.lightProbe.value=Q.state.probe,Gt.directionalLights.value=Q.state.directional,Gt.directionalLightShadows.value=Q.state.directionalShadow,Gt.spotLights.value=Q.state.spot,Gt.spotLightShadows.value=Q.state.spotShadow,Gt.rectAreaLights.value=Q.state.rectArea,Gt.ltc_1.value=Q.state.rectAreaLTC1,Gt.ltc_2.value=Q.state.rectAreaLTC2,Gt.pointLights.value=Q.state.point,Gt.pointLightShadows.value=Q.state.pointShadow,Gt.hemisphereLights.value=Q.state.hemi,Gt.directionalShadowMap.value=Q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Gt.spotShadowMap.value=Q.state.spotShadowMap,Gt.spotLightMatrix.value=Q.state.spotLightMatrix,Gt.spotLightMap.value=Q.state.spotLightMap,Gt.pointShadowMap.value=Q.state.pointShadowMap,Gt.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=Xt,lt.uniformsList=null,Xt}function ap(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=Mo.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function cp(D,J){let ot=dt.get(D);ot.outputColorSpace=J.outputColorSpace,ot.batching=J.batching,ot.batchingColor=J.batchingColor,ot.instancing=J.instancing,ot.instancingColor=J.instancingColor,ot.instancingMorph=J.instancingMorph,ot.skinning=J.skinning,ot.morphTargets=J.morphTargets,ot.morphNormals=J.morphNormals,ot.morphColors=J.morphColors,ot.morphTargetsCount=J.morphTargetsCount,ot.numClippingPlanes=J.numClippingPlanes,ot.numIntersection=J.numClipIntersection,ot.vertexAlphas=J.vertexAlphas,ot.vertexTangents=J.vertexTangents,ot.toneMapping=J.toneMapping}function dg(D,J,ot,lt,Q){J.isScene!==!0&&(J=ht),xt.resetTextureUnits();let wt=J.fog,It=lt.isMeshStandardMaterial?J.environment:null,Ot=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Zs,Dt=(lt.isMeshStandardMaterial?Pt:Ut).get(lt.envMap||It),qt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Xt=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Gt=!!ot.morphAttributes.position,se=!!ot.morphAttributes.normal,me=!!ot.morphAttributes.color,Ne=Qi;lt.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ne=w.toneMapping);let Me=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ge=Me!==void 0?Me.length:0,Wt=dt.get(lt),Ie=m.state.lights;if(W===!0&&(k===!0||D!==S)){let fn=D===S&&lt.id===T;vt.setState(lt,D,fn)}let ae=!1;lt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ie.state.version||Wt.outputColorSpace!==Ot||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Dt||lt.fog===!0&&Wt.fog!==wt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==vt.numPlanes||Wt.numIntersection!==vt.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==Xt||Wt.morphTargets!==Gt||Wt.morphNormals!==se||Wt.morphColors!==me||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==ge)&&(ae=!0):(ae=!0,Wt.__version=lt.version);let Fn=Wt.currentProgram;ae===!0&&(Fn=Ac(lt,J,Q));let kr=!1,Dn=!1,qo=!1,Pe=Fn.getUniforms(),Xn=Wt.uniforms;if(ct.useProgram(Fn.program)&&(kr=!0,Dn=!0,qo=!0),lt.id!==T&&(T=lt.id,Dn=!0),kr||S!==D){ct.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Pe.setValue(U,"projectionMatrix",D.projectionMatrix),Pe.setValue(U,"viewMatrix",D.matrixWorldInverse);let Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(U,q.setFromMatrixPosition(D.matrixWorld)),at.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Dn=!0,qo=!0)}if(Q.isSkinnedMesh){Pe.setOptional(U,Q,"bindMatrix"),Pe.setOptional(U,Q,"bindMatrixInverse");let fn=Q.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Pe.setValue(U,"boneTexture",fn.boneTexture,xt))}Q.isBatchedMesh&&(Pe.setOptional(U,Q,"batchingTexture"),Pe.setValue(U,"batchingTexture",Q._matricesTexture,xt),Pe.setOptional(U,Q,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",Q._indirectTexture,xt),Pe.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",Q._colorsTexture,xt));let Yn=ot.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&mt.update(Q,ot,Fn),(Dn||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,Pe.setValue(U,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Xn.envMap.value=Dt,Xn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&J.environment!==null&&(Xn.envMapIntensity.value=J.environmentIntensity),Dn&&(Pe.setValue(U,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&fg(Xn,qo),wt&&lt.fog===!0&&ut.refreshFogUniforms(Xn,wt),ut.refreshMaterialUniforms(Xn,lt,F,H,m.state.transmissionRenderTarget[D.id]),Mo.upload(U,ap(Wt),Xn,xt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Mo.upload(U,ap(Wt),Xn,xt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(U,"center",Q.center),Pe.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Pe.setValue(U,"normalMatrix",Q.normalMatrix),Pe.setValue(U,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let fn=lt.uniformsGroups;for(let Cn=0,Au=fn.length;Cn<Au;Cn++){let ks=fn[Cn];te.update(ks,Fn),te.bind(ks,Fn)}}return Fn}function fg(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function pg(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(D,J,ot){let lt=dt.get(D);lt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),dt.get(D.texture).__webglTexture=J,dt.get(D.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){let ot=dt.get(D);ot.__webglFramebuffer=J,ot.__useDefaultFramebuffer=J===void 0};let mg=U.createFramebuffer();this.setRenderTarget=function(D,J=0,ot=0){M=D,y=J,b=ot;let lt=!0,Q=null,wt=!1,It=!1;if(D){let Dt=dt.get(D);if(Dt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(U.FRAMEBUFFER,null),lt=!1;else if(Dt.__webglFramebuffer===void 0)xt.setupRenderTarget(D);else if(Dt.__hasExternalTextures)xt.rebindTextures(D,dt.get(D.texture).__webglTexture,dt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Gt=D.depthTexture;if(Dt.__boundDepthTexture!==Gt){if(Gt!==null&&dt.has(Gt)&&(D.width!==Gt.image.width||D.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(D)}}let qt=D.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);let Xt=dt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Xt[J])?Q=Xt[J][ot]:Q=Xt[J],wt=!0):D.samples>0&&xt.useMultisampledRTT(D)===!1?Q=dt.get(D).__webglMultisampledFramebuffer:Array.isArray(Xt)?Q=Xt[ot]:Q=Xt,A.copy(D.viewport),I.copy(D.scissor),C=D.scissorTest}else A.copy(j).multiplyScalar(F).floor(),I.copy($).multiplyScalar(F).floor(),C=tt;if(ot!==0&&(Q=mg),ct.bindFramebuffer(U.FRAMEBUFFER,Q)&&lt&&ct.drawBuffers(D,Q),ct.viewport(A),ct.scissor(I),ct.setScissorTest(C),wt){let Dt=dt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,Dt.__webglTexture,ot)}else if(It){let Dt=J;for(let qt=0;qt<D.textures.length;qt++){let Xt=dt.get(D.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,Xt.__webglTexture,ot,Dt)}}else if(D!==null&&ot!==0){let Dt=dt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,ot)}T=-1},this.readRenderTargetPixels=function(D,J,ot,lt,Q,wt,It,Ot=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){ct.bindFramebuffer(U.FRAMEBUFFER,Dt);try{let qt=D.textures[Ot],Xt=qt.format,Gt=qt.type;if(!at.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-lt&&ot>=0&&ot<=D.height-Q&&(D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(J,ot,lt,Q,Vt.convert(Xt),Vt.convert(Gt),wt))}finally{let qt=M!==null?dt.get(M).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,J,ot,lt,Q,wt,It,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(J>=0&&J<=D.width-lt&&ot>=0&&ot<=D.height-Q){ct.bindFramebuffer(U.FRAMEBUFFER,Dt);let qt=D.textures[Ot],Xt=qt.format,Gt=qt.type;if(!at.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(J,ot,lt,Q,Vt.convert(Xt),Vt.convert(Gt),0);let me=M!==null?dt.get(M).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,me);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await F0(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.deleteBuffer(se),U.deleteSync(Ne),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,ot=0){let lt=Math.pow(2,-ot),Q=Math.floor(D.image.width*lt),wt=Math.floor(D.image.height*lt),It=J!==null?J.x:0,Ot=J!==null?J.y:0;xt.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,ot,0,0,It,Ot,Q,wt),ct.unbindTexture()};let gg=U.createFramebuffer(),xg=U.createFramebuffer();this.copyTextureToTexture=function(D,J,ot=null,lt=null,Q=0,wt=null){wt===null&&(Q!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=Q,Q=0):wt=0);let It,Ot,Dt,qt,Xt,Gt,se,me,Ne,Me=D.isCompressedTexture?D.mipmaps[wt]:D.image;if(ot!==null)It=ot.max.x-ot.min.x,Ot=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,Xt=ot.min.y,Gt=ot.isBox3?ot.min.z:0;else{let Yn=Math.pow(2,-Q);It=Math.floor(Me.width*Yn),Ot=Math.floor(Me.height*Yn),D.isDataArrayTexture?Dt=Me.depth:D.isData3DTexture?Dt=Math.floor(Me.depth*Yn):Dt=1,qt=0,Xt=0,Gt=0}lt!==null?(se=lt.x,me=lt.y,Ne=lt.z):(se=0,me=0,Ne=0);let ge=Vt.convert(J.format),Wt=Vt.convert(J.type),Ie;J.isData3DTexture?(xt.setTexture3D(J,0),Ie=U.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(xt.setTexture2DArray(J,0),Ie=U.TEXTURE_2D_ARRAY):(xt.setTexture2D(J,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,J.unpackAlignment);let ae=U.getParameter(U.UNPACK_ROW_LENGTH),Fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kr=U.getParameter(U.UNPACK_SKIP_PIXELS),Dn=U.getParameter(U.UNPACK_SKIP_ROWS),qo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt);let Pe=D.isDataArrayTexture||D.isData3DTexture,Xn=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let Yn=dt.get(D),fn=dt.get(J),Cn=dt.get(Yn.__renderTarget),Au=dt.get(fn.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Au.__webglFramebuffer);for(let ks=0;ks<Dt;ks++)Pe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(D).__webglTexture,Q,Gt+ks),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(J).__webglTexture,wt,Ne+ks)),U.blitFramebuffer(qt,Xt,It,Ot,se,me,It,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||dt.has(D)){let Yn=dt.get(D),fn=dt.get(J);ct.bindFramebuffer(U.READ_FRAMEBUFFER,gg),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,xg);for(let Cn=0;Cn<Dt;Cn++)Pe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yn.__webglTexture,Q,Gt+Cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yn.__webglTexture,Q),Xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,wt,Ne+Cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,wt),Q!==0?U.blitFramebuffer(qt,Xt,It,Ot,se,me,It,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):Xn?U.copyTexSubImage3D(Ie,wt,se,me,Ne+Cn,qt,Xt,It,Ot):U.copyTexSubImage2D(Ie,wt,se,me,qt,Xt,It,Ot);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xn?D.isDataTexture||D.isData3DTexture?U.texSubImage3D(Ie,wt,se,me,Ne,It,Ot,Dt,ge,Wt,Me.data):J.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,wt,se,me,Ne,It,Ot,Dt,ge,Me.data):U.texSubImage3D(Ie,wt,se,me,Ne,It,Ot,Dt,ge,Wt,Me):D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,wt,se,me,It,Ot,ge,Wt,Me.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,wt,se,me,Me.width,Me.height,ge,Me.data):U.texSubImage2D(U.TEXTURE_2D,wt,se,me,It,Ot,ge,Wt,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qo),wt===0&&J.generateMipmaps&&U.generateMipmap(Ie),ct.unbindTexture()},this.initRenderTarget=function(D){dt.get(D).__webglFramebuffer===void 0&&xt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?xt.setTextureCube(D,0):D.isData3DTexture?xt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?xt.setTexture2DArray(D,0):xt.setTexture2D(D,0),ct.unbindTexture()},this.resetState=function(){y=0,b=0,M=null,ct.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var{floor:vb,min:Za,max:bh,abs:mm}=Math,Vn=150,Ss=36,fr=108,Eo=Vn*Ss*fr,Ka=Vn*Ss,$a=(s,t,e)=>s+Vn*t+Ka*e;function gm(s){let t=new Uint8Array(Eo*4),e=new Uint8Array(Eo),n=(h,d)=>Za(d-1,bh(0,vb(h*3)));for(let h of s.boxes){if(h.breakable||h.slope||h.hy<.021)continue;let d=n(h.x+25-h.hx,Vn),u=n(h.x+25+h.hx,Vn),f=n(h.z+18-h.hz,fr),p=n(h.z+18+h.hz,fr),x=n(h.y-h.hy,Ss),g=n(h.y+h.hy,Ss);for(let m=f;m<=p;m++)for(let v=x;v<=g;v++)e.fill(1,$a(d,v,m),$a(u,v,m)+1)}let i=new Float32Array(Eo),r=new Float32Array(Eo),o=new Uint8Array(Eo);for(let h=0;h<fr;h++)for(let d=0;d<Ss;d++)for(let u=0;u<Vn;u++){let f=$a(u,d,h),p=(u+.5)/3-25,x=(d+.5)/3,g=(h+.5)/3-18,m=x<3.48&&(mm(p)>16.8||g>11.4||g<-8.56)||x<7&&g<-13&&mm(p)<13.6;e[f]||(m?(i[f]=.45,r[f]=.01):(i[f]=Za(1.32,1.04+.032*x),r[f]=bh(0,.65-x*.145),o[f]=1))}let a=(h,d,u,f,p)=>{for(let x=-2;x<=2;x++)for(let g=-1;g<=1;g++){let m=$a(n(h,Vn)+x,n(d,Ss),n(u,fr)+g);e[m]||(i[m]=p,r[m]=f,o[m]=1)}};for(let h of[-21,21])for(let d of[-5,1,7])a(h+25,2.83,d+18,d===1?-.75:1.1,3.5);for(let h=-20;h<=20;h+=5)a(h+25,2.92,14.7+18,-.75,3.25);for(let h=-20;h<=20;h+=6)a(h+25,2.4,-14.3+18,.1,2.35);for(let h=0;h<22;h++)for(let d=1;d<fr-1;d++)for(let u=1;u<Ss-1;u++)for(let f=1+(u+d+h&1);f<Vn-1;f+=2){let p=$a(f,u,d);o[p]||e[p]||(i[p]=(i[p-Vn]+i[p+Vn]+i[p-1]+i[p+1]+i[p-Ka]+i[p+Ka])*.163+.012,r[p]=(r[p-Vn]+r[p+Vn]+r[p-1]+r[p+1]+r[p-Ka]+r[p+Ka])*.161)}for(let h=0;h<Eo;h++){let d=i[h],u=r[h];t[h*4]=Za(255,bh(0,(.22+d*.81+u*.159)*120)),t[h*4+1]=Za(255,(.23+d*.805)*120),t[h*4+2]=Za(255,bh(0,(.28+d*.77-u*.195)*120)),t[h*4+3]=e[h]?0:255}let c=new oo(t,Vn,Ss,fr);c.minFilter=c.magFilter=mn,c.needsUpdate=!0;let l=new Set;return s.group.traverse(h=>{let d=h.material;if(!d||l.has(d)||!d.isMeshStandardMaterial&&!d.isMeshLambertMaterial)return;l.add(d);let u=d.onBeforeCompile,f=d.customProgramCacheKey();d.customProgramCacheKey=()=>f+"foundry_volume_2",d.onBeforeCompile=(p,x)=>{u.call(d,p,x),p.uniforms.rfBounce={value:c},p.fragmentShader=`uniform highp sampler3D rfBounce;
`+p.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    vec3 rfOrigin=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
    vec3 rfN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 rfVolume=(rfOrigin+vec3(25.,0.,18.)+rfN*.29)/vec3(50.,12.,36.);
    vec4 rfCell=texture(rfBounce,rfVolume);
    vec3 rfIndirect=mix(vec3(.68),rfCell.rgb*2.125,smoothstep(.1,.88,rfCell.a));
    reflectedLight.indirectDiffuse*=rfIndirect;
    reflectedLight.indirectSpecular*=sqrt(rfIndirect);
   `)}}),c}var _b=`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Sh=`
 float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`,bb=Sh+`
 uniform sampler2D lit,history;
 uniform float adapt,dt;
 void main(){
  float mean=0.;
  for(int i=0;i<9;i++)for(int j=0;j<6;j++){
   vec2 p=vec2(float(i)/9.,float(j)/6.)*.7+vec2(.178,.2);
   mean+=log(clamp(lum(texture2D(lit,p).rgb),.008,1.));
  }
  float prev=texture2D(history,vec2(.5)).r;
  float target=mix(1.,clamp(pow(.168/exp(mean/54.),.39),.64,2.1),adapt);
  float gain=prev<.1?target:mix(prev,target,1.-exp(-dt*(prev>target?4.2:1.45)));
  gl_FragColor=vec4(vec3(gain),1.);
 }`,wb=Sh+`
 #include <packing>
 varying vec2 v;
 uniform sampler2D lit,zbuf,shadowTex;
 uniform vec2 pixel;
 uniform float ao,volume,reflects;
 uniform mat4 shadowM,camWorld,proj,invProj;
 uniform vec3 sun;
 vec3 readView(vec2 p){
  vec4 q=invProj*vec4(p*2.-1.,2.*texture2D(zbuf,p).x-1.,1.);
  return q.xyz/q.w;
 }
 void main(){
  vec3 c=texture2D(lit,v).rgb;
  vec3 p=readView(v);
  vec3 w=(camWorld*vec4(p,1.)).xyz;
  vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
  vec3 nw=mat3(camWorld)*norm;
  float noise=hash(floor(v/pixel));
  float scattering=0.;
  if(volume>0.){
   vec3 origin=camWorld[3].xyz,ray=w-origin;
   float len=min(34.,length(ray));
   float n=volume==1.?9.:volume==2.?16.:26.;
   vec3 start=(shadowM*vec4(origin,1.)).xyz,stepS=(shadowM*vec4(normalize(ray)*len/n,0.)).xyz;
   float light=0.;
   for(int i=0;i<26;i++){
    if(float(i)>=n)break;
    vec3 a=start+(float(i)+noise)*stepS;
    if(any(greaterThan(abs(a-.5),vec3(.498))))continue;
    light+=step(a.z,unpackRGBAToDepth(texture2D(shadowTex,a.xy)));
   }
   scattering=(light/n)*(.012+.043*pow(max(dot(sun,normalize(ray)),0.),3.))*len*.18;
  }
  gl_FragColor=vec4(scattering,min(1.,-p.z/48.),0.,1.);
 }`,Mb=Sh+`
 uniform sampler2D mistTex;
 #include <packing>
 varying vec2 v;
 uniform sampler2D lit,zbuf,shadowTex;
 uniform vec2 pixel;
 uniform float ao,volume,reflects;
 uniform mat4 shadowM,camWorld,proj,invProj;
 uniform vec3 sun;
 vec3 readView(vec2 p){
  vec4 q=invProj*vec4(p*2.-1.,2.*texture2D(zbuf,p).x-1.,1.);
  return q.xyz/q.w;
 }
 void main(){
  vec3 c=texture2D(lit,v).rgb;
  vec3 p=readView(v);
  vec3 w=(camWorld*vec4(p,1.)).xyz;
  vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
  vec3 nw=mat3(camWorld)*norm;
  float noise=hash(floor(v/pixel));
  if(ao>0.0&&p.z> -45.){
   float occ=0.;
   float samples=ao==1.?5.:ao==2.?9.:14.;
   float radius=clamp(.24/-p.z,.004,.12);
   for(int i=0;i<14;i++){
    if(float(i)>=samples)break;
    float theta=float(i)*2.39996+noise*2.38;
    vec2 offset=vec2(cos(theta)*pixel.x/pixel.y,sin(theta))*radius*(float(i)+.75)/samples;
    vec3 delta=readView(v+offset)-p;
    float d2=dot(delta,delta)+.00001;
    occ+=max(0.,dot(norm,delta)*inversesqrt(d2)-.115)*(1.-smoothstep(.01,.42,d2));
   }
   c*=max(.48,1.-1.78*occ/samples);
  }
  if(reflects>1.5&&nw.y>.94&&p.z> -23.&&w.y<3.45){
   vec3 ray=reflect(normalize(p),norm);
   float t=.085;float fres=pow(clamp(1.+dot(norm,normalize(p)),0.,1.),3.);
   for(int j=0;j<22;j++){
    if(reflects==2.&&j>=12)break;
    vec3 q=p+t*ray;
    vec4 clip=proj*vec4(q,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    if(clip.w<.05||any(greaterThan(abs(uv-.5),vec2(.497))))break;
    float dist=readView(uv).z-q.z;
    if(dist>=.005&&dist<min(.4,.05+.12*t)){
     float fade=1.-smoothstep(.36,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
     vec3 refl=texture2D(lit,uv).rgb;
     c=mix(c,min(refl,vec3(2.)),(.007+fres*.092)*fade);
     break;
    }
    t=t*1.22+.074;
   }
  }
  if(volume>0.){
   float sum=0.,weight=0.;
   float eyeDepth=min(1.,-p.z/48.);
   for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
    vec2 s=texture2D(mistTex,v+vec2(a,b)*pixel*3.).rg;
    float f=1./(1.+abs(s.y-eyeDepth)*38.);
    sum+=s.x*f;weight+=f;
   }
   c+=vec3(1.,.88,.69)*sum/max(.001,weight);
  }
  gl_FragColor=vec4(c,1.);
 }`,Sb=Sh+`
 varying vec2 v;
 uniform sampler2D beauty,gear,gearZ,zbuf,expTex;
 uniform float cavity;
 uniform vec2 pixel,motion;
 uniform float time,hasGear,distor,chroma,grain,vignette,bloom,blur,dof,grading,tone,sharpen,aa,bicubic,exposure,flare;
 vec3 sampleC(vec2 p){
  vec3 col=texture2D(beauty,p).rgb;
  if(hasGear>.5){
   vec4 arm=texture2D(gear,p);
   col=col*(1.-arm.a)+arm.rgb;
  }
  return col;
 }
 vec3 cubic(vec2 uv){
  vec2 a=uv/pixel-.5, f=fract(a), b=f*f, c=b*f;
  vec2 w0=(-c+3.*b-3.*f+1.)/6.,w1=(3.*c-6.*b+4.)/6.,w2=(-3.*c+3.*b+3.*f+1.)/6.,w3=c/6.;
  vec2 l=w0+w1,h=w2+w3;
  vec2 t=floor(a)+.5, p=(t-1.+w1/l)*pixel, q=(t+1.+w3/h)*pixel;
  return mix(mix(sampleC(p),sampleC(vec2(q.x,p.y)),h.x),mix(sampleC(vec2(p.x,q.y)),sampleC(q),h.x),h.y);
 }
 vec3 film(vec3 c){
  if(tone==0.)return c/(1.+c);
  if(tone==1.){
   vec3 n=max(vec3(0.),c-.003);
   return clamp((n*(1.85*n+.154))/(n*(1.8*n+.84)+.205),0.,1.);
  }
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 }
 void main(){
  vec2 pos=2.*v-1.;
  float r2=dot(pos,pos);
  vec2 uv=.5+.5*pos*(1.+distor*(r2-2.02)*.107);
  vec2 u=pixel*vec2(1.,0.),w=pixel*vec2(0.,1.);
  vec3 c=bicubic>0.?cubic(uv):sampleC(uv);
  if(sharpen>0.||aa>.5){
   vec3 n=sampleC(uv+w),s=sampleC(uv-w),e=sampleC(uv+u),l=sampleC(uv-u);
   vec3 avg=(n+s+e+l)*.25;
   float range=max(abs(lum(n-s)),abs(lum(e-l)));
   float factor=smoothstep(.08,.45,range/(lum(c)+.145))*aa;
   vec2 edge=vec2(lum(n-s),lum(l-e));
   edge*=inversesqrt(.0001+dot(edge,edge))*.65;
   vec3 smoothed=(sampleC(uv+pixel*edge)+sampleC(uv-pixel*edge))*.5;
   c=mix(c+clamp(c-avg,vec3(-.1),vec3(.1))*sharpen*1.7,smoothed,.72*factor);
  }
  if(distor>.01&&r2>.78){
   vec2 v2=pos*pixel*(1.+distor*2.)*smoothstep(.78,1.95,r2);
   vec3 soft=sampleC(uv-v2)+sampleC(uv+v2)+sampleC(uv-2.*v2)+sampleC(uv+2.*v2);
   c=mix(c,soft*.25,distor*smoothstep(.78,1.77,r2));
  }
  if(chroma>0.){
   vec2 delta=pos*r2*chroma*.0035;
   c.r+=.84*(sampleC(uv+delta).r-sampleC(uv).r);c.b+=.84*(sampleC(uv-delta).b-sampleC(uv).b);
  }
  // Optional, same-frame background blur. Never smear the hands or the
  // center of the image. The footprint is limited in screen pixels.
  float coverage=hasGear>.5?texture2D(gear,uv).a:0.;
  if(blur>0.&&r2>.05&&coverage<.99&&dot(motion,motion)>.00000001){
   vec2 stepUV=motion*blur*.16667;
   vec3 sum=c*4.;
   for(int i=1;i<=3;i++){
    vec2 ofs=float(i)*stepUV;
    sum+=(4.-float(i))*(texture2D(beauty,uv-ofs).rgb+texture2D(beauty,uv+ofs).rgb);
   }
   c=mix(c,sum/16.,(1.-coverage)*smoothstep(.05,.69,r2));
  }
  if(coverage>.5&&cavity>.5){
   // Short-range contact occlusion where fingers meet the shell and
   // between raised details. View depth follows the camera's near plane.
   float z0=texture2D(gearZ,uv).r;
   float strength=0.;
   float span=clamp(.034/max(.0001,1.-z0),.1,1.);
   vec2 kernel=vec2(pixel.x/pixel.y,1.)*.0026/span;
   for(int j=0;j<6;j++){
    float theta=float(j)*2.39996;
    vec2 off=vec2(cos(theta),sin(theta))*kernel*(.32+.2*float(j));
    float z1=texture2D(gearZ,uv+off).r;
    float z2=texture2D(gearZ,uv-off).r;
    vec2 delta=clamp((z0-vec2(z1,z2))*span*span/.034,vec2(-.12),vec2(.12));
    vec2 amount=smoothstep(vec2(.00045),vec2(.004),delta)*(1.-smoothstep(vec2(.022),vec2(.063),delta));
    float concave=smoothstep(.0003,.004,delta.x+delta.y);
    strength+=concave*max(amount.x,amount.y);
   }
   c*=1.-strength*.078;
  }
  if(dof>0.&&coverage<.5){
   float z=texture2D(zbuf,uv).r,focus=texture2D(zbuf,vec2(.5)).r;
   float coc=min(1.,abs(focus-z)*170.)*dof;
   vec3 blurred=vec3(0.);
   for(int i=0;i<6;i++){
    float a=float(i)*1.0472;
    blurred+=sampleC(uv+vec2(cos(a),sin(a))*pixel*coc*5.);
   }
   c=mix(c,blurred/6.,min(.87,coc*2.));
  }
  if(bloom>0.){
   vec3 glow=vec3(0.);
   for(int i=0;i<8;i++){
    float theta=float(i)*2.39996;
    vec2 d=vec2(cos(theta),sin(theta))*pixel*(2.+float(i)*1.72);
    vec3 glowC=sampleC(uv+d);
    glow+=max(vec3(0.),min(vec3(4.),glowC)-.9);
   }
   c+=glow*.049*bloom;
  }
  c=film(max(c,vec3(0.))*texture2D(expTex,vec2(.5)).r*exposure);
  float l=lum(c);
  c=mix(c,vec3(l),grading*.26);
  c+=grading*(vec3(-.008,.001,.008)*(1.-l)+vec3(.028,.008,-.018)*l);
  c+=vec3(1.,.59,.23)*flare*.13;
  c*=1.-vignette*smoothstep(.55,2.05,r2)*.69;
  c*=1.-smoothstep(1.42,1.89,r2)*min(1.,vignette*1.34);
  c+=vec3(.002,.003,.004);
  float noise=hash(gl_FragCoord.xy+fract(time)*136.);
  c+=(noise-.5)*.055*grain*(.29+sqrt(max(0.,l)));
  gl_FragColor=vec4(max(vec3(0.),c),1.);
  #include <colorspace_fragment>
 }`;function wh(s,t){let e={};for(let r of t.split(" "))e[r]={value:0};let n=new gn({uniforms:e,vertexShader:_b,fragmentShader:s,depthTest:!1,depthWrite:!1}),i=new Fe(new On(2,2),n);return i.frustumCulled=!1,{quad:i,set(r){for(let[o,a]of Object.entries(r))e[o].value=a}}}var Mh=class{constructor(t){this.r=t,this.hdr=!!t.extensions.has("EXT_color_buffer_float");let e=(n=!1,i=!1)=>new Kn(i?1:2,i?1:2,{depthBuffer:n,type:this.hdr?Ii:vn});this.main=e(!0),this.main.depthTexture=new vs(2,2,fi),this.hands=e(!0),this.hands.depthTexture=new vs(2,2,fi),this.beauty=e(),this.m1=e(!1,!0),this.m2=e(!1,!0),this.cam=new rr(-1,1,1,-1,.01,1),this.measure=wh(bb,"lit history adapt dt"),this.scatter=e(),this.mist=wh(wb,"zbuf shadowTex pixel volume shadowM camWorld invProj sun"),this.shade=wh(Mb,"mistTex lit zbuf shadowTex pixel ao volume reflects shadowM camWorld proj invProj sun"),this.out=wh(Sb,"beauty gear gearZ cavity zbuf expTex pixel motion time hasGear distor chroma grain vignette bloom blur dof grading tone sharpen aa bicubic exposure flare"),this.pixel=new yt,this.motion=new yt,this.sun=new V(-.46,.82,-.32).normalize()}samples(t){let e=this.r.getContext(),n=this.ms??(this.ms=e.getInternalformatParameter(e.RENDERBUFFER,this.hdr?e.RGBA16F:e.RGBA8,e.SAMPLES)),i=t&&n.includes(4)?4:0;for(let r of[this.main,this.hands])r.samples!==i&&(r.dispose(),r.samples=i)}size(t,e){this.width=t,this.height=e,this.scatter.setSize(Math.ceil(t/3),Math.ceil(e/3)),this.pixel.set(1/t,1/e);for(let n of[this.main,this.beauty,this.hands])n.setSize(t,e)}render(t,e,n,i,r,o,a,c){let l=this.r;e.layers.set(0),l.setRenderTarget(this.main),l.render(t,e);let h=n.shadow,d=(x,g,m)=>{x.set(m),l.setRenderTarget(g),l.render(x.quad,this.cam)};d(this.measure,this.m2,{lit:this.main.texture,history:this.m1.texture,adapt:+i.adaptation,dt:r});let u=i.ao||i.reflections>=2||i.volume&&i.shadows;if(i.volume&&i.shadows&&h.map&&d(this.mist,this.scatter,{zbuf:this.main.depthTexture,shadowTex:h.map.texture,pixel:this.pixel,volume:i.volume,shadowM:h.matrix,camWorld:e.matrixWorld,invProj:e.projectionMatrixInverse,sun:this.sun}),u&&d(this.shade,this.beauty,{mistTex:this.scatter.texture,lit:this.main.texture,zbuf:this.main.depthTexture,shadowTex:h.map?.texture||this.main.texture,pixel:this.pixel,ao:i.ao,volume:h.map&&i.shadows?i.volume:0,reflects:i.reflections,shadowM:h.matrix,camWorld:e.matrixWorld,proj:e.projectionMatrix,invProj:e.projectionMatrixInverse,sun:this.sun}),a){let x=t.background,g=t.fog,m=l.shadowMap.autoUpdate;l.shadowMap.autoUpdate=!1,t.background=null,t.fog=null,e.layers.set(1),l.setRenderTarget(this.hands),l.setClearColor(0,0),l.render(t,e),t.background=x,t.fog=g,e.layers.set(0),l.shadowMap.autoUpdate=m}let f=i.reduced?.12:1;if(this.motion.set(0,0),a&&i.blur&&!i.reduced){let x=this.height*.5*e.projectionMatrix.elements[5];this.motion.set(o.turnX||0,o.turnY||0).multiplyScalar(x),this.motion.clampLength(0,Math.min(16,this.height*.013)).multiply(this.pixel)}d(this.out,null,{beauty:u?this.beauty.texture:this.main.texture,gear:this.hands.texture,gearZ:this.hands.depthTexture,cavity:i.ao,zbuf:this.main.depthTexture,expTex:this.m2.texture,pixel:this.pixel,motion:this.motion,time:performance.now()*.001,hasGear:+a,distor:i.distortion*.01*f,chroma:i.chroma*.01,grain:i.grain*.01,vignette:i.vignette*.01,bloom:i.bloom*.01,blur:i.blur*.01*f,dof:i.dof*.01,grading:i.grade*.01,tone:["Neutral","Filmic","ACES"].indexOf(i.tone),sharpen:i.sharp*.01,aa:+i.aa,bicubic:+(i.upsample==="Bicubic"&&this.width<l.domElement.width),exposure:i.exposure*.01,flare:i.safe?0:c});let p=this.m1;this.m1=this.m2,this.m2=p}};var Tb=["concrete","plaster","wood","metal","gravel","tiles"],Eb=["map","normalMap","roughnessMap"],Th=class{constructor(){this.textures={},this.items=[];for(let t of Tb){let e=this.textures[t]={};for(let n=0;n<3;n++){let i=new Ge;i.name=t+["","-n","-ard"][n],i.colorSpace=n===0?xe:pi,i.wrapS=i.wrapT=Ai,e[Eb[n]]=i,this.items.push(i)}e.aoMap=e.displacementMap=e.roughnessMap}this.detail={value:0}}async load(t){let e=0;await Promise.all(this.items.map(async n=>{let i=new Image;i.src="assets/"+n.name+".webp",await i.decode(),n.userData.source=i,t(++e/this.items.length)}))}apply(t,e){for(let n of this.items){let i=n.userData.source,r=Math.min(t.aniso,e.capabilities.getMaxAnisotropy());if(n.image?.width===t.texture&&n.anisotropy===r)continue;let o=i;if(t.texture<i.width){o=document.createElement("canvas"),o.width=o.height=t.texture;let a=o.getContext("2d");a.imageSmoothingQuality="high",a.drawImage(i,0,0,t.texture,t.texture)}n.image&&n.image.width!==o.width&&n.dispose(),n.image=o,n.anisotropy=r,n.needsUpdate=!0}this.detail.value=t.geometry}enhance(t){let e=new Set;t.traverse(n=>{if(n.material)for(let i of Array.isArray(n.material)?n.material:[n.material]){if(e.has(i)||!i.isMeshStandardMaterial||!i.map||!i.normalMap||!i.roughnessMap||!this.items.includes(i.roughnessMap))continue;e.add(i);let r=i.onBeforeCompile,o=i.customProgramCacheKey();i.customProgramCacheKey=()=>o+"rawRelief3",i.onBeforeCompile=(a,c)=>{r.call(i,a,c),a.uniforms.rfLod=this.detail;let l=Qt,h=(d,u)=>l[d].split(u).join("rfUV");a.fragmentShader=`uniform float rfLod;
`+a.fragmentShader.replace("#include <map_fragment>",`
       vec2 rfUV=vMapUv;
       vec2 rdx=dFdx(vMapUv),rdy=dFdy(vMapUv);
       vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
       float facing=dot(normalize(vViewPosition),normalize(vNormal));
       if(rfLod>2.5&&vViewPosition.z<10.0&&abs(facing)>.18){
        vec3 U=normalize(px*rdy.y-py*rdx.y),V=normalize(py*rdx.x-px*rdy.x);
        vec3 E=normalize(vViewPosition);
        vec2 offset=vec2(dot(E,U),dot(E,V))*sign(rdx.x*rdy.y-rdx.y*rdy.x);
        offset*=.006*(1.-smoothstep(5.,10.,vViewPosition.z))/(.22+abs(facing));
        vec2 at=rfUV+offset*.5;
        float v=0.0,prevH=0.0;
        for(int i=0;i<10;i++){
         float h=1.0-textureGrad(roughnessMap,at,rdx,rdy).b;
         if(v>=h){
          float w=(v-h)/max(.0001,v-h+prevH);
          at+=offset*.1*w;
          break;
         }
         prevH=h-v;at-=offset*.1;v+=.1;
        }
        rfUV=at;
       }
       `+h("map_fragment","vMapUv")).replace("#include <roughnessmap_fragment>",h("roughnessmap_fragment","vRoughnessMapUv")).replace("#include <aomap_fragment>",h("aomap_fragment","vAoMapUv")).replace("#include <normal_fragment_maps>",h("normal_fragment_maps","vNormalMapUv").replace("mapN.xy *= normalScale;",`
       mapN.xy*=normalScale*(rfLod<.5?.12:1.);
       if(rfLod>1.5&&vViewPosition.z<6.)mapN.xy+=(texture2D(normalMap,rfUV*5.71).xy-.5)*.34*(1.-smoothstep(2.,6.,vViewPosition.z));`))}}})}};var{sin:ts,cos:tf,min:Ts,max:pr,round:Ja}=Math,Eh=class{constructor(t,e){this.s=e,this.r=new vh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.r.info.autoReset=!1,this.r.outputColorSpace=xe,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Ua,this.scene=new ga,this.scene.background=new Yt(.99,1.28,1.61),this.scene.fog=new ma(8751502,.0095),this.cam=new Qe(74,1,.034,145),this.scene.add(this.cam),this.lens=new Mh(this.r),this.surfaces=new Th,this.dir=new V(-.46,.82,-.32).normalize(),this.sun=new xo(16772819,3.2),this.sun.castShadow=!0,this.sun.layers.enable(1),this.hemi=new za(14018559,11048057,1.25),this.hemi.layers.enable(1),this.rig=new xo(16773599,1.08),this.rig.position.set(-2,4,3),this.rig.layers.set(1),this.cam.add(this.rig,this.rig.target),this.scene.add(this.hemi,this.sun,this.sun.target),this.sun.shadow.normalBias=.027,this.sun.shadow.bias=-115e-6,this.sun.shadow.radius=2,this.ratio=1,this.shadowFactor=1,this.tick=0,this.hot=0,this.fpsSamples=[],this.motion={swayX:0,swayY:0,stride:0,pace:0,intensity:1},this.flash=new sr(16763513,0,6,2),this.flash.layers.enable(1),this.scene.add(this.flash),this.flashTime=0,this.resize()}async load(t,e){await this.surfaces.load(e),this.surfaces.apply(this.s,this.r);let n=this.map=t(this.surfaces.textures);this.scene.add(n.group),this.surfaces.enhance(n.group),this.irradiance=gm(n),this.locals=[],n.group.traverse(i=>{i.isPointLight&&this.locals.push(i)}),this.hero(0),this.apply(),this.capture()}capture(){if(this.probe&&(this.probe.dispose(),this.probe=null),!this.s.reflections){this.scene.environment=null;return}let t=[0,64,128,256][this.s.reflections];this.probe=new co(t,{type:this.lens.hdr?Ii:vn,generateMipmaps:!0,minFilter:Qn});let e=new ao(.1,110,this.probe);e.position.set(0,2.9,0);let n=this.r.shadowMap.enabled;this.r.shadowMap.enabled=!1,this.scene.environment=null,e.update(this.r,this.scene),this.r.shadowMap.enabled=n;let i=this.prefilter??(this.prefilter=new So(this.r)),r=this.probe;this.probe=i.fromCubemap(r.texture),this.probe.sourceResolution=t,r.dispose(),this.scene.environment=this.probe.texture,this.r.shadowMap.needsUpdate=!0}resize(){let{r:t,s:e,cam:n}=this,i=innerWidth/innerHeight,r=Ts(innerHeight*devicePixelRatio,e.size==="Native"?2160:e.size);t.setSize(Ja(r*i),Ja(r),!1),n.aspect=i,n.updateProjectionMatrix(),this.setScale()}setScale(){let{width:t,height:e}=this.r.domElement,n=Ts(1.5,this.s.scale*.01*this.ratio,Math.sqrt(96e5/(t*e)));this.lens.samples(this.s.aa&&this.s.geometry>=2&&this.ratio>.86&&t*e*n*n<48e5),this.lens.size(pr(2,Ja(t*n)),pr(2,Ja(e*n)))}shadow(){let{sun:t,s:e,cam:n}=this,i=t.shadow,r=Ts(this.r.capabilities.maxTextureSize,Ja(e.sizeShadow*this.shadowFactor));i.mapSize.x!==r&&(i.map?.dispose(),i.map=null,i.mapSize.set(r,r));let o=e.shadowDistance;Object.assign(i.camera,{near:.4,far:150,left:-o,right:o,top:o,bottom:-o}),i.camera.updateProjectionMatrix();let a=pr(0,1-o/34);t.target.position.set(Math.round(n.position.x*a),2,Math.round(n.position.z*a)),t.position.copy(t.target.position).addScaledVector(this.dir,72),this.r.shadowMap.needsUpdate=!0}apply(){let{s:t,r:e}=this;this.ratio=1,this.shadowFactor=1,this.hot=0,this.fpsSamples=[],this.resize(),this.surfaces.apply(t,e),e.shadowMap.enabled=t.shadows>0;let n=t.shadows===1?vd:t.shadows===3?Ba:Ua;n!==e.shadowMap.type&&(e.shadowMap.type=n,this.scene.traverse(i=>{if(i.material)for(let r of Array.isArray(i.material)?i.material:[i.material])r.needsUpdate=!0})),this.shadow(),this.hemi.intensity=t.lighting===0?1.55:.97,this.sun.intensity=t.shadows?4.43:1.24,this.locals?.forEach((i,r)=>i.visible=r<t.lighting),this.scene.environmentIntensity=[0,.3,.37,.41][t.reflections],this.map&&(this.map.update(this.cam,t,0),(this.probe?.sourceResolution||0)!==[0,64,128,256][t.reflections]&&this.initialized&&this.capture(),this.scene.environment=t.reflections?this.probe?.texture:null)}async warm(t=this.view){this.view=t;let{r:e,scene:n,cam:i,lens:r}=this,o=d=>e.compileAsync?e.compileAsync(d,i,n):Promise.resolve(e.compile(d,i,n)),a=n.fog,c=e.getRenderTarget(),l,h;try{e.setRenderTarget(r.main),l=o(n),t&&(i.layers.set(1),n.fog=null,e.setRenderTarget(r.hands),h=o(t))}finally{i.layers.set(0),n.fog=a,e.setRenderTarget(c)}await Promise.all([l,h]),this.initialized=!0}adapt(t){let e=this.s;if(!e.dynamic&&!e.autoShadow||t<=0||t>260)return;let n=1e3/Ts(e.target,typeof e.limitFPS=="number"?e.limitFPS:999);if(this.fpsSamples.push(t),this.fpsSamples.length<56)return;let i=this.fpsSamples.sort((a,c)=>a-c),r=i[28],o=i[48];this.fpsSamples=[],r>n*1.22||o>n*1.6?this.hot++:r<n*1.025&&o<n*1.16?this.hot--:this.hot=0,this.hot>=2&&(e.dynamic&&this.ratio>.61?(this.ratio=pr(.6,this.ratio-.1),this.setScale()):e.autoShadow&&e.sizeShadow>1024&&this.shadowFactor===1&&(this.shadowFactor=.5,this.shadow()),this.hot=0),this.hot<=-4&&(e.dynamic&&this.ratio<.99?(this.ratio=Ts(1,this.ratio+.05),this.setScale()):e.autoShadow&&this.shadowFactor===.5&&r<n*.8&&(this.shadowFactor=1,this.shadow()),this.hot=0)}hero(t,e=!1){let n=this.map.hero,i=this.cam;i.position.set(n.x,n.y+.025*ts(t*.7),n.z),i.rotation.set(n.pitch+.019*ts(t*.28),n.yaw+(e?.92:.085)*ts(t*(e?.85:.12)),.003,"YXZ"),i.fov=e?this.s.fov:i.aspect<1?79:64,i.updateProjectionMatrix(),this.motion.swayX=this.motion.swayY=this.motion.turnX=this.motion.turnY=0}follow(t,e,n=!1,i=0,r=t){let o=this.motion,a=this.cam,c=this.s,l=(b,M,T)=>n?M:Ya.lerp(b,M,1-Math.exp(-e*T)),{yaw:h,pitch:d}=r;(n||this.yaw==null)&&(this.yaw=h,this.pitch=d,o.swayX=o.swayY=0);let u=(c.reduced?.13:1)*(1-c.stabilizer*.007),f=Math.hypot(t.vx,t.vz);o.intensity=(c.reduced?.18:1)*c.sway*.01,o.pace=l(o.pace,t.grounded?Ts(1,f/5.5):0,10),o.stride+=e*Ts(f*2.15+2,16);let p=h-this.yaw,x=d-this.pitch;this.yaw=h,this.pitch=d;let g=e>.055||c.reduced||t.dead?0:Ts(.46,.004/pr(.001,e))*(1-.92*t.aim);o.turnX=p*tf(d)*g,o.turnY=-x*g,o.swayX=l(o.swayX,Ya.clamp(p/pr(e,.001)*.013,-.055,.055),30),o.swayY=l(o.swayY,Ya.clamp(x/pr(e,.001)*.012,-.05,.05),30);let m=tf(h)*t.vx-ts(h)*t.vz,v=c.bob*.01*u*(1-t.aim*.78),_=.044*o.pace*ts(o.stride)*v,w=.0035*ts(performance.now()*.0019)*u*(1-.87*t.aim);o.eye=l(o.eye??t.eye,t.eye,26),a.position.set(t.x+tf(h)*_+t.vx*i,t.y+o.eye+w+.039*ts(2*o.stride)*v*o.pace-.056*t.land*u,t.z-ts(h)*_+t.vz*i);let E=a.position.y<3.4&&(Math.abs(t.x)>17||t.z>11.5||t.z<-8.5);this.rig.intensity=l(this.rig.intensity,E?.41:1.08,5),this.rig.color.setHex(E?13493234:16773599);let y=(-.006*m+.019*ts(o.stride)*o.pace)*u*c.roll*.01*(1-.8*t.aim);a.rotation.set(d+.008*t.kick*u-.016*t.land*u,h,y,"YXZ"),a.fov=l(a.fov,c.fov-17*t.aim+4*t.sprint*u,12),a.updateProjectionMatrix()}pulse(t){!this.s.lighting||this.s.safe||(this.flashTime=1,this.flash.position.copy(t))}render(t,e){let{s:n,r:i,scene:r,cam:o,sun:a}=this;this.flashTime*=Math.exp(-t*32),this.flash.intensity=this.flashTime*2.7*n.lighting,this.map.update(o,n,t),this.tick++,i.info.reset(),i.shadowMap.autoUpdate=!1,n.shadows&&this.tick%[1,5,2,1][n.shadows]===0&&(n.shadowDistance<34&&this.shadow(),i.shadowMap.needsUpdate=!0),this.lens.render(r,o,a,n,t,this.motion,e,this.flashTime)}};function xm(){if(typeof document>"u")return{};let s=4711,t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function e(c,l,h,d){let u=document.createElement("canvas");u.width=l,u.height=h;let f=u.getContext("2d");d(f,l,h);let p=new di(u);return p.name=c,p.anisotropy=4,p.wrapS=p.wrapT=Ai,p.colorSpace=xe,p}function n(c,l,h){return c+(l-c)*h*h*(3-2*h)}function i(c,l,h){let d=c.createImageData(l,h),u=d.data,f=[7,13,29,67].map(p=>({n:p,a:Array.from({length:p*p},()=>t()-.5)}));for(let p=0;p<h;p++)for(let x=0;x<l;x++){let g=(x+p*l)*4,m=0;for(let{n:w,a:E}of f){let y=x*w/l,b=p*w/h,M=y|0,T=b|0,S=(M+1)%w,A=(T+1)%w,I=n(E[M+T*w],E[S+T*w],y-M),C=n(E[M+A*w],E[S+A*w],y-M);m+=n(I,C,b-T)}let v=t()>.97?t()*87:0,_=Math.min(255,241+m*21+(t()-.5)*33-v);u[g]=_,u[g+1]=_,u[g+2]=_,u[g+3]=255}c.putImageData(d,0,0);for(let p=0;p<1760;p++){let x=t()*l,g=t()*h,m=t()<.45,v=t()**7;c.strokeStyle=m?"#fffff59f":"#150f0a4d",c.lineWidth=.4+1.7*t(),c.beginPath(),c.moveTo(x,g),c.lineTo(x+1+v*37,g+1+(t()-.5)*v*26),c.stroke()}}let r=e("Flecked paint",512,512,i),o=e("Spiral drainage pipe",256,256,(c,l,h)=>{i(c,l,h);for(let d=0;d<16;d++)c.fillStyle="#251b1291",c.fillRect(0,d*16,l,4),c.fillStyle="#ffffffad",c.fillRect(0,d*16+4,l,2),c.fillStyle="#39241734",c.fillRect(0,d*16+14,l,2)}),a=e("Off-road tread",512,256,(c,l,h)=>{i(c,l,h);for(let d=0;d<32;d++)for(let u=0;u<6;u++){let f=d*16,p=39+u*30,x=u<3?9:-9;c.strokeStyle="#100f0b91",c.lineWidth=4,c.beginPath(),c.moveTo(f,p),c.lineTo(f+x,p+30),c.stroke()}for(let d of[19,40,96,159,215,236])c.fillStyle="#140c037d",c.fillRect(0,d,l,6),c.fillStyle="#ffffffdc",c.fillRect(0,d+6,l,3)});return{wear:r,hose:o,tread:a}}var Ah=Math.PI*2;function ym(s){let t=typeof document>"u"?{}:document.createElement("canvas"),e=768,n=384;t.width=e*4,t.height=n*8;let i=t.getContext?.("2d")||new Proxy({measureText(){return{width:360}}},{get:(E,y)=>E[y]||(()=>({addColorStop(){}}))}),r=new Map;function o(E,y){let b=r.size,M=b%4*e,T=Math.floor(b/4)*n;r.set(E,[(M+3)/t.width,1-(T+n-3)/t.height,(e-6)/t.width,(n-6)/t.height]),i.save(),i.translate(M,T),i.beginPath(),i.rect(0,0,e,n),i.clip(),y(),i.restore()}function a(E,y,b,M,T){i.fillStyle=T,i.fillRect(E,y,b,M)}function c(E,y,b=0){i.beginPath();for(let M=0;M<E.length;M+=2)i.lineTo(E[M],E[M+1]);b?(i.strokeStyle=y,i.lineWidth=b,i.stroke()):(i.fillStyle=y,i.fill())}function l(E,y,b,M,T){i.beginPath(),i.fillStyle=T,i.ellipse(E,y,b,M,0,0,Ah),i.fill()}function h(E,y,b,M,T,S,A="900 100px Arial",I=0){i.save(),i.font=A,i.fillStyle=S,i.textAlign="center",i.textBaseline="middle",i.translate(y,b),i.transform(M/i.measureText(E).width,0,-I*T/100,T/100,0,0),i.fillText(E,0,0),i.restore()}let d="#f1e6c9",u="#eabe4e",f="#973519",p="#1d3035",x="#236372",g="#121c1e",m="#b0472d",v=(E,y,b,M,T,S)=>{for(let A=0;A<T;A++)for(let I=0;I<S;I++)a(E+I*b/S,y+A*M/T,b/S+1,M/T+1,(I+A)%2?g:d)};function _(E=1){i.save();for(let y=0;y<14400*E;y++){let b=s()*e,M=s()*n,T=Math.pow(s(),16);i.globalAlpha=.04+.17*s(),a(b,M,.7+s()*3,.7+s()*3+15*T,s()<.7?"#362118":"#cbb19c")}i.globalCompositeOperation="destination-out";for(let y=0;y<1700*E;y++)i.globalAlpha=.3+.6*s(),a(s()*e,s()*n,.5+s()*2,.5+Math.pow(s(),7)*14,g);i.restore()}o("mast",()=>{a(0,0,e,n,p),a(0,0,e,28,u),a(0,356,e,28,u),v(0,36,102,312,6,2),h("FOUNDRY",425,155,578,208,d,"900 100px Arial",.17),h("R A C E W A Y   / /   1 9 8 4",410,291,544,63,u),_()});for(let[E,y,b,M,T]of[["vortex","VORTEX",d,"#26446a","M O D E L    S P O R T S"],["bolt","BOLT",d,f,"RACING   / /   SYSTEMS"],["track","DIRT  SERIES",g,u,"F   O   U   N   D   R   Y"],["logo","F / R",u,p,"F O U N D R Y"]])o(E,()=>{a(0,0,e,n,M);for(let S=0;S<5;S++)c([S*157-100,397,S*157,0,S*157+58,0,S*157-42,397],"#eeeeee10");a(55,251,645,8,b),h(y,390,166,629,229,b,"900 100px Arial",.22),h(T,376,310,570,68,b),_(.8)});for(let[E,y,b]of[["store","02","STORES"],["pit","03","PIT LANE"],["office","01","TIMING"],["service","04","SERVICE"],["exit","\u2197","EXIT"]])o(E,()=>{a(0,0,e,n,E==="exit"?"#276458":p),a(0,0,204,n,E==="exit"?d:u),h(y,102,200,156,204,p),h(b,484,199,461,173,d),_(.7)});o("warning",()=>{a(0,0,e,n,u);for(let E=-3;E<9;E++)c([E*160+35,0,E*160-98,384,E*160-15,384,E*160+118,0],g);_()}),o("flag",()=>{v(0,0,e,n,6,12),_(.75)}),o("paper",()=>{a(0,0,e,n,d),h("PLEASE RETURN TRANSPONDERS",382,47,710,56,g),a(30,96,710,8,f);for(let E=0;E<8;E++)for(let y=0;y<2;y++)a(40+y*370,127+E*24,260+s()*55,6,"#442e23b0");h("FOUNDRY     /     SERVICE      -      1984",372,348,581,33,f),_(.65)}),o("poster",()=>{a(0,0,e,n,d),a(0,0,e,103,m),v(0,102,765,216,4,15);for(let E=0;E<4;E++)c([236+E*74,102,126+E*74,318,351+E*74,318,462+E*74,102],E%2?u:p);h("ENDURANCE",384,63,700,102,d,"900 100px Arial",.15),h("07",385,226,192,245,d,"900 100px Arial",.15),h("F I N A L    2 0 0 6",386,360,670,60,g),i.globalCompositeOperation="destination-out";for(let E=0;E<100;E++)a(E*8,0,9,s()*7,g),a(E*8,n-s()*20-45*Math.sin(E*.2),9,75,g);i.globalCompositeOperation="source-over",_(1.34)}),o("lane",()=>{h("P I T    E N T R Y",383,82,665,125,d),c([90,215,518,215,518,155,685,249,518,350,518,286,90,286],d),_(2.5)}),o("arrows",()=>{for(let E=0;E<4;E++){let y=E*175;c([y+28,26,y+126,26,y+228,183,y+126,355,y+28,355,y+122,183],u)}_(1.2)}),o("mural",()=>{i.lineJoin=i.lineCap="round";for(let b=0;b<1050;b++){let M=85+s()*508,T=78+s()*248,S=s()**3;l(M,T,S*11,S*11,[m,x,p,u][b%4]+"a9")}for(let b=0;b<17;b++){let M=b*Ah/17;i.save(),i.translate(408,199),i.rotate(M),c([-20,80,-16,155,16,155,20,80],g),c([-11,80,-8,148,8,148,11,80],u),i.restore()}l(408,199,140,140,g),l(408,199,125,125,m),l(408,199,113,113,g);let E=[[26,305,238,284,278,297,22,344],[31,149,169,235,303,238,46,192],[32,80,228,185,309,176,176,83],[484,277,589,315,731,199,613,343],[435,116,637,69,714,30,648,112],[452,127,618,116,743,65,571,199]];for(let b=0;b<E.length;b++)c(E[b],g,15),c(E[b],b%2?x:m);for(let b=0;b<14;b++){let M=b*13+226;i.beginPath(),i.moveTo(87,M-68),i.bezierCurveTo(280,M-185,254,M+43,467,M-39),i.bezierCurveTo(697,M-159,585,M+23,744,M-108),i.strokeStyle=b%3?[x,p,x,"#78c1b3",u,x,x][b%7]:g,i.lineWidth=9,i.stroke()}let y=[283,117,314,69,393,40,450,46,504,90,528,166,496,199,467,232,427,265,345,259,319,214,274,183,283,117];c(y,g,24),c(y,d),c([296,105,372,60,438,57,480,78,345,80],u),c([291,121,406,166,513,119,501,179,438,183,400,204,359,180,299,173],g),c([319,147,397,168,356,171],u),c([481,145,426,170,462,171],m);for(let b=0;b<4;b++)c([348+b*24,210,357+b*21,246],g,13);c([389,45,410,112,428,52],m),_(1.5)});for(let[E,y,b,M]of[["graffA","NOIZ!","#469683","#b85a42"],["graffB","VOID","#ab713f","#44798a"],["graffC","FREAK","#a96d74","#4f877b"]])o(E,()=>{i.save(),i.translate(362,177),i.transform(1,-.16,-.22,1,0,0),i.lineCap="round",i.lineJoin="round",i.font="900 160px Arial",i.textAlign="center";for(let T=0;T<130;T++){i.globalAlpha=.8;let S=(s()-.5)*643,A=(s()-.5)*203;l(S,A,s()*27,s()*39,T%3?M:b),a(S,A,1+s()**3*6,80*s(),s()>.48?b:M)}for(let[T,S,A]of[[M,66,0],[p,53,11],[d,34,0],[g,22,0]])i.strokeStyle=T,i.lineWidth=S,i.strokeText(y,A,55+A);i.fillStyle=b,i.fillText(y,0,55),c([-262,77,262,67,-13,106],g),i.restore(),_(2)});for(let E=0;E<2;E++)o("tag"+E,()=>{for(let y=0;y<11;y++){let b=y%3?"#241711b0":"#343e4e94";i.save(),i.translate(43+y*58+s()*90,155+65*s()),i.rotate(s()-.5),i.beginPath(),i.moveTo(50,-94),i.bezierCurveTo(-120+s()*150,-186,-95,108,49,-11),i.quadraticCurveTo(48,51,49+s()*65,153),i.lineWidth=5+7*s(),i.strokeStyle=b,i.stroke(),i.restore()}i.beginPath(),i.ellipse(359,181,340,96,-.22,0,Ah),i.strokeStyle="#151310b4",i.lineWidth=4,i.stroke(),_(.3)});for(let E=0;E<3;E++)o("stain"+E,()=>{for(let b=0;b<16;b++){let M=s()*690+42,T=s()*86+10,S=E===1?"#733417":"#241f18";for(let A=0;A<110;A++){let I=M+(s()-.5)*T,C=Math.pow(s(),2)*353;i.globalAlpha=.035+s()*.1,a(I,6,s()*4,C,S)}}let y=i.createLinearGradient(0,0,0,n);y.addColorStop(0,"#ffffff"),y.addColorStop(.13,"#ffffff"),y.addColorStop(.78,"#fff3"),y.addColorStop(1,"#fff0"),i.globalAlpha=1,i.globalCompositeOperation="destination-in",a(0,0,e,n,y)});for(let E=0;E<3;E++)o("crack"+E,()=>{let y=(b,M,T,S,A)=>{let I=S;for(;S-- >0;){let C=b,z=M;T+=(s()-.5)*1.12,b+=Math.cos(T)*16,M+=Math.sin(T)*16;let N=A*(S/I+.2);c([C+1,z+1,b+1,M+1],"#e4e3d9b0",N*1.65),c([C,z,b,M],"#241915ae",N),I>14&&s()<.19&&y(b,M,T+.92,9,N*.54)}};for(let b=0;b<5;b++)y(383,139,b*Ah/5,22+Math.floor(s()*9),2+s()*5)});o("wear",()=>{for(let E=0;E<4;E++){let y=(E-1.5)*172;for(let b=0;b<480;b++){let M=s()-.5,T=e/2+y+40*Math.sin(M*3),S=n/2+M*n*.91;a(T+s()*39-19,S,4+s()*11,s()*17,"#1612102e")}}}),o("grate",()=>{a(0,0,e,n,"#1b1f1d");for(let E=0;E<28;E++)for(let y=0;y<10;y++)a(E*28,y*39,7,39,"#484b47"),a(E*28,y*39,26,4,"#6e6e61");_(.35)}),o("drain",()=>{for(let E=0;E<32;E++){let y=104+s()*550,b=87+s()*220,M=i.createRadialGradient(y,b,0,y,b,76);M.addColorStop(0,"#29272149"),M.addColorStop(1,"#21181400"),a(y-80,b-80,160,160,M)}}),o("grid",()=>{i.strokeStyle="#273232d0",i.lineWidth=3;for(let E=-12;E<38;E++)c([E*30,0,E*30+360,384],"#252625",2),c([E*30,0,E*30-360,384],"#353333",2)});let w=new di(t);return w.colorSpace=xe,w.anisotropy=8,w.name="The Foundry \xB7 handpainted lettering and weathering",{map:w,labels:r}}var ye=Math.PI*2,De=(...s)=>new V(...s),Ch=(s,t,e)=>s+(t-s)*e,{min:Ab,max:FA,abs:vm,sin:mr,cos:gr,floor:DA}=Math,_m=De(0,1,0),bm=new Map;function wm(s){if(typeof s=="object")return s;let t=bm.get(s);return t||(t=new Yt(s),bm.set(s,t)),t}var Cb=(s,t)=>wm(s).clone().multiplyScalar(t),Rb=[1.61,.72,3.04,1.09,2.43,.15],ef=class{constructor(t,e){this.mat=t,this.layer=e,this.p=[],this.c=[],this.n=[],this.t=[],this.i=[]}vertex(t,e,n,i,r,o,a,c,l,h=1){let d=wm(l);this.p.push(t,e,n),this.n.push(i,r,o),this.t.push(a,c),this.c.push(d.r*h,d.g*h,d.b*h)}quad(t,e,n,i,r,o,a,c,l,h,d,u,f=null){let p=this.p.length/3,x=r*l-o*c,g=o*a-i*l,m=i*c-r*a,v=1/(Math.hypot(x,g,m)||1);x*=v,g*=v,m*=v,f&&(x=f.x,g=f.y,m=f.z);let[_,w,E,y]=d||[0,0,Math.hypot(i,r,o)/2.2,Math.hypot(a,c,l)/2.2],b=Array.isArray(u)?u:[u??1,u??1,u??1,u??1];this.vertex(t,e,n,x,g,m,_,w,h,b[0]),this.vertex(t+i,e+r,n+o,x,g,m,_+E,w,h,b[1]),this.vertex(t+i+a,e+r+c,n+o+l,x,g,m,_+E,w+y,h,b[2]),this.vertex(t+a,e+c,n+l,x,g,m,_,w+y,h,b[3]),this.i.push(p,p+1,p+2,p,p+2,p+3)}finish(){if(!this.p.length)return null;let t=new Ee;for(let[n,i,r]of[["position","p",3],["normal","n",3],["uv","t",2],["color","c",3]])t.setAttribute(n,new Zt(this[i],r)),this[i]=null;t.setIndex(this.i),this.i=null,t.computeBoundingBox(),t.computeBoundingSphere();let e=new Fe(t,this.mat);return e.castShadow=!this.mat.userData.noCast&&this.layer===0,e.receiveShadow=!this.mat.isMeshBasicMaterial,e.name="Foundry \xB7 "+this.mat.name+(this.layer?" / details":""),e}};function Ib(){if(typeof document>"u")return{mark(){},texture:()=>new Ge};let s=document.createElement("canvas"),t=1536;s.width=t,s.height=t;let e=s.getContext("2d");return e.setTransform(t/50,0,0,t/36,t/2,t/2),{mark:(i,r,o,a,c=.5)=>{e.save(),e.translate(i,r);for(let[l,h]of[[.08,1],[.18,.54],[.32,.22],[.55,.15],[.82,.08]])e.fillStyle="rgba(28,19,11,"+Math.min(.7,h*c)+")",e.beginPath(),e.roundRect(-o*.5-l,-a*.5-l,o+l*2,a+l*2,l+.01),e.fill();e.restore()},texture(){let i=new di(s);return i.name="Occupancy \xB7 baked contact shadows",i.anisotropy=4,i.colorSpace=xe,i}}}function Mm(s){let t=61833905,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=(Z,W)=>Ch(Z,W,e()),i=Z=>{t=Z},r=new Ue,o=new Map,a=[],c={},l=[],h=[],d=new Set;r.name="The Foundry / RC exhibition centre";let u=0,f=null,{map:p,labels:x}=ym(e);d.add(p);function g(Z,W,k="standard"){let G=k==="standard"?xn:k==="lit"?Da:Bn,q=new G({...W,vertexColors:!0});return q.name=Z,c[Z]=q,q}for(let Z of["concrete","plaster","wood","metal","gravel","tiles"]){let W=s[Z]||{},k=Z==="metal",G=g(Z,{color:16777215,roughness:k?.87:1,metalness:k?.34:0});if(W.map){for(let q of["map","normalMap","roughnessMap","aoMap"])W[q]&&(G[q]=W[q]);G.userData.height=W.displacementMap,G.normalScale.setScalar(Z==="gravel"?.82:Z==="plaster"?.6:.77),G.aoMapIntensity=.84}}let{wear:m,hose:v,tread:_}=xm();for(let Z of[m,v,_])Z&&d.add(Z);g("trim",{roughness:.62,metalness:.3,map:m||null}),g("hose",{roughness:.86,map:v||null,bumpMap:v||null,bumpScale:.0021}),g("tire",{roughness:.81,map:_||null,bumpMap:_||null,bumpScale:.0037}),g("satin",{roughness:.41,metalness:.67}),g("plain",{roughness:.89,map:m||null}),g("bleed",{opacity:.66,transparent:!0,depthWrite:!1,side:cn}),g("rubber",{roughness:.95}),g("leaf",{side:cn,roughness:.83}),g("paint",{map:p,transparent:!0,depthWrite:!1,side:cn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},"lit"),g("pane",{color:12705516,opacity:.19,transparent:!0,roughness:.13,metalness:.4,depthWrite:!1,side:cn}),g("skylight",{color:16775661,side:cn},"unlit").color.multiplyScalar(4.5),g("tube",{color:16775661},"unlit").color.multiplyScalar(4);for(let Z of["skylight","paint","tube","bleed","pane"])c[Z].userData.noCast=!0;let y=Ib();function b(Z,W=0,k=0){let G=f||o,q=f?"free":u?(W<-12?"west":W>12?"east":"mid")+(k>1?"s":"n"):"building",it=Z+u+q,ht=G.get(it);if(!ht){if(!c[Z])throw Error("Unknown material "+Z);ht=new ef(c[Z],u),G.set(it,ht)}return ht}function M(Z,W,k,G,q,it,ht="concrete",pt={}){let Ft={x:Z,y:W,z:k,hx:G/2,hy:q/2,hz:it/2,mat:ht,...pt};return h.push(Ft),W-q*.5<=.05&&W+q*.5>.06&&G*it<200&&y.mark(Z,k,G,it,.42),Ft}function T(Z,W,k,G,q,it,ht,pt,Ft,U,st){b(Z,W,G).quad(W-it*ht*.5,k-pt*.5,G+q*ht*.5,it*ht,0,-q*ht,0,pt,0,Ft,U,st)}function S(Z,W,k,G,q,it,ht,pt,Ft,U=0){let st=mr(U),et=gr(U);b(Z,W,G).quad(W-et*q/2+st*it/2,k,G+st*q/2+et*it/2,et*q,0,-st*q,-st*it,0,-et*it,ht,pt,Ft)}function A(Z,W,k,G,q,it,ht,pt,Ft=16777215){if(!x.has(Z))throw Error(Z);T("paint",W,k,G,q,it,ht,pt,Ft,x.get(Z))}function I(Z,W,k,G,q,it,ht=16777215,pt=0){S("paint",W,k,G,q,it,ht,x.get(Z),1,pt)}function C(Z,W,k,G,q,it,ht,pt=16777215,Ft,U=0){let st=b(Z,W,G),et=mr(U),at=gr(U),ct=(W*.423+G*.241+Rb[Z.length%6])%2,gt=(k*.374+G*.361+W*.135)%2,dt=2.12,xt=at*q,Ut=-et*q,Pt=et*ht,B=at*ht,R=W-(xt+Pt)/2,K=k-it/2,nt=G-(Ut+B)/2,ut=[ct,gt,q/dt,it/dt],rt=[ct+.37,gt,ht/dt,it/dt],vt=!f&&K>-.16&&K<.2&&it>.16?[.7,.67,1,.96]:1;st.quad(R+Pt,K,nt+B,xt,0,Ut,0,it,0,pt,ut,vt),st.quad(R+xt,K,nt+Ut,-xt,0,-Ut,0,it,0,pt,ut,vt),st.quad(R,K,nt,Pt,0,B,0,it,0,pt,rt,vt),st.quad(R+Pt+xt,K,nt+B+Ut,-Pt,0,-B,0,it,0,pt,rt,vt),st.quad(R+Pt,K+it,nt+B,xt,0,Ut,-Pt,0,-B,pt,[ct,gt,q/dt,ht/dt],1),(K>.012||f)&&st.quad(R,K,nt,xt,0,Ut,Pt,0,B,pt,[ct,gt,q/dt,ht/dt],.68),Ft&&M(W,k,G,q,it,ht,typeof Ft=="string"?Ft:Z)}function z(Z,W,k,G,q,it,ht,pt,Ft,U=16777215){let st=De(W,k,G),et=De(q-W,it-k,ht-G),at=et.length();if(at<1e-4)return;et.normalize();let ct=De().crossVectors(et,vm(et.y)<.94?_m:De(0,0,1)).normalize(),gt=De().crossVectors(ct,et).normalize(),dt=b(Z,W,G);st.addScaledVector(ct,-pt/2).addScaledVector(gt,-Ft/2),ct.multiplyScalar(pt),gt.multiplyScalar(Ft),et.multiplyScalar(at);let xt=(Ut,Pt,B)=>dt.quad(Ut.x,Ut.y,Ut.z,Pt.x,Pt.y,Pt.z,B.x,B.y,B.z,U);xt(st.clone().add(gt),ct,et),xt(st.clone().add(ct),et,gt),xt(st.clone().add(ct),ct.clone().negate(),et),xt(st.clone().add(gt),et,gt.clone().negate()),xt(st.clone().add(gt).add(et),ct,gt.clone().negate()),xt(st,ct,gt)}function N(Z,W,k,G,q,it,ht=16777215,pt="y",Ft=10,U=q,st=0){let et=pt==="y"?[W,k+it/2,G]:pt==="x"?[W+it/2,k,G]:[W,k,G+it/2],at=pt==="y"?[W,k-it/2,G]:pt==="x"?[W-it/2,k,G]:[W,k,G-it/2];L(Z,...at,...et,q,ht,Ft,U,st)}function L(Z,W,k,G,q,it,ht,pt,Ft=16777215,U=8,st=pt,et=0){let at=b(Z,W,G),ct=De(W,k,G),gt=De(q,it,ht),dt=De(q-W,it-k,ht-G),xt=dt.length();if(xt<1e-4)return;dt.normalize();let Ut=De().crossVectors(dt,vm(dt.y)<.99?_m:De(0,0,1)).normalize(),Pt=De().crossVectors(Ut,dt).normalize(),B=at.p.length/3,R=(nt,ut,rt,Lt,vt=1)=>at.vertex(nt.x,nt.y,nt.z,ut.x,ut.y,ut.z,rt,Lt,Ft,vt),K=et?8:4;for(let nt=0;nt<=U;nt++){let ut=nt/U*ye,rt=Ut.clone().multiplyScalar(gr(ut)).addScaledVector(Pt,mr(ut)),Lt=Z==="hose"?nt/U:nt/U*ye*pt/2,vt=ct.clone().addScaledVector(rt,pt),Nt=gt.clone().addScaledVector(rt,st);if(R(vt,rt,Lt,.02,.88),R(Nt,rt,Lt,Z==="hose"?1.02:xt*.5),R(vt,dt.clone().negate(),gr(ut)*pt*.5,mr(ut)*pt*.5,.75),R(Nt,dt,gr(ut)*pt*.5,mr(ut)*pt*.5),et){let At=ct.clone().addScaledVector(rt,et),Ht=gt.clone().addScaledVector(rt,et);R(At,rt.clone().negate(),Lt,.02,.5),R(Ht,rt.clone().negate(),Lt,xt*.5,.52),R(At,dt.clone().negate(),gr(ut)*et/2,mr(ut)*et/2,.69),R(Ht,dt,gr(ut)*et/2,mr(ut)*et/2,.81)}if(!nt)continue;let Tt=B+(nt-1)*K,mt=Tt+K;at.i.push(Tt,Tt+1,mt,mt,Tt+1,mt+1),et?at.i.push(Tt+4,mt+4,Tt+5,mt+4,mt+5,Tt+5,Tt+6,Tt+2,mt+2,Tt+6,mt+2,mt+6,Tt+7,mt+3,Tt+3,Tt+7,mt+7,mt+3):nt>1&&nt<U&&at.i.push(B+2,Tt+2,mt+2,B+3,mt+3,Tt+3)}}function H(Z,W){let k=u;u=Z,W(),u=k}function F(Z,W,k,G){let q=f;f=new Map;let it=new Ue;H(0,G);for(let ht of f.values()){let pt=ht.finish();pt&&it.add(pt)}return f=q,r.add(it),it.position.set(Z,W,k),it}function O(Z,W,k,G,q,it,ht,pt,Ft){let U=F(Z,W,k,Ft);l.push({x:Z,y:W,z:k,hx:G/2,hy:q/2,hz:it/2,mass:pt,mat:ht,mesh:U})}function X(Z,W,k,G,q,it){let ht=F(Z,W,k,()=>C("pane",0,0,0,G,q,it,11325159));M(Z,W,k,G,q,it,"glass",{mesh:ht,breakable:!0})}function j(){let Z=y.texture();d.add(Z);let W=g("contact",{map:Z,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},"unlit");W.userData.noCast=!0,S("contact",0,.003,0,50,36,16777215,[0,0,1,1]);for(let k of o.values()){let G=k.finish();if(!G)continue;let q=G.geometry.boundingBox;r.add(G),k.layer&&a.push({item:G,box:q,layer:k.layer})}o.clear()}function $(Z,W){let k=W.detail??2,G=W.geometry??2;for(let{item:q,box:it,layer:ht}of a){let pt=it.distanceToPoint(Z.position);q.visible=ht===1?k>=1&&pt<[0,10,22,55][k]:k>1&&G>0&&pt<Ab([0,0,15,45][k],[0,11,20,54][G]),q.castShadow=q.visible&&G>=3&&ht===1&&pt<8&&!q.material.userData.noCast}}function tt(){r.removeFromParent();let Z=new Set;r.traverse(W=>{W.geometry&&Z.add(W.geometry)});for(let W of Z)W.dispose();for(let W of d)W.dispose();for(let W of Object.values(c))W.dispose();r.clear()}return{group:r,boxes:h,props:l,reseed:i,aabb:M,wall:T,floorTile:S,box:C,beam:z,tube:L,cyl:N,label:A,plan:I,glass:X,prop:O,detail:H,finish:j,update:$,dispose:tt,batch:b,lum:Cb,rnd:e,rand:n,shade:y.mark}}var{cos:UA,sin:Sm,abs:OA,min:Pb,max:kA}=Math,es=10132110,Tm=8602673,Qa=13537599,bn=3490625,Ke=4739154,Em=2698027,Lb=1777696;function Am(s){let{box:t,wall:e,floorTile:n,label:i,plan:r,beam:o,tube:a,cyl:c,glass:l,aabb:h,batch:d,rnd:u,rand:f,lum:p,detail:x,group:g}=s;h(0,-.22,1.25,31.6,.44,19.1,"dirt");for(let y of[-1,1])h(16.4*y,-.22,1.25,1.2,.44,19.1,"concrete"),h(21*y,-.22,1.25,8,.44,19.1,y<0?"wood":"tiles"),h(0,-.22,y<0?-13.15:14.4,50,.44,y<0?9.7:7.2,"concrete");let m=p(14084349,1.35);n("gravel",0,0,1.25,31.6,19.1,14868691,[0,0,10.3,6.25]);for(let y of[-1,1])n("concrete",16.4*y,0,1.25,1.2,19.1,m),n(y<0?"wood":"tiles",21*y,0,1.25,8,19.1,p(14017779,y<0?1:1.22)),n("concrete",0,0,y<0?-13.15:14.4,50,y<0?9.7:7.2,m,[0,0,16.75,y<0?3.25:2.41]),t("trim",y*15.72,.01,1.26,.15,.034,19,Qa);function v(y,b,M,T,S,A){let I=S/A,C=H=>y+H*T,z=H=>b-H*M,N=M?.22:.19;t("concrete",y-M*N/2,3.36,b-T*N/2,M?N:S,6.72,M?S:N,m,"concrete"),h(y-.1*M,9.08,b-.1*T,M?.2:S,4.76,M?S:.2,"glass");let L=(H,F,O,X,j,$="trim",tt=.085,Z=.13)=>t($,C(H)+M*tt,F,z(H)+T*tt,M?Z:O,X,M?O:Z,j);for(let H=0;H<A;H++){let F=(H+.5)*I-S/2,O=C(F),X=z(F),j=f(.66,1.08);for(let W=0;W<3;W++){let k=[0,.61,4.64][W],G=[.61,4.03,2.08][W];e(W===1?"plaster":W?"wood":"concrete",O+M*.008,k+G/2,X+T*.008,M,T,I,G,W===1?p(15394780,j):W?p(15061179,j*.83):p(10134695,j),[H*.358,W*.5,I/(W===1?3.07:2.3),G/(W===1?3.07:2.3)],W===0?[.38,.31,.86,.88]:W===1?[.78,.82,.98,.97]:[.78,.68,.92,.95])}L(F,4.62,I,.13,es,"trim",.089,.17),L(F,6.75,I,.18,Ke,"trim",.08,.17),L(F,10.96,I,.23,es,"trim",.025,.15);for(let W=0;W<3;W++){let k=F+(W-1)*I/3,G=I/3;e("skylight",C(k)-M*.018,8.844,z(k)-T*.018,M,T,G-.012,3.98,p(16120572,f(.72,1.24)),null,[.45,.51,.9,.83]);for(let q=0;q<3;q++)L(k-G/2+q*G/3,8.875,q?.028:.07,3.99,Ke,"trim",.049,.04)}for(let W=1;W<6;W++)L(F,6.85+W*.665,I,.055,W===3?bn:Ke,"trim",.051,.041);let $=F-I/2,tt=C($),Z=z($);L($,2.36,.42,4.72,m,"concrete",.13,.26),L($,7.6,.117,6.3,Ke,"trim",.18,.31),L($,5.47,.31,10.88,bn,"trim",.297,.071),h(tt+.14*M,5.47,Z+.14*T,M?.32:.41,10.94,M?.41:.32,"concrete"),x(1,()=>{L($,.4,.39,.78,Tm,"metal",.333,.05);for(let W of[.18,.66,4.12,4.48,6.82])for(let k of[-.107,.107])c("satin",C($+k)+M*.38,W,z($+k)+T*.38,.035,.05,es,M?"x":"z",6);u()<.65&&i("stain"+H%3,O+M*.018,3.35,X+T*.018,M,T,I,2.44)})}}v(0,-18,0,1,50,10),v(0,18,0,-1,50,10),v(-25,0,1,0,36,6),v(25,0,-1,0,36,6),h(0,11.24,0,50,.42,36,"metal");let _=-25;for(let[y,b]of[[-20,-16],[-13,-8],[-3.5,1.5],[6.1,10.8],[17,20],[25,25]]){if(y>_){t("plain",(_+y)/2,11.14,0,y-_,.22,36,7633270);let M=Math.floor((y-_)/.34);x(1,()=>{for(let T=0;T<M;T++)t("trim",_+(T+.5)*(y-_)/M,11.004,0,.07,.087,36,9804691)})}if(y===b)break;t("skylight",(y+b)*.5,11.28,0,b-y,.018,36,14872057);for(let M=0;M<=4;M++)t("trim",Ch(y,b,M/4),11.058,0,M%2?.041:.093,.13,36,Ke);for(let M=0;M<36;M++)t("trim",(y+b)*.5,11.033,M-17.5,b-y,.08,.054,bn);_=b}for(let y=-15;y<=15;y+=6){for(let b of[8.86,10.57]){for(let M of[-.1,.1])t("trim",0,b+M,y,50,.042,.25,y===-9?5460819:y===9?7042931:y===3?8817026:y===-3?6911090:5528413);t("metal",0,b,y,50,.23,.052,10329748)}for(let b=0;b<25;b++){let M=b*2-25;o("trim",M,8.99,y,M+1,10.42,y,.115,.129,es),o("trim",M+1,10.42,y,M+2,8.99,y,.115,.129,es),x(1,()=>{for(let T of[-.083,.083])t("trim",M+1,10.35,y+T,.262,.293,.044,Ke);b%2===0&&t("trim",M,9.63,y,.061,1.55,.075,es)})}for(let b of[-1,1])o("trim",b*24.72,6.6,y,b*21.87,8.8,y,.193,.193,Ke);for(let b=-2;b<3;b++){let M=b*9+(y<0?1:-1),T=!(Math.abs(y)===3&&b===2)&&u()<.5;for(let S of[-.55,.55])a("trim",M+S,8.81,y,M+S,7.76,y,.017,bn,6);t("trim",M,7.72,y,1.48,.147,.398,8158066);for(let S of[-.087,.087])c(T?"tube":"trim",M,7.632,y+S,.036,1.36,T?15657177:11120292,"x",8);x(1,()=>{for(let S=0;S<=7;S++)t("trim",M+S*.198-.693,7.59,y,.013,.016,.403,Ke)})}}for(let y=-24;y<=24;y+=3)t("trim",y,10.77,0,.09,.197,36,6516075);for(let y of[-23,-15,0,15,23])for(let b=-15;b<15;b+=6)o("trim",y,10.43,b,y,8.97,b+6,.082,.085,Ke);for(let y of[-17,-16.52,-5,5,16.43,16.76]){let b=y===-17?.14:y===16.43?.111:.078;c("trim",y,8.47,0,b,36,y===-17?10306865:8420201,"z",12);for(let M=-15;M<16;M+=6)c("trim",y,8.47,M,b+.024,.14,bn,"z",10),t("trim",y,8.625,M,.063,.31,.06,bn)}for(let y of[-9,-3,3,9])for(let b=0;b<2;b++){let M=f(.33,1.55),T=S=>[-17+S*34,8.47-M*Math.abs(Sm(S*2*Math.PI)),y+Sm(S*2*Math.PI)*.12-b*.09];for(let S=0;S<28;S++)a("plain",...T(S/28),...T((S+1)/28),.019,Lb,5)}t("concrete",0,3.035,-13.25,49.85,.33,9.5,m,"concrete"),t("metal",0,2.97,-8.47,49.85,.437,.134,10132113,"metal"),t("trim",0,3.173,-8.4,49.85,.09,.11,Qa);for(let y of[-21,-15,-8,8,15,21]){t("concrete",y,1.45,-9.1,.43,2.9,.43,m,"concrete"),t("trim",y,.67,-9.1,.48,1.34,.48,9590834);for(let b of[-1,1])t("trim",y,.557+b*.3,-9.1,.485,.14,.485,13413225)}t("metal",0,2.755,-9.1,49.7,.32,.33,12109772,"metal");for(let y of[-20,-12,-3,3,12,20]){t("trim",y,2.802,-15,.245,.137,5.84,Ke),t("trim",y,2.793,-10.22,.246,.135,3.9,Ke);for(let b of[-10.4,-14.5])t("trim",y,2.66,b,1.39,.1,.23,bn),t("tube",y,2.598,b,1.31,.04,.18,15461084)}for(let[y,b]of[[-24.86,-14.35],[-12.05,12.05],[14.35,24.86]]){let M=Math.ceil((b-y)/1.6);for(let T=0;T<=M;T++){let S=Ch(y,b,T/M);t("trim",S,3.752,-8.57,.052,1.106,.069,Ke),t("satin",S,3.23,-8.57,.13,.054,.145,bn)}for(let T of[3.345,3.812,4.3])c("trim",(y+b)/2,T,-8.57,.04,b-y,T>4?Qa:Ke,"x",8);for(let T of[3.345,3.812,4.3])h((y+b)/2,T,-8.57,b-y,.09,.09,"metal");h((y+b)/2,3.29,-8.57,b-y,.19,.1,"metal")}for(let y of[-13.2,13.2]){for(let b=0;b<20;b++){let M=(b+1)*.16,T=-1.7-(b+.5)*.34;t("trim",y,M-.048,T,2.14,.096,.34,7106672),t("metal",y,M-.1,T+.146,2.14,.17,.035,10132117),(b%4===3||b===0)&&t("trim",y,M-.022,T+.17,2.14,.055,.059,Qa),h(y,M/2,T,2.14,M,.34,"metal"),x(1,()=>{for(let S of[-1,1])c("satin",y+.92*S,M+.002,T,.025,.018,es,"y",6)})}for(let b of[-1,1]){let M=y+b*1.085;for(let T=0;T<20;T++){let S=-1.7-(T+.5)*.34,A=(T+1)*.16;t("metal",M,A/2,S,.063,A,.34,7629916),h(M,A+.48,S,.086,1.08,.34,"metal")}for(let T=0;T<=5;T++){let S=-1.7-T*1.36,A=.64*T;t("trim",M,A+.54,S,.067,1.08,.073,bn)}for(let T of[.514,1.103])a("trim",M,T,-1.7,M,T+3.2,-8.5,.042,T>1?Qa:Ke,9);o("trim",M,.045,-1.61,M,3.252,-8.5,.184,.156,7960170)}}for(let y of[-1,1])i(y<0?"vortex":"mast",y*4.7,3.57,-8.325,0,1,6.84,1.29),t("trim",y*4.7,3.57,-8.367,6.88,1.32,.037,bn),h(y*4.7,3.57,-8.37,6.88,1.32,.053,"metal");for(let y of[-19,-10,0,10,19]){i(y===0?"mast":y<0?"vortex":"bolt",y,5.62,-17.65,0,1,y===0?7.5:5.6,1.74);for(let b of[17.6])i(y===0?"mast":y<0?"track":"logo",y,5.69,b,0,-1,y===0?7.5:5.6,1.75)}for(let y of[-24.6,24.6])for(let b=0;b<5;b++)i(["vortex","bolt","logo","track","mast"][b],y,5.68,b*6-12,-Math.sign(y),0,5.64,1.81);function w(y,b,M,T,S,A,I,C,z,N,L=4416615){let H=(S+A)/2,F=A-S,O=y+H*T,X=b-H*M,j=M?.21:F,$=M?F:.21;if(t(z,O,I+C/2,X,j,C,$,N,z==="plaster"?"concrete":z),!(C<1.7))for(let tt of[-1,1]){let Z=O+M*.107*tt,W=X+T*.107*tt;e("concrete",Z,I+.46,W,M*tt,T*tt,F,.92,L,[H*.33,0,F/2.3,.4],[.42,.4,.93,.91]),t("trim",O+M*.116*tt,I+.935,X+T*.116*tt,M?.025:F,.062,M?F:.025,15063997),t("trim",O+M*.12*tt,I+.028,X+T*.12*tt,M?.04:F,.077,M?F:.04,bn),F>2.3&&(i("stain"+Math.floor(u()*3),O+.11*M*tt,I+C*.75,X+.11*T*tt,M*tt,T*tt,F*.98,C*.49),u()<.33&&i("tag"+Math.floor(u()*2),O+.121*M*tt,I+1.27,X+.121*T*tt,M*tt,T*tt,Pb(3.5,F-.22),1.69))}}function E(y,b,M,T,S,A,I,C=0,z=3.29,N="plaster",L=13882829){let H=S;for(let[F,O,X]of I){let j=F-O*.5,$=F+O*.5;j>H&&w(y,b,M,T,H,j,C,z,N,L);let tt=X==="glass",Z=y+F*T,W=b-F*M,k=tt?2.27:2.42;if(z>k&&w(y,b,M,T,j,$,C+k,z-k,N,L),tt){w(y,b,M,T,j,$,C,1.09,N,L);let G=O/2-.04;for(let q of[-1,1])l(Z+q*T*O/4,C+1.685,W-q*M*O/4,M?.029:G,1.14,M?G:.029);t("trim",Z,C+1.66,W,M?.14:.046,1.2,M?.046:.14,Ke),t("trim",Z,C+1.092,W,M?.32:O,.05,M?O:.32,es)}for(let G of[j,$]){let q=y+G*T,it=b-G*M;t("trim",q,C+k/2,it,M?.233:.082,k,M?.082:.233,bn),x(1,()=>{if(!tt)for(let ht of[-1,1])c("satin",q,C+1.19+ht*.795,it,.056,.19,12168849,"y",8)})}if(t("trim",Z,C+k,W,M?.244:O,.093,M?O:.244,bn),X&&!tt){let G=C+k+(z-k)*.5;t("trim",Z+M*.136,G,W+T*.136,M?.07:1.27,.427,M?1.27:.07,Em),i(X,Z+M*.176,G,W+T*.176,M,T,1.24,.41)}H=$}A>H&&w(y,b,M,T,H,A,C,z,N,L)}E(-17,0,1,0,-11,8.5,[[-8.9,2.32,"office"],[-5.35,2.9,"glass"],[-1.7,2.26,"exit"],[4.6,2.38,"office"]]),E(17,0,-1,0,-8.5,11,[[-5.65,2.7,"service"],[.62,2.6,"glass"],[5.1,2.75,"pit"],[9.32,1.78]]),E(0,-.8,0,-1,17,24.95,[[20.15,1.92,"office"]],0,3.34,"wood",12960687),E(0,2.7,0,1,17,24.95,[[21.31,2.12,"service"]],0,3.3,"metal",14277327),E(0,-12.8,0,1,-13.5,13.5,[[-9.95,2.32],[-2.94,3.02],[8,2.98]],0,2.87,"wood",13227482),E(0,-13.2,0,1,-13.5,13.5,[[-7.3,2.32,"exit"],[1.32,2.8,"glass"],[8.4,2.1,"store"]],3.2,3.55,"plaster",14080986);for(let y of[-13.4,13.4])E(y,0,-1,0,-18,-13.22,[[-15.53,1.84]],3.2,3.55,"wood",12829372);t("plain",0,6.86,-15.6,27.1,.22,4.8,6908260,"concrete"),E(0,11.5,0,-1,-24.88,24.88,[[-21.62,2.19,"service"],[-12.8,2.88,"pit"],[-7.32,2.9,"glass"],[-1.48,2.51,"exit"],[6.91,2.46,"office"],[14.37,2.72,"store"],[21.7,1.99]],0,3.46,"plaster",14343378),E(-10.19,0,-1,0,11.56,18,[[13.91,1.69,"store"]],0,3.4,"wood",13553352),E(9.06,0,-1,0,11.56,18,[[16.14,1.86,"exit"]],0,3.4,"plaster",12632255),t("plain",0,3.54,14.68,49.94,.16,6.8,7830136,"concrete");for(let y of[-1,1]){let b=21*y;t("plain",b,3.39,1.43,8.2,.2,19.83,7436153,"concrete"),t("trim",y*16.85,3.39,1.43,.1,.24,19.83,Ke);for(let M of y<0?[-5,1,4.2,8.4]:[-5,1,7]){let S=y<0&&M===4.2?16769195:M===1?12773119:15657175;t("trim",b,3.218,M,1.82,.14,.394,Ke),t("trim",b,3.158,M,1.682,.054,.362,bn);for(let A of[-1,1])c("tube",b,3.11,M+A*.079,.041,1.581,S,"x",9),t("trim",b+A*.808,3.11,M,.058,.118,.331,es);x(1,()=>{for(let A=-3;A<=3;A++)t("trim",b+A*.256,3.065,M,.014,.018,.347,Ke)})}for(let M of[-.13,.13])c("trim",b+y*1.05+M,2.944,1.44,.077,19.85,M<0?bn:Tm,"z",8)}for(let y of[-20,-15,-10,-5,0,5,10,15,20])t("trim",y,3.27,14.74,.31,.16,1.35,Em),t("tube",y,3.173,14.74,.19,.062,1.25,14414845);for(let[y,b,M,T]of[[-21,2.746,4.2,16769195],[21,2.746,1,12773119],[3,2.298,-14.5,15069951]]){let S=new sr(T,4.15,4.15,2);S.position.set(y,b,M),S.userData.local=!0,g.add(S)}for(let y of[-1,1])i("mural",y*16.84,1.791,y<0?-1.46:-2.42,-y,0,y<0?3.61:3.32,2.06),i(y===1?"graffB":"graffA",y*16.84,1.58,y===1?7.41:3.37,-y,0,y===1?1.76:1,1.16),i("tag0",y*24.56,1.4,4.44,-y,0,4.44,2.3),i("tag1",y*24.56,1.66,-2.15,-y,0,4.48,2.44);for(let[y,b,M,T,S,A]of[[-2.85,11.34,-1,5.21,2.61,"graffA"],[10.13,11.34,-1,2.43,1.96,"graffC"],[-4.52,-13.05,1,3.05,1.8,"graffB"],[3.51,-12.65,1,4.55,1.94,"tag1"]])i(A,y,b===-13.05?4.69:1.52,b,0,M,T,S)}var{sin:ze,cos:hn,abs:Fb,min:Cm,max:Rm,pow:Db,PI:Rh,sqrt:Nb}=Math;function Im(s,t){let{batch:e,cyl:n,tube:i,detail:r,shade:o,rand:a,rnd:c,aabb:l,lum:h}=s;function d(m,v,_,w,E,y,b=!1){let M=b&&E>.7,T=e("concrete",m,_),S=M?32:b?20:8,A=c()*ye,I=a(-.87,.87),C=M?[[-.12,.94,.38],[.04,.95,.49],[.14,1,.78],[.235,.97,.96],[.29,.9,.73],[.36,.915,.93],[.42,.971,1],[.52,.963,1],[.596,.86,.87],[.65,.835,.65],[.663,.89,.94],[.74,.88,1],[.802,.79,.98],[.837,.719,.87],[.956,.606,.95],[1,.35,1],[1.01,.05,.96]]:[[-.125,.92,.44],[.08,.97,.49],[.29,1,.84],[.37,.873,.74],[.651,.926,1],[.8,.75,.97],[.96,.488,1],[1,.033,.97]],z=h(M?12097665:12625288,a(.72,1.13)),N=a(.04,.14),L=a(-.22,.19),H=a(-.16,.18),F=[];for(let[j,$,tt]of C){let Z=[];for(let W=0;W<S;W++){let k=W*ye/S,G=.059*ze(3*k+A)+.088*hn(5*k-2*A)+.052*ze(8*k+3*j)+.025*hn(14*k+j*13),q=$*hn(k),it=$*ze(k),ht=1+G+a(-.027,.027),pt=q*w*ht,Ft=it*y*ht,U=m+pt*hn(I)+Ft*ze(I)*.28+L*w*j,st=_+Ft*hn(I)-pt*ze(I)*.28+H*y*j,et=(N+.024*ze(A+j))*q+.067*it+.046*ze(k*4+A+.6*j)*$+.039*ze(U*4.4+st*3.68)+a(-.007,.007);Z.push({p:De(U,v+E*(j+et),st),ao:tt*a(.83,1.08)})}F.push(Z)}function O(j,$,tt){let Z=$.p.clone().sub(j.p).cross(tt.p.clone().sub(j.p)).normalize(),W=T.p.length/3;for(let{p:k,ao:G}of[j,$,tt]){let q=(k.x-k.z*.4+k.y*.21)*.94,it=(k.y+k.z*.67+k.x*.31)*.93;T.vertex(k.x,k.y,k.z,Z.x,Z.y,Z.z,q,it,z,G*(.92+.12*Z.y))}T.i.push(W,W+1,W+2)}let X=F.at(-1);for(let j=0;j<S;j++){let $=(j+1)%S;for(let tt=1;tt<F.length;tt++){let Z=F[tt-1],W=F[tt];(tt+j)%2?(O(Z[j],W[j],W[$]),O(Z[j],W[$],Z[$])):(O(Z[j],W[j],Z[$]),O(Z[$],W[j],W[$]))}j>0&&j<S-1&&O(X[0],X[$],X[j])}b&&l(m,v+E*.46,_,w*1.69,E*.92,y*1.69,"dirt")}function u(m,v,_,w,E,y,b,M,T,S,A,I=6){let C=e("leaf",m,_),z=C.p.length/3,N=De(hn(w),0,ze(w)),L=De(-ze(w),0,hn(w)),H=a(-.22,.22);for(let F=0;F<=I;F++){let O=F/I,X=T*O*O,j=O*(M-X),$=b*Db(Rm(0,ze((.06+O*.94)*Rh)),.58)*(.78+.22*O),tt=H*y*O*O,Z=y*O*(.93+.07*O),W=De(m+Z*N.x+tt*L.x,v+E*j,_+Z*N.z+tt*L.z),k=De(-E*(M-3*X)*N.x,y,-E*(M-3*X)*N.z).normalize();for(let G=-1;G<=1;G++){let q=k.clone().addScaledVector(L,G*.51).normalize(),it=$*(G&&F>1&&A?a(F%3?.74:.12,1.18):1),ht=G<0?.82:G>.5?.94:1.15,pt=S.clone().lerp(h(11963981,.84),O>.7?(O-.7)*.69:0);C.vertex(W.x+G*it*L.x,W.y-Fb(G)*$*.46,W.z+G*it*L.z,q.x,q.y,q.z,O,G,pt,(.41+.59*O)*ht)}if(F){let G=z+F*3;for(let q=G;q<G+2;q++)C.i.push(q-3,q-2,q,q,q-2,q+1)}}}function f(m,v,_,w,E=!1){let y=14+Math.round(12*w),b=c()*ye;for(let M=0;M<y;M++){let T=M*2.399+b,S=M/y,A=a(.82,1.09)*w,I=h(E?9993553:S>.86?7695926:6913100,a(.53,1.18));u(m,v,_,T,A*(1.18-.54*S),A*(.16+.74*S),w*a(.034,.084),1.18,.12+S*.73,I,!1,6)}o(m,_,w*.55,w*.5,.31)}function p(m,v,_,w,E){let y=a(-.7,.65),b=a(-.22,.33),M=N=>[m+y*(.9*N*N+.1*N),v+w*N,_+b*ze(N*1.94)],T=M(1),S=18;for(let N=0;N<S;N++){let L=N/S,H=.132+.067*(1-L)+.04*L**5,F=h(8939086,a(.69,1));i("wood",...M(L),...M((N+1.15)/S),H,F,11,H*.86),N%2===0&&i("wood",...M(L+.019),...M(L+.054),H*.972,10450001,11,H*1.065)}let[A,I,C]=T,z=ye*c();for(let N=0;N<36;N++){let L=N/36,H=z+N*2.399,F=E*a(.8,1.21),O=h(L>.91?10055998:L>.7?4873767:6716716,a(.64,1.27));u(A,I-.115*L,C,H,F*(1.03-.28*L),F*(.14+L*.81),E*a(.063,.112),1.5-.7*L,.17+L*1.49,O,N%3===0,11)}r(1,()=>{for(let N=0;N<31;N++){let L=N/31,H=z+N*2.399+1.31,F=E*a(.64,1.22),O=h(L>.86?7625009:5005352,a(.59,1.12));u(A,I-.16*L,C,H,F*.97,F*(.31+L*.6),E*a(.021,.063),1.34-.47*L,.28+L*1.42,O,!0,10)}for(let N=0;N<25;N++){let L=N/25,H=N*2.399,[F,O,X]=M(L);u(F,O,X,H,.11,.26,.071,1,.27,h(8672824,a(.59,1.16)),!1,3)}})}function x(m,v,_,w,E,y=0){let T=e("leaf",m,_),S=T.p.length/3,A=a(.18,.42),I=a(-.12,.12),C=L=>{let H=y?Cm(L*2.04,1)*Rh*.5:0,F=y*ze(H)+L*L*I,O=y?w*(1-hn(L*Rh/2)):w*L;return De(m+F,v+O,_+.13*F+.017*ze(L*4.7))},z=h(7898182,a(.69,1));for(let L=0;L<=21;L++){let H=Cm(1,L/16),F=Rm(0,(L-16)*Rh/10),O=C(H),X=C(H+.001).sub(C(H-.001)).normalize(),j=De(X.y,-X.x,0).normalize(),$=j.clone().cross(X).normalize();O.addScaledVector(X,ze(F)*E*.95);for(let tt=0;tt<40;tt++){let Z=tt*ye/40+H*A,W=j.clone().multiplyScalar(hn(Z)).addScaledVector($,ze(Z)),k=hn(tt*ye*.25),G=E*(.945+.046*ze(H*3)+k*.078)*hn(F),q=O.clone().addScaledVector(W,G);if(W.multiplyScalar(hn(F)).addScaledVector(X,ze(F)),T.vertex(q.x,q.y,q.z,W.x,W.y,W.z,tt/40,H,z,(.86+k*.21)*(.59+.46*Nb(H))),L){let it=S+L*40+tt,ht=S+L*40+(tt+1)%40;T.i.push(it-40,it,ht-40,ht-40,it,ht)}L<18&&L>1&&L%2===1&&tt%4===0&&r(2,()=>{let it=W.clone().multiplyScalar(.019),ht=q.clone().add(it);ht.y+=.012,i("plain",q.x,q.y,q.z,ht.x,ht.y,ht.z,.0063,15322004,3,.0015)})}}let N=C(1);if(!y)for(let L=0;L<3;L++){let H=L*ye/3;i("leaf",N.x,N.y+E*.81,N.z,N.x+E*.49*hn(H),N.y+E*1.23,N.z+E*.49*ze(H),E*.064,11425832,5,E*.117)}}let g=[[4.37,1.67,1.58,1.48,1.2],[6.49,1.63,1.22,1.03,.91],[4.16,-.06,1.17,.88,.85],[5.7,.16,.78,.63,.72],[3.45,3.11,1.13,.66,.64],[-7.74,.36,1.18,1.18,1.02],[-8.08,1.61,.9,.73,.77],[-1.91,-.64,1.22,.98,1.14],[-.49,-1.16,1.18,.59,.58],[14.68,7.2,1.48,.82,1.27]];for(let[m,v,_,w,E]of g)d(m,0,v,_,w,E,!0),r(1,()=>{for(let y=0;y<9;y++){let b=y*2.399,M=a(.09,.334),T=m+hn(b)*_,S=v+ze(b)*E;d(T,0,S,M,M*a(.62,1.27),M*.84),y%4===0&&f(T,.064,S,a(.21,.56),c()<.32)}});p(5.36,.57,1.09,2.09,1.2),p(4.4,1.14,1.77,.87,.74),p(-7.56,.84,.67,1.71,1.02),p(14.61,.5,7.14,1.82,1.23);for(let[m,v,_,w]of[[6.43,2.53,.967,.111],[4.41,3.52,1.06,.153],[-7.04,-.74,.69,.104],[13.37,7.68,1.2,.139],[-1.83,.62,.69,.117],[7.2,.6,1.14,.115]])x(m,0,v,_,w),x(m,_*.41,v,_*.48,w*.59,-w*1.9),_>.9&&x(m,_*.31,v,_*.359,w*.67,w*2.37),o(m,v,w*2,w*2,.42);for(let[m,v,_]of[[4.81,3.46,.53],[5.29,3.62,.294],[5.18,3.07,.62],[7.1,2.16,.547],[6.92,2.33,.341],[7.63,1.86,.327],[7.5,1.36,.27],[4.1,3.48,.342],[3.88,3.61,.191],[-.72,-1.91,.55]])f(m,.019,v,_);r(2,()=>{let m=e("concrete");for(let v=0;v<1700;v++){let _=c(),w=t.getPointAt(_),E=t.getTangentAt(_),y=a(1.76,2.43)*(c()<.48?-1:1),b=a(.007,.049),M=w.x-y*E.z,T=w.z+y*E.x,S=h(12759708,a(.46,1.27)),A=m.p.length/3;for(let I=0;I<5;I++){let C=I*ye/5;m.vertex(M+b*hn(C),.001,T+b*.94*ze(C),.52*hn(C),.854,.52*ze(C),M,T,S,.55),m.i.push(A+I,A+5,A+(I+1)%5)}m.vertex(M+b*.22,b*a(.53,1.14),T,0,1,0,M,T,S)}})}var{sin:Ih,cos:nf,abs:xr,max:sf,min:zb,pow:tc,floor:jA}=Math,rf=11906975,Ph=3552559,Bb=2237221,Pm=14195005,of=11815219;function Lm(s){let{aabb:t,wall:e,box:n,label:i,plan:r,beam:o,tube:a,cyl:c,detail:l,batch:h,lum:d,rnd:u,rand:f,shade:p}=s,x=new _s([[-6,6.33],[0,6.33],[6,6.33],[9.7,5.9],[11,3],[10.13,.22],[9.1,-3.6],[6.2,-4.52],[-.5,-4.45],[-5.1,-4.44],[-9,-3.52],[-10.42,.23],[-8.88,4.93]].map(([S,A])=>De(S,0,A)),!0),g=204,m=1.64,v=[],_,w=h("gravel");function E(S,A){let I=S+.027*Ih(A*1.3)+.019*nf(A*2.3),C=(z,N,L)=>tc(sf(0,1-xr(I-z)*N),1.59)*L;return 1-C(.17,26,.152)-C(.26,42,.19)-C(.291,37,.11)-C(.465,19,.087)-C(.53,31,.116)-C(.581,42,.185)-C(.736,32,.141)-C(.829,28,.193)}let y=d(16771800,1.13);for(let S=0;S<=g;S++){let A=S/g,I=x.getPointAt(A),C=x.getTangentAt(A),z=De(-C.z,0,C.x),N=xr(C.z),L=[],H=36,F=w.p.length/3;for(let O=0;O<=H;O++){let X=O/H,j=X*2-1,$=I.clone().addScaledVector(z,m*j),tt=.011*Ih((I.x+I.z+X)*4)+.015*u()+.019*nf(A*ye*7),Z=.026+.023*(1-j*j)+N*.202*tc(X,4)+tt*.52;(O===0||O===H)&&L.push([$.x,Z+.049,$.z]);let W=(.96+.06*u()-.32*tc(xr(j),4))*E(X,A*ye*2);if(w.vertex($.x,Z,$.z,-z.x*N*X**3*.23,1,-z.z*N*X**3*.23,$.x*.51+.3,$.z*.51+.7,y,W),S&&O){let k=F+O,G=k-H-1;w.i.push(G-1,k,k-1,G-1,G,k)}}if(S)for(let O=0;O<2;O++){let j=O===1&&S>91&&S<169?4471857:S%13===0?of:S%13===1?Pm:12691588;a("hose",...v[O],...L[O],.089,d(j,f(.81,1.18)),9);let $=h("concrete"),tt=$.p.length/3,Z=O?1:-1;for(let[[W,k,G],q]of[[v[O],_],[L[O],z]])$.vertex(W+q.x*.21*Z,0,G+q.z*.21*Z,q.x*Z,.38,q.z*Z,W+G,0,y,.38),$.vertex(W,k-.039,G,q.x*Z,.38,q.z*Z,W+G,k,y,.63);O?$.i.push(tt,tt+2,tt+3,tt,tt+3,tt+1):$.i.push(tt,tt+3,tt+2,tt,tt+1,tt+3)}v=L,_=z}function b(S,A,I,C,z,N){let L=C*.5,H=h("gravel"),F=N/2,O=I+F;for(let tt of[-1,1])t(S+tt*(F+I*.5),z/2,A,I,z,C,"dirt",{slope:"x",sign:-tt});t(S,z/2,A,N,z,C,"dirt");let X=28,j=26,$=[];for(let tt=0;tt<=X;tt++){let Z=(tt/X*2-1)*O,W=S+Z,k=H.p.length/3,G=zb(1,(O-xr(Z))/I),q=.053+G*(z-.038),it=Math.sign(Z)*(1-Math.max(0,Math.min(1,(F+.14-xr(Z))/.28)))*z/I,ht=[];for(let pt=0;pt<=j;pt++){let Ft=pt/j,U=2*Ft-1,st=A+L*U,et=.015*Ih(W*5+st*4)+f(-.009,.009),at=sf(.023,q+et-.051*tc(xr(U),7));if(H.vertex(W,at,st,it,1,U**7*.17,W*.57,st*.57,y,E(Ft,W*.6)*(.99-.17*xr(U)**5)),(pt===0||pt===j)&&ht.push([W,at,st]),tt&&pt){let ct=k+pt,gt=ct-j-1;H.i.push(gt-1,gt,ct,gt-1,ct,ct-1)}}$.push(ht)}for(let tt=0;tt<2;tt++){let Z=tt===0?-1:1,W;for(let k=0;k<=X;k++){let[G,q,it]=$[k][tt],ht=H.p.length/3;W&&a("hose",W[0],W[1]+.071,W[2],G,q+.071,it,.056,11835761,8),W=$[k][tt];for(let pt=0;pt<=6;pt++){let Ft=pt/6,U=it+Z*(Ft*.27+f(-.034,.034))*tc(q,.63),st=sf(0,q*(1-Ft)+f(-.036,.032));if(H.vertex(G,pt===6?0:st,U,0,.21,Z,G*.72,st*.72,y,.84-.33*Ft),k&&pt){let et=ht+pt,at=et-7;tt?H.i.push(at-1,et-1,et,at-1,et,at):H.i.push(at-1,et,et-1,at-1,at,et)}}}}}b(.21,6.33,2.25,3.16,.9375,1.5),b(-2.63,-4.45,2.57,3.16,1.26,2.36),b(4.11,-4.44,1.78,3.02,.62,.94);for(let S of[4.34,8.31]){n("concrete",-4.66,.29,S,.58,.58,.58,15328465,"concrete"),n("trim",-4.66,.55,S,.42,.14,.42,Pm),n("trim",-4.66,1.99,S,.202,2.94,.202,Ph,"metal"),n("trim",-4.66,2.97,S,.249,.49,.261,of),a("trim",-4.66,2.32,S,-4.66,3.31,S+(S<6?.91:-.91),.053,Ph);for(let I of[-1,1])i("warning",-4.66+.114*I,.92,S,I,0,.19,.46),i("flag",-4.66+.114*I,1.71,S,I,0,.192,.95)}let M=-4.66;n("trim",M,3.19,6.325,.35,.91,4.56,Ph,"metal");for(let S of[-1,1])i("track",M+.19*S,3.19,6.325,S,0,4.49,.86);n("trim",M,2.66,6.32,.31,.25,1.36,Bb);for(let S=-2;S<=2;S++)c(S===2?"tube":"trim",M,2.68,6.32+S*.246,.082,.345,S===2?13390893:7612452,"x");r("flag",M,.089,6.325,1.01,3.11,16777215);function T(S,A,I,C){for(let N=0;N<I;N++){let L=S+(N-(I-1)*.5)*1.45,H=d(N%3===2?14669760:of,f(.84,1.1));n("trim",L,.122,A,1.41,.235,.564,H),n("trim",L,.43,A,1.411,.57,.33,H);for(let F of[-1,1]){n("trim",L+F*.6,.399,A,.16,.646,.452,H);for(let O=-2;O<3;O++)n("rubber",L+O*.21,.423,A+F*.169,.09,.181,.012,Ph);n("trim",L+F*.42,.72,A,.228,.026,.19,rf)}if(C){for(let F of[-.7,.7])a("trim",L+F,.72,A,L+F,1.291,A,.023,rf);for(let F of[.752,1.27])a("trim",L-.7,F,A,L+.7,F,A,.024,rf);i("grid",L,1.01,A,0,1,1.38,.506),t(L,.99,A,1.413,.58,.05,"metal")}}t(S,.36,A,I*1.45,.72,.48,"metal")}T(6.43,8.52,3,!0),T(-8.62,8.88,4,!1),T(6.17,-6.94,4,!1),T(-8.59,-6.78,3,!0),T(-4.73,2.03,3,!0);for(let[S,A,I]of[[11.86,-1.08,5],[11.13,-1.7,3],[10.4,-2.28,4],[-12.87,4.5,5],[-12.01,4.48,7],[-12.45,5.23,3],[9.24,9.71,4],[8.36,9.87,3],[-2,3.83,4],[-1.1,3.81,5],[2.17,-6.88,3],[1.33,-6.85,6],[-5.9,-1.12,8],[-5.04,-.77,4]]){for(let C=0;C<I;C++){let z=S+f(-.038,.038),N=A+f(-.038,.038),L=.122+C*.24,H=C===I-2&&u()<.44?10176568:d(2631722,f(.71,1.4)),F=h("tire",z,N),O=20,X=[[.237,-.092,-1,0,.06],[.285,-.117,-.31,-.96,.24],[.384,-.117,.11,-1,.14],[.413,-.089,.83,-.59,.12],[.423,0,1,0,.51],[.413,.089,.83,.59,.88],[.384,.117,.11,1,.93],[.285,.117,-.31,.96,.87],[.237,.092,-1,0,.97]],j=F.p.length/3,$=u()*ye;for(let tt=0;tt<=O;tt++){let Z=tt*ye/O+$,W=nf(Z),k=Ih(Z);for(let G=0;G<X.length;G++){let[q,it,ht,pt,Ft]=X[G];if(F.vertex(z+W*q,L+it,N+k*q,W*ht,pt,k*ht,tt/O,Ft,H,q<.27?.54:.9),tt){let U=j+tt*X.length+G,st=U-X.length,et=(G+1)%X.length-G;F.i.push(st,st+et,U,U,st+et,U+et)}}}}t(S,.12*I,A,.812,.24*I,.812,"metal")}Im(s,x)}var{cos:Lh,sin:Es,abs:Fm,floor:JA}=Math;function Dm(s,t){let{box:e,wall:n,label:i,plan:r,beam:o,cyl:a,tube:c,aabb:l,shade:h,lum:d,rand:u,rnd:f,detail:p}=s,x=7698802,g=3491138,m=2434601,v=10242102,_=14472636,w=12231559,E=14723415;function y(b,M,T,S=0,A=0){let{b:I,tag:C,pin:z,pt:N}=t(b,S,M,T),L=A===2?1.4:.61;if(A===2){I("trim",0,1.68,.029,L,.81,.059,g),I("wood",0,1.68,.066,L-.049,.764,.024,13084026),C("poster",-.371,1.68,.091,.49,.637);for(let F=0;F<3;F++){let O=-.01+.24*F,X=u(1.61,1.83);C("paper",O,X,.091,.217,.34,d(_,u(.71,1.4))),z(O,X+.156,.099,.014,.019,v)}C("paper",.153,1.454,.1,.274,.137)}else if(A===1)C("poster",-.08,1.731,.018,.553,.839),C("paper",.368,1.542,.016,.282,.382);else{I("trim",0,1.59,.081,L,.86,.16,x),I("trim",0,1.588,.174,L-.043,.815,.038,g),I("trim",.196,1.517,.214,.035,.191,.045,m),I("satin",-.064,1.781,.207,.238,.133,.029,x),C("warning",-.063,1.775,.23,.207,.096);for(let F=0;F<6;F++)I("trim",-.023,1.263+F*.031,.207,.316,.012,.015,m);for(let F of[-1,1]){for(let O of[1.224,1.959])z(.245*F,O,.197,.015,.027);c("trim",...N(.16*F,2.019,.073),...N(.16*F,3.24,.073),.036,x),I("trim",F*.159,2.54,.065,.102,.051,.143,m),I("trim",F*.139,.363,.053,.122,.218,.102,H()),c("trim",...N(.14*F,.431,.062),...N(.14*F,1.17,.062),.019,m)}C("stain1",.05,1.43,.014,1.25,2.58)}function H(){return d(_,u(.61,.93))}}for(let b of[[16.87,10.75,3],[-16.87,-6.71,1],[-17.139,-2.74,3,0,1],[-17.15,7.36,3],[-22.49,-.65,0,0,2],[-24.67,2.61,1,0,1],[-23,-.94,2],[24.77,1.31,3,0,2],[17.15,-2.96,1],[19.07,2.56,2,0,1],[24.71,9.57,3,0,1],[-11.95,11.36,2,0,1],[3.73,11.36,2],[10.13,11.651,0,0,1],[-8.76,11.65,0,0,2],[20.1,11.65,0],[12.11,17.7,2,0,1],[-11.46,17.69,2],[-5.01,17.7,2,0,1],[-12.13,-13.051,0,3.2],[10.38,-13.05,0,3.2,2],[3.95,-13.05,0,3.2,1],[-2.48,-17.79,0,3.2,2],[-15.61,-17.71,0,0,1],[-5.23,-12.96,2,0,1]])y(...b);for(let b of[-1,1]){for(let M of[-7,-3,1,5,9]){e("trim",21*b,3.226,M,7.82,.098,.135,x),e("trim",21*b,3.148,M,7.8,.04,.22,g);for(let T of[-1.24,1.24])e("trim",21*b+T,2.994,M,.052,.303,.046,g),e("satin",21*b+T,2.869,M,.057,.056,.13,x);e("trim",21*b,2.832,M,2.55,.054,.118,x)}for(let M of[19.71,22.82])e("trim",M*b,3.17,1.46,.073,.067,19.73,g),e("trim",M*b+.12,3.17,1.46,.053,.056,19.73,x);for(let M of[-6.51,3.8,8.45]){let T=21*b,S=(A,I)=>[T-.82+Es(A*3)+I,3.01-Es(A*3.142)*.52,M+A*1.97];for(let A of[0,1]){let[I,C,z]=S(A,0);e("trim",I+.022,C+.151,z,.115,.32,.07,x),e("trim",I+.022,C,z,.22,.111,.123,g)}for(let A of[0,.05])for(let I=0;I<9;I++)c("rubber",...S(I/9,A),...S((I+1)/9,A),.012,A?v:m,5)}}for(let b of[-23,-18,-12,-6,0,6,12,18,23])e("trim",b,3.362,14.7,.174,.183,6.38,x),e("trim",b,3.248,14.7,.276,.059,6.38,g);for(let b of[12.64,12.81,13.32,15.97]){a("trim",0,3.093,b,.052,49.89,b===12.81?v:x,"x",7);for(let M=-24;M<25;M+=3)e("trim",M,3.168,b,.041,.24,.154,g)}for(let[b,M,T]of[[-11.04,10.33,0],[4.74,10.67,0],[16.47,7.23,1.57],[16.49,-1.29,1.57],[-12.35,-10.36,0],[9.43,-10.26,0],[4.39,14.57,1.57],[23.16,8.36,1.57],[22.81,-4.36,1.57],[-11.38,14.1,1.57]])r("drain",b,.007,M,2.44,1.68,16777215,T),r("grate",b,.01,M,1.096,.384,_,T);i("lane",16.869,1.66,2.864,-1,0,1.67,.77),i("arrows",0,1.665,-12.647,0,1,2.53,.844),i("mural",-7.67,1.98,17.627,0,-1,3.72,2.12),i("graffB",11.69,1.42,-12.66,0,1,2.81,1.87),i("graffC",20.47,2.04,17.634,0,-1,4.61,2.51),i("graffA",-22.34,4.93,-17.62,0,1,4.09,2.17),i("tag1",18.68,4.87,-17.62,0,1,4.39,2.48),r("lane",13.441,.01,13.091,2.54,1.07,14931118),r("arrows",-.773,.008,15.49,1.98,.846,_);for(let b of[-1,1])for(let M=0;M<4;M++){let T=b*13.2;r("warning",T,.16*(5*M+1)+.006,-1.917-1.7*M,1.91,.119,_)}for(let b of[-1,1]){let M=-9.67+.114*b;a("trim",0,2.426,M,.098,49.95,b<0?x:v,"x",9);for(let T=-24;T<25;T+=3)a("trim",T,2.426,M,.13,.073,g,"x",8),e("trim",T,2.61,M,.047,.464,.073,g)}for(let b of[-21,-15,-8,8,15,21])i("warning",b,1.68,-8.866,0,1,.419,.377),i("stain2",b,1.8,-8.87,0,1,.436,1.649);for(let b=0;b<11;b++){for(let M of[18.57,22.75])e("plain",M,.004,-7.11+1.52*b,.061,.01,1.04,d(E,u(.63,.99)));for(let M of[-16.68,-14.29])e("plain",-19.84+3.92*b,3.203,M,1.48,.009,.049,d(w,u(.48,1.08)))}p(1,()=>{for(let[b,M,T]of[[-18.7,5.58,.42],[18.94,1.08,-.48],[21.51,-1.38,.42],[16.71,16.18,2.41],[-9.26,15.77,2.96],[-22.47,-12.11,1.16],[-21.92,-4.61,.72],[11.66,-10.54,.93],[8.11,9.72,.68]]){let S=A=>{let I=A*1.61-.76+.35*Es(4*A*ye),C=Es(A*7)*.3+.36*Lh(A*4*ye);return[b+I*Lh(T)+C*Es(T),.018+Fm(Es(A*6*ye))*.016,M-I*Es(T)+C*Lh(T)]};for(let A=0;A<73;A++)c("rubber",...S(A/73),...S((A+1)/73),.014,m,4);e("trim",...S(1),.121,.058,.063,v),e("trim",...S(0),.094,.048,.082,g)}for(let b=0;b<81;b++){let M=u(-24.39,24.39),T=u(-17.53,17.53);if(Fm(M)<15&&T<10.54&&T>-7.64)continue;let S=u(.57,1.85);if(r("drain",M,.006,T,S*2,S*1.7,_,f()*ye),b%2===0&&r("crack"+b%3,M,.009,T,S*1.5,S,d(_,.75),f()*ye),b%5===1&&r("wear",M,.012,T,1.4,1.71,_,f()*ye),b%3===0)for(let A=0;A<3;A++)r(A===1?"poster":"paper",M+u(-.4,.4),.014+A*.001,T+u(-.44,.44),.196,.274,d(w,u(.76,1.69)),u(0,ye));for(let A=0;A<13;A++){let I=u(.016,.097),C=M+u(-1,1),z=T+u(-.75,.75);e("plain",C,.008,z,I,.016,I*u(.34,1.06),d(A%2?w:g,u(.49,1.38)),null,f()*ye)}}for(let b=0;b<16;b++)r("drain",u(-23,23),3.205,u(-17.28,-9.14),2.06,1.41,w,f()*ye)});for(let b of[-23.44,-20.84]){a("trim",b,1.17,15.12+.124,.058,.408,g,"z",8),a("trim",b,1.17,15.12,.247,.044,v,"z",18,.247,.217);for(let S=0;S<5;S++){let A=S*ye/5;c("trim",b,1.17,15.12,b+.231*Lh(A),1.17+.231*Es(A),15.12,.021,v,6)}a("satin",b,1.17,15.12-.036,.068,.056,x,"z",7)}}var{sin:Ub,cos:Ob,abs:kb,PI:Nm,floor:Vb}=Math,yr=14998984,vr=11248531,Be=6186850,wn=3425864,zm=14195005,_r=10373940,ec=2368548,Gb=1382425;var Hb=5472899;function Bm(s){let{aabb:t,box:e,plan:n,wall:i,label:r,tube:o,beam:a,cyl:c,detail:l,rand:h,rnd:d,shade:u,lum:f,prop:p}=s;function x(b,M,T,S=0){let A=Math.round(Ub(S*Nm/2)),I=Math.round(Ob(S*Nm/2)),C=(F,O,X)=>[b+F*I+X*A,M+O,T-F*A+X*I];return{pt:C,b:(F,O,X,j,$,tt,Z,W,k)=>e(F,...C(O,X,j),A?Z:$,tt,A?$:Z,W,k),collision:(F,O,X,j,$,tt,Z)=>t(...C(F,O,X),A?tt:j,$,A?j:tt,Z),tag:(F,O,X,j,$,tt,Z)=>r(F,...C(O,X,j),A,I,$,tt,Z),pin:(F,O,X,j,$,tt=vr)=>c("trim",...C(F,O,X),j,$,tt,A?"x":"z",6),nx:A,nz:I}}function g(b,M,T,S=1.2,A=1.02,I=1.2){let C=f(15853516,h(.69,1.06));e("wood",b,M+A/2,T,S-.08,A-.02,I-.08,C),t(b,M+A/2,T,S,A,I,"wood");for(let z of[-1,1]){for(let N of[-1,1])e("wood",b+z*(S/2-.064),M+A/2,T+N*(I/2-.06),.126,A,.116,yr),e("wood",b+z*(S/2-.061),M+A/2+N*(A/2-.061),T,.125,.118,I,yr),e("wood",b,M+A/2+N*(A/2-.061),T+z*(I/2-.061),S-.25,.115,.12,yr);a("wood",b-S/2+.078,M+.12,T+z*(I/2-.015),b+S/2-.078,M+A-.12,T+z*(I/2-.015),.053,.13,14669247)}l(1,()=>{r("paper",b+S/2-.03,M+A*.58,T+.124,1,0,.31,.33),r("paper",b-S/2+.03,M+A*.41,T-.137,-1,0,.296,.315)})}function m(b,M,T,S=1,A=0){let{pt:I,b:C,collision:z,tag:N,pin:L}=x(b,A,M,T),H=2.16;for(let F=0;F<=S;F++){let O=(F-S*.5)*H;for(let X of[-.401,.397])C("trim",O,1.15,X,.07,2.3,.073,wn),C("trim",O,.039,X,.151,.081,.133,Be);a("trim",...I(O,.16,-.39),...I(O,1.988,.395),.046,.03,Be),a("trim",...I(O,.16,.39),...I(O,1.988,-.395),.046,.03,Be),l(2,()=>{for(let X=0;X<19;X++)L(O,.12+X*.113,.44,.011,.013,ec)})}for(let F=0;F<S;F++){let O=(F+.5-S*.5)*H;z(O,1.08,0,H,2.16,.84,"metal");for(let X=0;X<4;X++){let j=.18+X*.62;C("wood",O,j-.038,0,H,.074,.85,13285530);for(let Z of[-1,1])C("trim",O,j-.049,Z*.43,H,.091,.048,_r);let $=2+Vb(3*d()),tt=(H-.16)/$;for(let Z=0;Z<$;Z++){let W=O+(Z-($-1)/2)*tt,k=h(.22,.49),G=h(.49,.73),q=f(d()<.27?8423817:12162407,h(.71,1.14));X===3&&d()<.68||(C("plain",W,j+k/2,0,tt-.032,k,G,q),C("trim",W,j+k*.57,G*.502,.073,k*.86,.014,f(q,.68)),l(1,()=>{C("plain",W,j+k-.013,0,tt-.017,.034,G+.016,q),C("plain",W-tt*.227,j+k*.54,G*.51,.104,.079,.009,yr),d()<.6&&N("paper",W+tt*.2,j+k*.419,G*.52,.121,.13)}))}}}}function v(b,M,T,S=1){for(let A=0;A<S;A++){let I=M+A*.155;for(let C=-1;C<=1;C++)e("wood",b+C*.53,I+.077,T,.11,.141,.99,13154450),e("wood",b,I+.019,T+C*.417,1.21,.038,.153,14602428);for(let C=-3;C<=3;C++)e("wood",b+.005,I+.141,T+C*.144,1.22,.03,.109,f(14996152,h(.72,1.12)))}t(b,M+.078*S,T,1.22,.156*S,1,"wood")}for(let b of[-17.8,-6.24,3.11,12.71,21.04])m(b,-17.09,0,2);m(-23.96,-12.11,1,2),m(24.08,-13.44,-1,2),m(-5.91,-11.99,0,2),m(3.89,-11.99,0,1);for(let[b,M,T]of[[-19,-10.35,2],[-16.08,-10.42,1],[18.83,-10.67,2],[-.44,-14.91,1],[11.5,-11.73,1],[-12.54,-14.07,2],[-12.78,16.33,2],[-18.38,13.66,1],[14.41,16.82,1],[23.99,14.47,2],[-14.31,3,1]])g(b,0,M,1.26,.963,1.27),T===2&&g(b+.063,.963,M-.1,.98,.91,1.04);v(19.97,0,-10.65,4),v(-17.6,0,-10.25,5),v(-1.51,0,-11.42,3),v(19.57,0,16.87,8),v(-15.07,0,4.16,3);function _(b,M,T,S,A=4,I=6452339){let{b:C,pin:z,tag:N,collision:L}=x(b,M,T,S);L(0,1.003,0,A*.535,2.006,.57,"metal"),C("trim",0,1.007,0,A*.535,1.98,.56,wn);for(let H=0;H<A;H++){let F=(H-(A-1)*.5)*.535;C("trim",F,1.02,.295,.526,1.913,.055,f(I,h(.72,1.12))),C("satin",F+.182,.99,.331,.039,.177,.034,Be),C("trim",F,1.639,.333,.131,.077,.025,vr),l(1,()=>{for(let O of[-1,1])for(let X=0;X<4;X++)C("trim",F,1+O*(.718+X*.047),.324,.256,.021,.017,wn);z(F+.18,1.013,.357,.017,.021,Gb),d()<.7&&N("paper",F-.05,1.384,.333,.18,.198);for(let O of[.41,1.44])C("trim",F-.247,O,.33,.043,.073,.018,Be)})}}function w(b,M,T,S,A=1,I=!0){let{b:C,collision:z,pt:N,tag:L,pin:H}=x(b,M,T,S),F=A*1.94;C("wood",0,.813,0,F,.086,.862,15260092),C("trim",0,.759,.409,F,.067,.048,Be);for(let O=0;O<=A;O++)C("trim",(O-A*.5)*(F-.09)/A,.381,0,.065,.765,.767,wn);z(0,.427,0,F,.854,.861,"wood");for(let O=0;O<A;O++){let X=(O-(A-1)*.5)*1.94;C("trim",X-.617,.395,0,.597,.693,.754,Be);for(let j=0;j<3;j++){let $=.184+j*.216;C("trim",X-.617,$,.392,.577,.193,.036,11578512),C("trim",X-.617,$+.036,.431,.176,.029,.041,wn)}I&&(C("trim",X+.174,.905,-.105,.35,.095,.318,vr),C("trim",X+.174,1.141,-.118,.437,.392,.404,10722951),C("trim",X+.174,1.136,.083,.488,.412,.103,12366750),C("rubber",X+.174,1.143,.14,.415,.331,.038,ec),C("satin",X+.174,1.146,.158,.374,.292,.027,1450791),C("trim",X+.174,.88,.299,.476,.046,.169,vr),z(X+.174,1.105,0,.484,.524,.414,"metal"),l(2,()=>{for(let j=0;j<5;j++)C("trim",X+.174,.904,.243+.027*j,.446,.014,.012,wn);H(X+.338,.959,.147,.01,.031,Hb);for(let j=0;j<7;j++)C("trim",X+.174,1.342,.015-j*.029,.292,.016,.013,Be)})),l(1,()=>{for(let j=0;j<5;j++)C("plain",X-.62+j*.005,.893+j*.066,-.133,.34,.065,.43,[_r,Be,vr,wn,zm][j]);for(let j=0;j<2;j++){let[$,tt,Z]=N(X+.701+j*.126,.936,-.175+d()*.29);c("trim",$,tt,Z,.056,.16,j?ec:_r,"y",10),c("satin",$,tt+.079,Z,.05,.014,E,"y",10)}})}}let E=9607573;function y(b,M,T,S){let{b:A,pt:I,collision:C}=x(b,M,T,S);A("trim",0,.467,0,.434,.078,.463,wn),A("trim",0,.827,-.214,.439,.253,.059,7881523);for(let z of[-1,1])o("trim",...I(z*.17,.009,-.228),...I(z*.17,.9,-.214),.019,Be),o("trim",...I(z*.17,.007,.218),...I(z*.17,.499,.18),.019,Be);C(0,.475,0,.44,.95,.461,"metal")}w(-17.79,0,5.29,-1,2),y(-18.75,0,4.5,-1),y(-19.12,0,6.78,-1),_(-24.19,0,6.55,1,6),w(-22.61,0,.006,0),w(-24,0,-4.77,1,2),y(-22.61,0,-5,1),y(-22.57,0,-3.37,1),_(-18.22,0,-1.37,2,3,8616293),_(-23.19,0,10.92,2,5),w(-20.94,0,3.4,2,1,!1),w(1.49,3.2,-13.9,2,2),y(2.42,3.2,-14.93,2),y(.27,3.2,-14.86,2),w(10.87,3.2,-17.24,0,2),_(-9.1,3.2,-17.39,0,8),_(5.41,3.2,-17.38,0,5),_(-3.18,3.2,-13.77,2,6,9921356);for(let b of[-20.83,-16.84,-6.19,6.27,17.44,21.35]){let M=kb(b)>13?-11.41:-12.29,T=b>0?7554863:3037800;for(let S=-2;S<=2;S++){let A=b+S*.642;e("trim",A,3.649,M,.597,.101,.492,T),e("trim",A,3.915,M-.22,.597,.518,.073,T),e("trim",A,3.435,M,.074,.451,.118,Be),e("trim",A,3.23,M,.319,.06,.231,Be),l(1,()=>e("plain",A,4.082,M-.176,.126,.052,.011,yr))}t(b,3.696,M,3.19,.992,.498,"metal")}g(-23.72,3.2,-10.77),g(-15.43,3.2,-16.6),g(15.3,3.2,-13.81),v(21.72,3.2,-15.31,4),m(23.91,-15.29,-1,2,3.2),_(23.97,0,-5.47,-1,6,8280384),m(23.94,7.14,-1,3),w(23.91,0,-.075,-1,2,!1),w(18.32,0,2.06,2,1,!1),w(18.09,0,10.69,2),y(18.92,0,9.83,2),v(19.27,0,-7.63,4),g(20.38,0,-7.5);for(let[b,M,T]of[[20.58,-2.12,-1],[20.02,6.4,1],[23.67,12.33,0],[-16.94,16.29,0]]){let{b:S,pt:A,collision:I}=x(b,0,M,T);I(0,.526,0,1.43,1.052,.696,"metal"),S("trim",0,.542,0,1.388,.887,.662,_r);for(let C=0;C<5;C++){let z=.216+C*.147;S("trim",0,z,.344,1.23,.127,.041,10437426),S("satin",0,z+.048,.375,1.185,.035,.044,Be)}S("metal",0,1.016,0,1.43,.067,.714,12897990);for(let C of[-1,1])for(let z of[-1,1])c("rubber",...A(.58*C,.084,.246*z),.085,.061,ec,"x");l(1,()=>{for(let C=0;C<8;C++)S("trim",h(-.56,.51),1.067,h(-.28,.25),h(.055,.17),.04,.033,C%2?vr:Be)})}for(let b of[18.19,23.18]){let M=b<20?7.78:-3.58;e("metal",b,1.074,M,.34,2.149,.49,12290925,"metal"),e("trim",b,2.07,M,.406,.294,1.56,zm),e("trim",b,.093,M,.72,.183,.931,Be),r("warning",b-.178,1.039,M,-1,0,.455,.91);for(let T of[-.29,.29])c("trim",b,1.05,M+T,.038,1.96,wn);c("trim",b,1.77,M+.57,.044,.41,ec),c("satin",b,1.533,M+.57,.093,.108,Be,"y",10,.093,.038)}for(let b of[-23.44,-20.84]){c("metal",b,1.58,16.45,.971,2.68,12436148,"y",20),t(b,1.475,16.45,1.81,2.95,1.81,"metal");for(let T of[.301,1.68,2.84])c("trim",b,T,16.45,.995,.112,Be,"y",20);for(let T of[-1,1])e("trim",b+.48*T,.156,16.45,.17,.315,1.32,wn);for(let T of[-.19,.19])c("trim",b+T,2.49,16.45-1.12,.063,1.36,T<0?wn:_r),c("trim",b+T,1.86,16.45-1.08,.065,.49,wn,"z"),c("trim",b+T,1.86,16.45-1.326,.134,.031,11354672,"z",10,.134,.098);r("paper",b,1.123,16.45-.989,0,-1,.539,.568)}for(let b=0;b<4;b++){let M=b===2?_r:Be,T=15.45+b*.27;c("trim",-17.54,3.07,T,.101,14.54,M,"x"),c("trim",-10.67,1.52,T,.099,3.084,M);for(let S of[.47,.612,1.93,2.58])c("trim",-10.67,S,T,.129,.081,wn)}_(-5.16,0,17.37,2,7,8741707),_(2.69,0,17.42,2,5),w(-2,0,12.26,0,2,!1),y(-3.27,0,13.43,0),m(5.61,12.27,0),m(15.41,12.29,0),m(10.29,13.19,1),w(16.8,0,16.94,2,1,!1),g(11.87,0,14.51);for(let[b,M,T]of[[-22.6,-14.6,0],[-1.72,-16.89,0],[-6.07,-16.91,3.2],[12.83,-11.3,0],[15.97,3,0],[-15.68,-1.66,0],[-10.9,9.84,0],[24.09,16.83,0],[8.28,13.26,0],[15.71,-16.73,3.2]]){let S=d()<.4?5079165:10045229;c("trim",b,T+.485,M,.312,.97,S,"y",16),t(b,T+.485,M,.613,.97,.613,"metal");for(let A of[.026,.343,.677,.957])c("trim",b,T+A,M,.326,.044,A>.9?wn:Be,"y",16);c("satin",b+.211,T+.99,M,.054,.038,wn,"y",8)}for(let[b,M,T=0]of[[8.26,3.76],[14.92,1.41],[-12.46,7.58],[-5.53,.53],[-16.11,-6.1],[-20.6,-2.78],[18.47,-4.35],[20.32,7.66],[18.51,14.93],[-8.68,15.81],[-16.55,13.62],[3.53,-10.44],[-5.13,-14.36],[-10.61,-12.18,3.2],[14.82,-10.32,3.2],[5.77,-14.28,3.2]])if(d()<.55){let S=d()<.5?4685193:_r;p(b,T+.316,M,.427,.628,.427,"metal",6,()=>{c("trim",0,0,0,.202,.621,S,"y",12);for(let A of[-.298,-.122,.122,.298])c("trim",0,A,0,.214,.027,A>.29?vr:Be,"y",12);c("trim",.108,.312,0,.043,.021,Be,"y",8)})}else p(b,T+.242,M,.541,.48,.488,"wood",4,()=>{e("wood",0,0,0,.52,.467,.462,15193521);for(let S of[-1,1])for(let A of[-1,1])e("wood",.238*S,0,.21*A,.061,.482,.068,yr);for(let S of[-1,1])e("wood",0,.22*S,0,.534,.041,.49,yr)});Dm(s,x)}function Wb(s,t,e){return e<-8.5?t>=3?"North Gallery":"Storage":e>11.5?s<-10.19?"Boiler Room":s>9.06?"Pit Lane":"South Arcade":s<-17?"Timing Office":s>17?"Workshop":"Track Hall"}function Um(s={}){let t=Mm(s);Am(t),t.reseed(88712),Lm(t),t.reseed(211726),Bm(t),t.finish();let{group:e,boxes:n,props:i,update:r,dispose:o}=t,a={x:10.73,y:1.37,z:9.11,yaw:.422,pitch:.073},c=[[10.5,0,8.8,.46],[-11.25,0,-6.76,-2.39],[9.9,3.2,-11,2.64],[-11,3.2,-10.62,-2.71],[-14.8,0,8.92,-.81],[22.4,0,-6.66,1.87],[-21.71,0,8.94,-1.11],[21.26,0,9.83,.61],[-22.09,0,-6.4,-2.42],[-21.92,0,14.34,-.67],[5.32,0,15.54,.28],[-9.97,0,-15.83,-2.89],[8.26,0,-15.8,2.93],[21.57,0,15.2,.78],[3.72,3.2,-15.44,-2.75],[-15.5,0,-13.5,-1.94],[-6.92,0,14.5,-.32],[13.26,0,.11,.56],[17.1,0,-14.73,2.11],[-18.99,3.2,-15.88,-2.21]].map(([h,d,u,f])=>({x:h,y:d,z:u,yaw:f})),l=[[6,1.43,6.02],[10.62,1.56,1.13],[14.75,1.44,-.5],[6.38,1.53,-5.77],[2.21,1.44,-1.91],[4.27,1.52,9.13],[-2.9,1.55,7.65],[-8.73,1.61,5.42],[-13.31,1.42,2.48],[-10.18,1.57,-5.33],[-4.61,1.33,-6.39],[.57,1.57,-9.75],[7.62,1.46,-11.26],[12.21,1.36,5.43],[-6.31,4.66,-10.91],[4.37,4.65,-11.73],[-2.8,1.28,2.44],[-15.35,1.74,-3.37]].map(([h,d,u])=>({x:h,y:d,z:u}));return{group:e,boxes:n,props:i,update:r,dispose:o,spawns:c,targets:l,hero:a,room:Wb}}var oc=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},Cs=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new P);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new P);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],x=i[0],g=i[1],m=i[2],v=i[3],_=i[4],w=i[5],E=i[6],y=i[7],b=i[8];return r[0]=o*x+a*v+c*E,r[1]=o*g+a*_+c*y,r[2]=o*m+a*w+c*b,r[3]=l*x+h*v+d*E,r[4]=l*g+h*_+d*y,r[5]=l*m+h*w+d*b,r[6]=u*x+f*v+p*E,r[7]=u*g+f*_+p*y,r[8]=u*m+f*w+p*b,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new P);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=qb,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do d=h-l,i[d+n*r]+=i[d+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let u=i[r+n*o]/i[r+n*r];l=h;do d=h-l,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--l)}}while(--a);r=2;do{o=r-1;do{let u=i[r+n*o]/i[r+n*r];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--l)}while(o--)}while(--r);r=2;do{let u=1/i[r+n*r];l=n;do d=n-l,i[d+n*r]=i[d+n*r]*u;while(--l)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,d=e*c,u=n*a,f=n*c,p=i*c,x=r*o,g=r*a,m=r*c,v=this.elements;return v[0]=1-(u+p),v[1]=h-m,v[2]=d+g,v[3]=h+m,v[4]=1-(l+p),v[5]=f-x,v[6]=d-g,v[7]=f+x,v[8]=1-(l+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},qb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],P=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Cs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Xb,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=Yb;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Om),Om.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};P.ZERO=new P(0,0,0);P.UNIT_X=new P(1,0,0);P.UNIT_Y=new P(0,1,0);P.UNIT_Z=new P(0,0,1);var Xb=new P,Yb=new P,Om=new P,Gn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new P,this.upperBound=new P,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,km),l=km),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Vm,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Vm,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(p<0||f>p)}},km=new P,Vm=[new P,new P,new P,new P,new P,new P,new P,new P],Uh=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Oh=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},Mn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new P),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=jb,i=Zb;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new P);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,d=l*i+c*n-o*r,u=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+d*-c-u*-a,e.y=d*l+f*-a+u*-o-h*-c,e.z=u*l+f*-c+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,d=t.w,u,f,p,x,g;return f=i*c+r*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),x=Math.sin((1-e)*u)/p,g=Math.sin(e*u)/p):(x=1-e,g=e),n.x=x*i+g*c,n.y=x*r+g*l,n.z=x*o+g*h,n.w=x*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*l),i.y+=u*(o*d+a*c-r*h),i.z+=u*(a*d+r*l-o*c),i.w+=u*(-r*c-o*l-a*h),i}},jb=new P,Zb=new P,$b={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Bt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Bt.idCounter=0;Bt.types=$b;var de=class s{constructor(t){t===void 0&&(t={}),this.position=new P,this.quaternion=new Mn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),n.vsub(t,i),e.conjugate(Gm),Gm.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new P),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new P),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Gm=new Mn,ac=class s extends Bt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Bt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new P;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new P;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new P,o=new P;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new P,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),r.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],g=new P;g.copy(x),r.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new P,h=new P,d=new P,u=new P,f=new P,p=new P,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],l);let v=g.testSepAxis(l,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(l))}else{let m=a?a.length:g.faces.length;for(let v=0;v<m;v++){let _=a?a[v]:v;l.copy(g.faceNormals[_]),n.vmult(l,l);let w=g.testSepAxis(l,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(l))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){r.vmult(t.uniqueAxes[m],h);let v=g.testSepAxis(h,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}else{let m=c?c.length:t.faces.length;for(let v=0;v<m;v++){let _=c?c[v]:v;h.copy(t.faceNormals[_]),r.vmult(h,h);let w=g.testSepAxis(h,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();let _=g.testSepAxis(p,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,af),s.project(e,t,r,o,cf);let c=af[0],l=af[1],h=cf[0],d=cf[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(t,e){let n=new P,i=new P;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new P,l=new P,h=new P,d=new P,u=new P,f=new P,p=new P,x=new P,g=this,m=[],v=i,_=m,w=-1,E=Number.MAX_VALUE;for(let S=0;S<g.faces.length;S++){c.copy(g.faceNormals[S]),n.vmult(c,c);let A=c.dot(t);A<E&&(E=A,w=S)}if(w<0)return;let y=g.faces[w];y.connectedFaces=[];for(let S=0;S<g.faces.length;S++)for(let A=0;A<g.faces[S].length;A++)y.indexOf(g.faces[S][A])!==-1&&S!==w&&y.connectedFaces.indexOf(S)===-1&&y.connectedFaces.push(S);let b=y.length;for(let S=0;S<b;S++){let A=g.vertices[y[S]],I=g.vertices[y[(S+1)%b]];A.vsub(I,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[w]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(A),n.vmult(f,f),e.vadd(f,f);let C=y.connectedFaces[S];p.copy(this.faceNormals[C]);let z=this.getPlaneConstantOfFace(C);x.copy(p),n.vmult(x,x);let N=z-x.dot(e);for(this.clipFaceAgainstPlane(v,_,x,N);v.length;)v.shift();for(;_.length;)v.push(_.shift())}p.copy(this.faceNormals[w]);let M=this.getPlaneConstantOfFace(w);x.copy(p),n.vmult(x,x);let T=M-x.dot(e);for(let S=0;S<v.length;S++){let A=x.dot(v[S])+T;if(A<=r&&(console.log(`clamped: depth=${A} to minDist=${r}`),A=r),A<=o){let I=v[S];if(A<=1e-6){let C={point:I,normal:x,depth:A};a.push(C)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let d=new P;d.copy(l),e.push(d)}else{let d=new P;c.lerp(l,r/(r-o),d),e.push(d)}else if(o<0){let d=new P;c.lerp(l,r/(r-o),d),e.push(d),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new P);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new P);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,d,u=new P;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(o===void 0||p.x<o)&&(o=p.x),(l===void 0||p.x>l)&&(l=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(c===void 0||p.z<c)&&(c=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new P);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new P;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new P;t.vsub(l,h);let d=c.dot(h),u=new P;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=Jb,c=0,l=0,h=Qb,d=t.vertices;h.setZero(),de.vectorToLocalFrame(n,i,e,a),de.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>c&&(c=p),p<l&&(l=p)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},af=[],cf=[],Kb=new P,Jb=new P,Qb=new P,cc=class s extends Bt{constructor(t){super({type:Bt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=P,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new ac({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new P),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)As.set(r[o][0],r[o][1],r[o][2]),e.vmult(As,As),t.vadd(As,As),n(As.x,As.y,As.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Li[0].set(r.x,r.y,r.z),Li[1].set(-r.x,r.y,r.z),Li[2].set(-r.x,-r.y,r.z),Li[3].set(-r.x,-r.y,-r.z),Li[4].set(r.x,-r.y,-r.z),Li[5].set(r.x,r.y,-r.z),Li[6].set(-r.x,r.y,-r.z),Li[7].set(r.x,-r.y,r.z);let o=Li[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Li[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},As=new P,Li=[new P,new P,new P,new P,new P,new P,new P,new P],wf={DYNAMIC:1,STATIC:2,KINEMATIC:4},Mf={AWAKE:0,SLEEPY:1,SLEEPING:2},ee=class s extends Oh{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new P,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new P,this.previousPosition=new P,this.interpolatedPosition=new P,this.initPosition=new P,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new P,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new P,this.force=new P;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new P,this.quaternion=new Mn,this.initQuaternion=new Mn,this.previousQuaternion=new Mn,this.interpolatedQuaternion=new Mn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new P,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new P,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new P,this.invInertia=new P,this.invInertiaWorld=new Cs,this.invMassSolve=0,this.invInertiaSolve=new P,this.invInertiaWorldSolve=new Cs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new P(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new P(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Gn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new P,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new P),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new P),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new P,r=new Mn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=tw,o=ew,a=this.quaternion,c=this.aabb,l=nw;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=iw,i=sw;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=ow;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=aw,i=cw;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=lw;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=hw;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=uw,i=dw;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=fw;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),cc.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new P;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,x=this.angularFactor,g=c.x*x.x,m=c.y*x.y,v=c.z*x.z;r.x+=t*(p[0]*g+p[1]*m+p[2]*v),r.y+=t*(p[3]*g+p[4]*m+p[5]*v),r.z+=t*(p[6]*g+p[7]*m+p[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ee.idCounter=0;ee.COLLIDE_EVENT_NAME="collide";ee.DYNAMIC=wf.DYNAMIC;ee.STATIC=wf.STATIC;ee.KINEMATIC=wf.KINEMATIC;ee.AWAKE=Mf.AWAKE;ee.SLEEPY=Mf.SLEEPY;ee.SLEEPING=Mf.SLEEPING;ee.wakeupEvent={type:"wakeup"};ee.sleepyEvent={type:"sleepy"};ee.sleepEvent={type:"sleep"};var tw=new P,ew=new Mn,nw=new Gn,iw=new Cs,sw=new Cs,rw=new Cs,ow=new P,aw=new P,cw=new P,lw=new P,hw=new P,uw=new P,dw=new P,fw=new P,lc=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ee.STATIC)!==0||t.sleepState===ee.SLEEPING)&&((e.type&ee.STATIC)!==0||e.sleepState===ee.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=pw;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=mw,i=gw,r=xw,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new P;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},pw=new P;new P;new Mn;new P;var mw={keys:[]},gw=[],xw=[];new P;var h4=new P;new P;var ff=class extends lc{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Ro=class{constructor(){this.rayFromWorld=new P,this.rayToWorld=new P,this.hitNormalWorld=new P,this.hitPointWorld=new P,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},t1,e1,n1,i1,s1,r1,o1,Sf={CLOSEST:1,ANY:2,ALL:4};t1=Bt.types.SPHERE;e1=Bt.types.PLANE;n1=Bt.types.BOX;i1=Bt.types.CYLINDER;s1=Bt.types.CONVEXPOLYHEDRON;r1=Bt.types.HEIGHTFIELD;o1=Bt.types.TRIMESH;var ei=class s{get[t1](){return this._intersectSphere}get[e1](){return this._intersectPlane}get[n1](){return this._intersectBox}get[i1](){return this._intersectConvex}get[s1](){return this._intersectConvex}get[r1](){return this._intersectHeightfield}get[o1](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new P),e===void 0&&(e=new P),this.from=t.clone(),this.to=e.clone(),this.direction=new P,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Ro,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Ro,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Hm),lf.length=0,t.broadphase.aabbQuery(t,Hm,lf),this.intersectBodies(lf),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=yw,r=vw;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(Nw(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new P(0,0,1);e.vmult(l,l);let h=new P;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let p=new P,x=new P,g=new P;o.vsub(n,p);let m=-l.dot(p)/f;c.scale(m,x),o.vadd(x,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=_w;o.from.copy(this.from),o.to.copy(this.to),de.pointToLocalFrame(n,e,o.from,o.from),de.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=bw,c,l,h,d;c=l=0,h=d=t.data.length-1;let u=new Gn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let p=l;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),de.pointToWorldFrame(n,e,t.pillarOffset,Fh),this._intersectConvex(t.pillarConvex,e,Fh,i,r,Wm),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),de.pointToWorldFrame(n,e,t.pillarOffset,Fh),this._intersectConvex(t.pillarConvex,e,Fh,i,r,Wm)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=ww,p=Mw;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1);else{let x=(-h-Math.sqrt(u))/(2*l),g=(-h+Math.sqrt(u))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=Sw,c=qm,l=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,x=this.to,g=p.distanceTo(x),m=l?l.length:h.length,v=this.result;for(let _=0;!v.shouldStop&&_<m;_++){let w=l?l[_]:_,E=h[w],y=u[w],b=e,M=n;c.copy(d[E[0]]),b.vmult(c,c),c.vadd(M,c),c.vsub(p,c),b.vmult(y,a);let T=f.dot(a);if(Math.abs(T)<this.precision)continue;let S=a.dot(c)/T;if(!(S<0)){f.scale(S,In),In.vadd(p,In),mi.copy(d[E[0]]),b.vmult(mi,mi),M.vadd(mi,mi);for(let A=1;!v.shouldStop&&A<E.length-1;A++){Fi.copy(d[E[A]]),Di.copy(d[E[A+1]]),b.vmult(Fi,Fi),b.vmult(Di,Di),M.vadd(Fi,Fi),M.vadd(Di,Di);let I=In.distanceTo(p);!(s.pointInTriangle(In,mi,Fi,Di)||s.pointInTriangle(In,Fi,mi,Di))||I>g||this.reportIntersection(a,In,r,i,w)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=Aw,c=Fw,l=Dw,h=qm,d=Cw,u=Rw,f=Iw,p=Lw,x=Pw,g=t.indices;t.vertices;let m=this.from,v=this.to,_=this.direction;l.position.copy(n),l.quaternion.copy(e),de.vectorToLocalFrame(n,e,_,d),de.pointToLocalFrame(n,e,m,u),de.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let w=u.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let E=0,y=c.length;!this.result.shouldStop&&E!==y;E++){let b=c[E];t.getNormal(b,a),t.getVertex(g[b*3],mi),mi.vsub(u,h);let M=d.dot(a),T=a.dot(h)/M;if(T<0)continue;d.scale(T,In),In.vadd(u,In),t.getVertex(g[b*3+1],Fi),t.getVertex(g[b*3+2],Di);let S=In.distanceSquared(u);!(s.pointInTriangle(In,Fi,mi,Di)||s.pointInTriangle(In,mi,Fi,Di))||S>w||(de.vectorToWorldFrame(e,a,x),de.pointToWorldFrame(n,e,In,p),this.reportIntersection(x,p,r,i,b))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,wr),n.vsub(e,nc),t.vsub(e,hf);let r=wr.dot(wr),o=wr.dot(nc),a=wr.dot(hf),c=nc.dot(nc),l=nc.dot(hf),h,d;return(h=c*a-o*l)>=0&&(d=r*l-o*a)>=0&&h+d<r*c-o*o}};ei.CLOSEST=Sf.CLOSEST;ei.ANY=Sf.ANY;ei.ALL=Sf.ALL;var Hm=new Gn,lf=[],nc=new P,hf=new P,yw=new P,vw=new Mn,In=new P,mi=new P,Fi=new P,Di=new P;new P;new Ro;var Wm={faceList:[0]},Fh=new P,_w=new ei,bw=[],ww=new P,Mw=new P,Sw=new P,Tw=new P,Ew=new P,qm=new P,Aw=new P,Cw=new P,Rw=new P,Iw=new P,Pw=new P,Lw=new P;new Gn;var Fw=[],Dw=new de,wr=new P,Dh=new P;function Nw(s,t,e){e.vsub(s,wr);let n=wr.dot(t);return t.scale(n,Dh),Dh.vadd(s,Dh),e.distanceTo(Dh)}var kh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},pf=class s{constructor(t,e,n){n===void 0&&(n={}),n=kh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};pf.idCounter=0;var Vh=class{constructor(){this.spatial=new P,this.rotational=new P}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},hc=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Vh,this.jacobianElementB=new Vh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Xm),a.scale(h,Ym),n.invInertiaWorldSolve.vmult(o,jm),i.invInertiaWorldSolve.vmult(c,Zm),t.multiplyVectors(Xm,jm)+e.multiplyVectors(Ym,Zm)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,Nh),l+=Nh.dot(t.rotational),c.vmult(e.rotational,Nh),l+=Nh.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=zw;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};hc.idCounter=0;var Xm=new P,Ym=new P,jm=new P,Zm=new P,Nh=new P,zw=new P,mf=class extends hc{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new P,this.rj=new P,this.ni=new P}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=Bw,l=Uw,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=Ow,x=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;o.cross(m,c),a.cross(m,l),m.negate(x.spatial),c.negate(x.rotational),g.spatial.copy(m),g.rotational.copy(l),p.copy(r.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);let v=m.dot(p),_=this.restitution+1,w=_*u.dot(m)-_*h.dot(m)+f.dot(l)-d.dot(c),E=this.computeGiMf();return-v*e-w*n-t*E}getImpactVelocityAlongNormal(){let t=kw,e=Vw,n=Gw,i=Hw,r=Ww;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},Bw=new P,Uw=new P,Ow=new P,kw=new P,Vw=new P,Gw=new P,Hw=new P,Ww=new P;var u4=new P,d4=new P;var f4=new P,p4=new P;new P;new P;var m4=new P,g4=new P;var x4=new P,y4=new P,Gh=class extends hc{constructor(t,e,n){super(t,e,-n,n),this.ri=new P,this.rj=new P,this.t=new P}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=qw,o=Xw,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},qw=new P,Xw=new P,Hh=class s{constructor(t,e,n){n=kh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Hh.idCounter=0;var Io=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Io.idCounter=0;var v4=new P,_4=new P,b4=new P,w4=new P,M4=new P,S4=new P,T4=new P,E4=new P,A4=new P,C4=new P,R4=new P;var I4=new P,P4=new P;new P;new P;new P;var L4=new P,F4=new P,D4=new P;new ei;new P;var N4=new P,z4=new P,B4=[new P(1,0,0),new P(0,1,0),new P(0,0,1)],U4=new P;var O4=new P,k4=new P,V4=new P;var G4=new P,H4=new P,W4=new P,q4=new P;var X4=new P,Y4=new P,j4=new P;var Z4=new P,$4=new P;var K4=new P,J4=new P,Q4=new P,t5=new P,e5=new P,n5=new P,i5=new P;var s5=new P;var r5=new P,o5=new P,a5=new P,c5=new P,l5=new P,h5=new P,u5=new P,d5=new P,f5=new P;var p5=new P,m5=new Gn;var g5=new P,x5=new Gn,y5=new P,v5=new P,_5=new P,b5=new P,w5=new P,M5=new P,S5=new P,T5=new Gn,E5=new P,A5=new de,C5=new Gn,gf=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},xf=class extends gf{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,d,u,f,p,x,g;if(a!==0)for(let w=0;w!==l;w++)c[w].updateSolveMassProperties();let m=jw,v=Zw,_=Yw;m.length=a,v.length=a,_.length=a;for(let w=0;w!==a;w++){let E=o[w];_[w]=0,v[w]=E.computeB(h),m[w]=1/E.computeC()}if(a!==0){for(let y=0;y!==l;y++){let b=c[y],M=b.vlambda,T=b.wlambda;M.set(0,0,0),T.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let y=0;y!==a;y++){let b=o[y];d=v[y],u=m[y],g=_[y],x=b.computeGWlambda(),f=u*(d-x-b.eps*g),g+f<b.minForce?f=b.minForce-g:g+f>b.maxForce&&(f=b.maxForce-g),_[y]+=f,p+=f>0?f:-f,b.addToWlambda(f)}if(p*p<r)break}for(let y=0;y!==l;y++){let b=c[y],M=b.velocity,T=b.angularVelocity;b.vlambda.vmul(b.linearFactor,b.vlambda),M.vadd(b.vlambda,M),b.wlambda.vmul(b.angularFactor,b.wlambda),T.vadd(b.wlambda,T)}let w=o.length,E=1/h;for(;w--;)o[w].multiplier=_[w]*E}return n}},Yw=[],jw=[],Zw=[];var R5=ee.STATIC;var yf=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},vf=class extends yf{constructor(){super(...arguments),this.type=P}constructObject(){return new P}},Te={sphereSphere:Bt.types.SPHERE,spherePlane:Bt.types.SPHERE|Bt.types.PLANE,boxBox:Bt.types.BOX|Bt.types.BOX,sphereBox:Bt.types.SPHERE|Bt.types.BOX,planeBox:Bt.types.PLANE|Bt.types.BOX,convexConvex:Bt.types.CONVEXPOLYHEDRON,sphereConvex:Bt.types.SPHERE|Bt.types.CONVEXPOLYHEDRON,planeConvex:Bt.types.PLANE|Bt.types.CONVEXPOLYHEDRON,boxConvex:Bt.types.BOX|Bt.types.CONVEXPOLYHEDRON,sphereHeightfield:Bt.types.SPHERE|Bt.types.HEIGHTFIELD,boxHeightfield:Bt.types.BOX|Bt.types.HEIGHTFIELD,convexHeightfield:Bt.types.CONVEXPOLYHEDRON|Bt.types.HEIGHTFIELD,sphereParticle:Bt.types.PARTICLE|Bt.types.SPHERE,planeParticle:Bt.types.PLANE|Bt.types.PARTICLE,boxParticle:Bt.types.BOX|Bt.types.PARTICLE,convexParticle:Bt.types.PARTICLE|Bt.types.CONVEXPOLYHEDRON,cylinderCylinder:Bt.types.CYLINDER,sphereCylinder:Bt.types.SPHERE|Bt.types.CYLINDER,planeCylinder:Bt.types.PLANE|Bt.types.CYLINDER,boxCylinder:Bt.types.BOX|Bt.types.CYLINDER,convexCylinder:Bt.types.CONVEXPOLYHEDRON|Bt.types.CYLINDER,heightfieldCylinder:Bt.types.HEIGHTFIELD|Bt.types.CYLINDER,particleCylinder:Bt.types.PARTICLE|Bt.types.CYLINDER,sphereTrimesh:Bt.types.SPHERE|Bt.types.TRIMESH,planeTrimesh:Bt.types.PLANE|Bt.types.TRIMESH},_f=class{get[Te.sphereSphere](){return this.sphereSphere}get[Te.spherePlane](){return this.spherePlane}get[Te.boxBox](){return this.boxBox}get[Te.sphereBox](){return this.sphereBox}get[Te.planeBox](){return this.planeBox}get[Te.convexConvex](){return this.convexConvex}get[Te.sphereConvex](){return this.sphereConvex}get[Te.planeConvex](){return this.planeConvex}get[Te.boxConvex](){return this.boxConvex}get[Te.sphereHeightfield](){return this.sphereHeightfield}get[Te.boxHeightfield](){return this.boxHeightfield}get[Te.convexHeightfield](){return this.convexHeightfield}get[Te.sphereParticle](){return this.sphereParticle}get[Te.planeParticle](){return this.planeParticle}get[Te.boxParticle](){return this.boxParticle}get[Te.convexParticle](){return this.convexParticle}get[Te.cylinderCylinder](){return this.convexConvex}get[Te.sphereCylinder](){return this.sphereConvex}get[Te.planeCylinder](){return this.planeConvex}get[Te.boxCylinder](){return this.boxConvex}get[Te.convexCylinder](){return this.convexConvex}get[Te.heightfieldCylinder](){return this.heightfieldCylinder}get[Te.particleCylinder](){return this.particleCylinder}get[Te.sphereTrimesh](){return this.sphereTrimesh}get[Te.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new vf,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new mf(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new Gh(n,i,u*f),g=p.length?p.pop():new Gh(n,i,u*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-u*f,x.maxForce=g.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];br.setZero(),Ao.setZero(),Co.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(br.vadd(e.ni,br),Ao.vadd(e.ri,Ao),Co.vadd(e.rj,Co)):(br.vsub(e.ni,br),Ao.vadd(e.rj,Ao),Co.vadd(e.ri,Co));let o=1/t;Ao.scale(o,n.ri),Co.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),br.normalize(),br.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=Jw,l=Qw,h=$w,d=Kw;for(let u=0,f=t.length;u!==f;u++){let p=t[u],x=e[u],g=null;p.material&&x.material&&(g=n.getContactMaterial(p.material,x.material)||null);let m=p.type&ee.KINEMATIC&&x.type&ee.STATIC||p.type&ee.STATIC&&x.type&ee.KINEMATIC||p.type&ee.KINEMATIC&&x.type&ee.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],c),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let _=p.shapes[v];for(let w=0;w<x.shapes.length;w++){x.quaternion.mult(x.shapeOrientations[w],l),x.quaternion.vmult(x.shapeOffsets[w],d),d.vadd(x.position,d);let E=x.shapes[w];if(!(_.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(d)>_.boundingSphereRadius+E.boundingSphereRadius)continue;let y=null;_.material&&E.material&&(y=n.getContactMaterial(_.material,E.material)||null),this.currentContactMaterial=y||g||n.defaultContactMaterial;let b=_.type|E.type,M=this[b];if(M){let T=!1;_.type<E.type?T=M.call(this,_,E,h,d,c,l,p,x,_,E,m):T=M.call(this,E,_,d,h,l,c,x,p,_,E,m),T&&m&&(n.shapeOverlapKeeper.set(_.id,E.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,d){let u=this.createContactEquation(a,c,t,e,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,zh),u.ni.scale(u.ni.dot(zh),$m),zh.vsub($m,u.rj),-zh.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(c.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}sphereBox(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool,f=TM;n.vsub(i,Bh),e.getSideNormals(f,o);let p=t.radius,x=!1,g=AM,m=CM,v=RM,_=null,w=0,E=0,y=0,b=null;for(let L=0,H=f.length;L!==H&&x===!1;L++){let F=wM;F.copy(f[L]);let O=F.length();F.normalize();let X=Bh.dot(F);if(X<O+p&&X>0){let j=MM,$=SM;j.copy(f[(L+1)%3]),$.copy(f[(L+2)%3]);let tt=j.length(),Z=$.length();j.normalize(),$.normalize();let W=Bh.dot(j),k=Bh.dot($);if(W<tt&&W>-tt&&k<Z&&k>-Z){let G=Math.abs(X-O-p);if((b===null||G<b)&&(b=G,E=W,y=k,_=O,g.copy(F),m.copy(j),v.copy($),w++,d))return!0}}}if(w){x=!0;let L=this.createContactEquation(a,c,t,e,l,h);g.scale(-p,L.ri),L.ni.copy(g),L.ni.negate(L.ni),g.scale(_,g),m.scale(E,m),g.vadd(m,g),v.scale(y,v),g.vadd(v,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let M=u.get(),T=EM;for(let L=0;L!==2&&!x;L++)for(let H=0;H!==2&&!x;H++)for(let F=0;F!==2&&!x;F++)if(M.set(0,0,0),L?M.vadd(f[0],M):M.vsub(f[0],M),H?M.vadd(f[1],M):M.vsub(f[1],M),F?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,T),T.vsub(n,T),T.lengthSquared()<p*p){if(d)return!0;x=!0;let O=this.createContactEquation(a,c,t,e,l,h);O.ri.copy(T),O.ri.normalize(),O.ni.copy(O.ri),O.ri.scale(p,O.ri),O.rj.copy(M),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(c.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}u.release(M),M=null;let S=u.get(),A=u.get(),I=u.get(),C=u.get(),z=u.get(),N=f.length;for(let L=0;L!==N&&!x;L++)for(let H=0;H!==N&&!x;H++)if(L%3!==H%3){f[H].cross(f[L],S),S.normalize(),f[L].vadd(f[H],A),I.copy(n),I.vsub(A,I),I.vsub(i,I);let F=I.dot(S);S.scale(F,C);let O=0;for(;O===L%3||O===H%3;)O++;z.copy(n),z.vsub(C,z),z.vsub(A,z),z.vsub(i,z);let X=Math.abs(F),j=z.length();if(X<f[O].length()&&j<p){if(d)return!0;x=!0;let $=this.createContactEquation(a,c,t,e,l,h);A.vadd(C,$.rj),$.rj.copy($.rj),z.negate($.ni),$.ni.normalize(),$.ri.copy($.rj),$.ri.vadd(i,$.ri),$.ri.vsub(n,$.ri),$.ri.normalize(),$.ri.scale(p,$.ri),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(c.position,$.rj),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult)}}u.release(S,A,I,C,z)}planeBox(t,e,n,i,r,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}convexConvex(t,e,n,i,r,o,a,c,l,h,d,u,f){let p=WM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,p,u,f)){let x=[],g=qM;t.clipAgainstHull(n,r,e,i,o,p,-100,100,x);let m=0;for(let v=0;v!==x.length;v++){if(d)return!0;let _=this.createContactEquation(a,c,t,e,l,h),w=_.ri,E=_.rj;p.negate(_.ni),x[v].normal.negate(g),g.scale(x[v].depth,g),x[v].point.vadd(g,w),E.copy(x[v].point),w.vsub(n,w),E.vsub(i,E),w.vadd(n,w),w.vsub(a.position,w),E.vadd(i,E),E.vsub(c.position,E),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,IM);let f=e.faceNormals,p=e.faces,x=e.vertices,g=t.radius,m=!1;for(let v=0;v!==x.length;v++){let _=x[v],w=DM;o.vmult(_,w),i.vadd(w,w);let E=FM;if(w.vsub(n,E),E.lengthSquared()<g*g){if(d)return!0;m=!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ri.copy(E),y.ri.normalize(),y.ni.copy(y.ri),y.ri.scale(g,y.ri),w.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult);return}}for(let v=0,_=p.length;v!==_&&m===!1;v++){let w=f[v],E=p[v],y=NM;o.vmult(w,y);let b=zM;o.vmult(x[E[0]],b),b.vadd(i,b);let M=BM;y.scale(-g,M),n.vadd(M,M);let T=UM;M.vsub(b,T);let S=T.dot(y),A=OM;if(n.vsub(b,A),S<0&&A.dot(y)>0){let I=[];for(let C=0,z=E.length;C!==z;C++){let N=u.get();o.vmult(x[E[C]],N),i.vadd(N,N),I.push(N)}if(bM(I,y,n)){if(d)return!0;m=!0;let C=this.createContactEquation(a,c,t,e,l,h);y.scale(-g,C.ri),y.negate(C.ni);let z=u.get();y.scale(-S,z);let N=u.get();y.scale(-g,N),n.vsub(i,C.rj),C.rj.vadd(N,C.rj),C.rj.vadd(z,C.rj),C.rj.vadd(i,C.rj),C.rj.vsub(c.position,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),u.release(z),u.release(N),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);for(let L=0,H=I.length;L!==H;L++)u.release(I[L]);return}else for(let C=0;C!==E.length;C++){let z=u.get(),N=u.get();o.vmult(x[E[(C+1)%E.length]],z),o.vmult(x[E[(C+2)%E.length]],N),i.vadd(z,z),i.vadd(N,N);let L=PM;N.vsub(z,L);let H=LM;L.unit(H);let F=u.get(),O=u.get();n.vsub(z,O);let X=O.dot(H);H.scale(X,F),F.vadd(z,F);let j=u.get();if(F.vsub(n,j),X>0&&X*X<L.lengthSquared()&&j.lengthSquared()<g*g){if(d)return!0;let $=this.createContactEquation(a,c,t,e,l,h);F.vsub(i,$.rj),F.vsub(n,$.ni),$.ni.normalize(),$.ni.scale(g,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(c.position,$.rj),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult);for(let tt=0,Z=I.length;tt!==Z;tt++)u.release(I[tt]);u.release(z),u.release(N),u.release(F),u.release(j),u.release(O);return}u.release(z),u.release(N),u.release(F),u.release(j),u.release(O)}for(let C=0,z=I.length;C!==z;C++)u.release(I[C])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,d){let u=kM,f=VM;f.set(0,0,1),r.vmult(f,f);let p=0,x=GM;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,c,t,e,l,h),_=HM;f.scale(f.dot(x),_),u.vsub(_,_),_.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(c.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=t.radius,p=e.elementSize,x=i3,g=n3;de.pointToLocalFrame(i,o,n,g);let m=Math.floor((g.x-f)/p)-1,v=Math.ceil((g.x+f)/p)+1,_=Math.floor((g.y-f)/p)-1,w=Math.ceil((g.y+f)/p)+1;if(v<0||w<0||m>u.length||_>u[0].length)return;m<0&&(m=0),v<0&&(v=0),_<0&&(_=0),w<0&&(w=0),m>=u.length&&(m=u.length-1),v>=u.length&&(v=u.length-1),w>=u[0].length&&(w=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let E=[];e.getRectMinMax(m,_,v,w,E);let y=E[0],b=E[1];if(g.z-f>b||g.z+f<y)return;let M=this.result;for(let T=m;T<v;T++)for(let S=_;S<w;S++){let A=M.length,I=!1;if(e.getConvexTrianglePillar(T,S,!1),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,d)),d&&I||(e.getConvexTrianglePillar(T,S,!0),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,d)),d&&I))return!0;if(M.length-A>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=t3,g=e3,m=QM;de.pointToLocalFrame(i,o,n,m);let v=Math.floor((m.x-p)/f)-1,_=Math.ceil((m.x+p)/f)+1,w=Math.floor((m.y-p)/f)-1,E=Math.ceil((m.y+p)/f)+1;if(_<0||E<0||v>u.length||w>u[0].length)return;v<0&&(v=0),_<0&&(_=0),w<0&&(w=0),E<0&&(E=0),v>=u.length&&(v=u.length-1),_>=u.length&&(_=u.length-1),E>=u[0].length&&(E=u[0].length-1),w>=u[0].length&&(w=u[0].length-1);let y=[];e.getRectMinMax(v,w,_,E,y);let b=y[0],M=y[1];if(!(m.z-p>M||m.z+p<b))for(let T=v;T<_;T++)for(let S=w;S<E;S++){let A=!1;if(e.getConvexTrianglePillar(T,S,!1),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,d,g,null)),d&&A||(e.getConvexTrianglePillar(T,S,!0),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,d,g,null)),d&&A))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,d){let u=ZM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(c,a,e,t,l,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,d){let u=XM;u.set(0,0,1),a.quaternion.vmult(u,u);let f=YM;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=jM;u.scale(u.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexParticle(t,e,n,i,r,o,a,c,l,h,d){let u=-1,f=KM,p=JM,x=null,g=$M;if(g.copy(i),g.vsub(n,g),r.conjugate(Km),Km.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let m=0,v=t.faces.length;m!==v;m++){let _=[t.worldVertices[t.faces[m][0]]],w=t.worldFaceNormals[m];i.vsub(_[0],Jm);let E=-w.dot(Jm);if(x===null||Math.abs(E)<Math.abs(x)){if(d)return!0;x=E,u=m,f.copy(w)}}if(u!==-1){let m=this.createContactEquation(c,a,e,t,l,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);let v=m.ri,_=m.rj;v.vadd(i,v),v.vsub(c.position,v),_.vadd(n,_),_.vsub(a.position,_),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,d)}particleCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,d)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=aM,f=cM,p=lM,x=hM,g=uM,m=dM,v=gM,_=oM,w=sM,E=xM;de.pointToLocalFrame(i,o,n,g);let y=t.radius;v.lowerBound.set(g.x-y,g.y-y,g.z-y),v.upperBound.set(g.x+y,g.y+y,g.z+y),e.getTrianglesInAABB(v,E);let b=rM,M=t.radius*t.radius;for(let C=0;C<E.length;C++)for(let z=0;z<3;z++)if(e.getVertex(e.indices[E[C]*3+z],b),b.vsub(g,w),w.lengthSquared()<=M){if(_.copy(b),de.pointToWorldFrame(i,o,_,b),b.vsub(n,w),d)return!0;let N=this.createContactEquation(a,c,t,e,l,h);N.ni.copy(w),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(b),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let C=0;C<E.length;C++)for(let z=0;z<3;z++){e.getVertex(e.indices[E[C]*3+z],u),e.getVertex(e.indices[E[C]*3+(z+1)%3],f),f.vsub(u,p),g.vsub(f,m);let N=m.dot(p);g.vsub(u,m);let L=m.dot(p);if(L>0&&N<0&&(g.vsub(u,m),x.copy(p),x.normalize(),L=m.dot(x),x.scale(L,m),m.vadd(u,m),m.distanceTo(g)<t.radius)){if(d)return!0;let F=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),de.pointToWorldFrame(i,o,m,m),m.vsub(c.position,F.rj),de.vectorToWorldFrame(o,F.ni,F.ni),de.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}let T=fM,S=pM,A=mM,I=iM;for(let C=0,z=E.length;C!==z;C++){e.getTriangleVertices(E[C],T,S,A),e.getNormal(E[C],I),g.vsub(T,m);let N=m.dot(I);if(I.scale(N,m),g.vsub(m,m),N=m.distanceTo(g),ei.pointInTriangle(m,T,S,A)&&N<t.radius){if(d)return!0;let L=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,L.ni),L.ni.normalize(),L.ni.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),de.pointToWorldFrame(i,o,m,m),m.vsub(c.position,L.rj),de.vectorToWorldFrame(o,L.ni,L.ni),de.vectorToWorldFrame(o,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}E.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=new P,f=tM;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let x=new P;x.copy(u),de.pointToWorldFrame(i,o,x,u);let g=eM;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;let v=this.createContactEquation(a,c,t,e,l,h);v.ni.copy(f);let _=nM;f.scale(g.dot(f),_),u.vsub(_,_),v.ri.copy(_),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(c.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},br=new P,Ao=new P,Co=new P,$w=new P,Kw=new P,Jw=new Mn,Qw=new Mn,tM=new P,eM=new P,nM=new P,iM=new P,sM=new P;new P;var rM=new P,oM=new P,aM=new P,cM=new P,lM=new P,hM=new P,uM=new P,dM=new P,fM=new P,pM=new P,mM=new P,gM=new Gn,xM=[],zh=new P,$m=new P,yM=new P,vM=new P,_M=new P;function bM(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=yM;s[(r+1)%i].vsub(o,a);let c=vM;a.cross(t,c);let l=_M;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Bh=new P,wM=new P,MM=new P,SM=new P,TM=[new P,new P,new P,new P,new P,new P],EM=new P,AM=new P,CM=new P,RM=new P,IM=new P,PM=new P,LM=new P,FM=new P,DM=new P,NM=new P,zM=new P,BM=new P,UM=new P,OM=new P;new P;new P;var kM=new P,VM=new P,GM=new P,HM=new P,WM=new P,qM=new P,XM=new P,YM=new P,jM=new P,ZM=new P,Km=new Mn,$M=new P;new P;var KM=new P,Jm=new P,JM=new P,QM=new P,t3=new P,e3=[0],n3=new P,i3=new P,Wh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Qm(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Qm(e,h)}}};function Qm(s,t){s.push((t&4294901760)>>16,t&65535)}var uf=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,bf=class{constructor(){this.data={keys:[]}}get(t,e){let n=uf(t,e);return this.data[n]}set(t,e,n){let i=uf(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=uf(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},qh=class extends Oh{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new P,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new P,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new ff,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new xf,this.constraints=[],this.narrowphase=new _f(this),this.collisionMatrix=new Uh,this.collisionMatrixPrevious=new Uh,this.bodyOverlapKeeper=new Wh,this.shapeOverlapKeeper=new Wh,this.contactmaterials=[],this.contactMaterialTable=new bf,this.defaultMaterial=new Io("default"),this.defaultContactMaterial=new Hh(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ro?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.ALL,n.from=t,n.to=e,n.callback=i,df.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.ANY,n.from=t,n.to=e,n.result=i,df.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.CLOSEST,n.from=t,n.to=e,n.result=i,df.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ee&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Xe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Xe.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Xe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=c3,i=l3,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=ee.DYNAMIC,u=-1/0,f=this.constraints,p=a3;c.length();let x=c.x,g=c.y,m=c.z,v=0;for(l&&(u=Xe.now()),v=0;v!==r;v++){let C=o[v];if(C.type===d){let z=C.force,N=C.mass;z.x+=N*x,z.y+=N*g,z.z+=N*m}}for(let C=0,z=this.subsystems.length;C!==z;C++)this.subsystems[C].update();l&&(u=Xe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Xe.now()-u);let _=f.length;for(v=0;v!==_;v++){let C=f[v];if(!C.collideConnected)for(let z=n.length-1;z>=0;z-=1)(C.bodyA===n[z]&&C.bodyB===i[z]||C.bodyB===n[z]&&C.bodyA===i[z])&&(n.splice(z,1),i.splice(z,1))}this.collisionMatrixTick(),l&&(u=Xe.now());let w=o3,E=e.length;for(v=0;v!==E;v++)w.push(e[v]);e.length=0;let y=this.frictionEquations.length;for(v=0;v!==y;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,w,this.frictionEquations,p),l&&(h.narrowphase=Xe.now()-u),l&&(u=Xe.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let b=e.length;for(let C=0;C!==b;C++){let z=e[C],N=z.bi,L=z.bj,H=z.si,F=z.sj,O;if(N.material&&L.material?O=this.getContactMaterial(N.material,L.material)||this.defaultContactMaterial:O=this.defaultContactMaterial,O.friction,N.material&&L.material&&(N.material.friction>=0&&L.material.friction>=0&&N.material.friction*L.material.friction,N.material.restitution>=0&&L.material.restitution>=0&&(z.restitution=N.material.restitution*L.material.restitution)),a.addEquation(z),N.allowSleep&&N.type===ee.DYNAMIC&&N.sleepState===ee.SLEEPING&&L.sleepState===ee.AWAKE&&L.type!==ee.STATIC){let X=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),j=L.sleepSpeedLimit**2;X>=j*2&&(N.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===ee.DYNAMIC&&L.sleepState===ee.SLEEPING&&N.sleepState===ee.AWAKE&&N.type!==ee.STATIC){let X=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),j=N.sleepSpeedLimit**2;X>=j*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,L,!0),this.collisionMatrixPrevious.get(N,L)||(ic.body=L,ic.contact=z,N.dispatchEvent(ic),ic.body=N,L.dispatchEvent(ic)),this.bodyOverlapKeeper.set(N.id,L.id),this.shapeOverlapKeeper.set(H.id,F.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Xe.now()-u,u=Xe.now()),v=0;v!==r;v++){let C=o[v];C.wakeUpAfterNarrowphase&&(C.wakeUp(),C.wakeUpAfterNarrowphase=!1)}for(_=f.length,v=0;v!==_;v++){let C=f[v];C.update();for(let z=0,N=C.equations.length;z!==N;z++){let L=C.equations[z];a.addEquation(L)}}a.solve(t,this),l&&(h.solve=Xe.now()-u),a.removeAllEquations();let M=Math.pow;for(v=0;v!==r;v++){let C=o[v];if(C.type&d){let z=M(1-C.linearDamping,t),N=C.velocity;N.scale(z,N);let L=C.angularVelocity;if(L){let H=M(1-C.angularDamping,t);L.scale(H,L)}}}this.dispatchEvent(r3),l&&(u=Xe.now());let S=this.stepnumber%(this.quatNormalizeSkip+1)===0,A=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,S,A);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Xe.now()-u),this.stepnumber+=1,this.dispatchEvent(s3);let I=!0;if(this.allowSleep)for(I=!1,v=0;v!==r;v++){let C=o[v];C.sleepTick(this.time),C.sleepState!==ee.SLEEPING&&(I=!0)}this.hasActiveBodies=I}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ns,is),t){for(let r=0,o=ns.length;r<o;r+=2)sc.bodyA=this.getBodyById(ns[r]),sc.bodyB=this.getBodyById(ns[r+1]),this.dispatchEvent(sc);sc.bodyA=sc.bodyB=null}if(e){for(let r=0,o=is.length;r<o;r+=2)rc.bodyA=this.getBodyById(is[r]),rc.bodyB=this.getBodyById(is[r+1]),this.dispatchEvent(rc);rc.bodyA=rc.bodyB=null}ns.length=is.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ns,is),n){for(let r=0,o=ns.length;r<o;r+=2){let a=this.getShapeById(ns[r]),c=this.getShapeById(ns[r+1]);ss.shapeA=a,ss.shapeB=c,a&&(ss.bodyA=a.body),c&&(ss.bodyB=c.body),this.dispatchEvent(ss)}ss.bodyA=ss.bodyB=ss.shapeA=ss.shapeB=null}if(i){for(let r=0,o=is.length;r<o;r+=2){let a=this.getShapeById(is[r]),c=this.getShapeById(is[r+1]);rs.shapeA=a,rs.shapeB=c,a&&(rs.bodyA=a.body),c&&(rs.bodyB=c.body),this.dispatchEvent(rs)}rs.bodyA=rs.bodyB=rs.shapeA=rs.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Gn;var df=new ei,Xe=globalThis.performance||{};if(!Xe.now){let s=Date.now();Xe.timing&&Xe.timing.navigationStart&&(s=Xe.timing.navigationStart),Xe.now=()=>Date.now()-s}new P;var s3={type:"postStep"},r3={type:"preStep"},ic={type:ee.COLLIDE_EVENT_NAME,body:null,contact:null},o3=[],a3=[],c3=[],l3=[],ns=[],is=[],sc={type:"beginContact",bodyA:null,bodyB:null},rc={type:"endContact",bodyA:null,bodyB:null},ss={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},rs={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var{min:Mr,max:Xh,abs:Je,hypot:h3,sin:L5,cos:F5,sqrt:D5,floor:Ni,ceil:N5,exp:u3}=Math,Ae=(s,t=0,e=1)=>Mr(e,Xh(t,s)),os=(s,t,e,n)=>s+(t-s)*(1-u3(-e*n)),gi=.32,Pn=.5,Tf=(s,t)=>s*4096+t;function zi(s,t,e){return s.slope==="x"?s.y+s.sign*s.hy*Ae((t-s.x)/s.hx,-1,1):s.slope==="z"?s.y+s.sign*s.hy*Ae((e-s.z)/s.hz,-1,1):s.y+s.hy}var xi=(s,t,e,n)=>Xh(0,Je(s.x-t)-s.hx)**2+Xh(0,Je(s.z-e)-s.hz)**2<n*n;function d3(s){if(!s.slope)return new cc(new P(s.hx,s.hy,s.hz));let t=[],e=s.hx,n=s.hy,i=s.hz,r=s.sign;for(let a of[-1,1])s.slope==="x"?t.push(new P(-r*e,-n,a*i),new P(r*e,-n,a*i),new P(r*e,n,a*i)):t.push(new P(a*e,-n,-r*i),new P(a*e,-n,r*i),new P(a*e,n,r*i));let o=[[0,2,1],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]];if(s.slope==="z"?r>0:r<0)for(let a of o)a.reverse();return new ac({vertices:t,faces:o})}var Ef=class{constructor(t){this.buckets=new Map,this.stamp=0;for(let e of t){e.tag=0;let n=Ni((e.x-e.hx)*Pn),i=Ni((e.x+e.hx)*Pn),r=Ni((e.z-e.hz)*Pn),o=Ni((e.z+e.hz)*Pn);for(let a=n;a<=i;a++)for(let c=r;c<=o;c++){let l=Tf(a,c);this.buckets.has(l)||this.buckets.set(l,[]),this.buckets.get(l).push(e)}}}at(t,e,n,i,r){r.length=0;let o=++this.stamp,a=Ni((t-n)*Pn),c=Ni((t+n)*Pn),l=Ni((e-i)*Pn),h=Ni((e+i)*Pn);for(let d=a;d<=c;d++)for(let u=l;u<=h;u++){let f=this.buckets.get(Tf(d,u));if(f)for(let p of f)!p.disabled&&p.tag!==o&&Je(t-p.x)<=n+p.hx&&Je(e-p.z)<=i+p.hz&&(p.tag=o,r.push(p))}return r}},Af=class extends lc{constructor(t,e){super(),this.grid=t,this.props=e,this.set=[],this.useBoundingBoxes=!0}collisionPairs(t,e,n){for(let i=0;i<this.props.length;i++){let r=this.props[i].body;if(r.sleepState!==ee.SLEEPING){let{x:o,z:a}=r.position,c=r.boundingRadius;for(let l of this.grid.at(o,a,c,c,this.set))this.intersectionTest(r,l.body,e,n)}for(let o=i+1;o<this.props.length;o++){let a=this.props[o].body;this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}}}};function a1(s,t,e){let n=s.x,i=s.y,r=s.z,o=-2*(t.y*r-t.z*i),a=-2*(t.z*n-t.x*r),c=-2*(t.x*i-t.y*n);return e.x=n+t.w*o-t.y*c+t.z*a,e.y=i+t.w*a-t.z*o+t.x*c,e.z=r+t.w*c-t.x*a+t.y*o,e}var Po=new P,Lo=new P,Rs=new P;function c1(s,t,e,n,i,r,o,a){let c=-1/0,l=s.distance,h=0,d=1;if(Je(r)<1e-9){if(Je(e)>t.hx)return}else{let f=r<0?1:-1,p=(f*t.hx-e)/r;p>c&&(c=p,h=0,d=f),l=Mr(l,(-f*t.hx-e)/r)}if(Je(a)<1e-9){if(Je(i)>t.hz)return}else{let f=a<0?1:-1,p=(f*t.hz-i)/a;p>c&&(c=p,h=2,d=f),l=Mr(l,(-f*t.hz-i)/a)}if(c>=l||l<0)return;if(Je(o)<1e-9){if(Je(n)>t.hy)return}else{let f=o<0?1:-1,p=(f*t.hy-n)/o;p>c&&(c=p,h=1,d=f),l=Mr(l,(-f*t.hy-n)/o)}if(c>=l||l<0)return;let u=0;if(t.slope){u=t.sign*t.hy/(t.slope==="x"?t.hx:t.hz);let f=n-u*(t.slope==="x"?e:i),p=o-u*(t.slope==="x"?r:a);if(Je(p)<1e-9){if(f>0)return}else if(p<0){let x=-f/p;x>c&&(c=x,h=3)}else l=Mr(l,-f/p);if(c>l||l<0)return}s.distance=Xh(0,c),s.box=t,Rs.set(h===0?d:0,h===1?d:0,h===2?d:0),h===3&&(Rs.set(t.slope==="x"?-u:0,1,t.slope==="z"?-u:0),Rs.normalize()),t.dynamic&&t.body.quaternion.vmult(Rs,Rs),s.nx=Rs.x,s.ny=Rs.y,s.nz=Rs.z}function l1(s){let t=s.body;t.aabbNeedsUpdate&&t.updateAABB(),s.x=t.position.x,s.y=t.position.y,s.z=t.position.z,s.hx=t.aabb.upperBound.x-s.x,s.hy=t.aabb.upperBound.y-s.y,s.hz=t.aabb.upperBound.z-s.z;let e=s.mesh;e&&(e.position.copy(t.position),e.quaternion.copy(t.quaternion))}var Yh=class{constructor(t,e,n){var r;this.emit=n,this.time=0,this.next=0,this.quality=e,this.static=t.boxes.map(o=>({...o,disabled:!1,mat:o.mat||"concrete",sign:o.sign===-1?-1:1})),this.props=(t.props||[]).map(o=>({...o,dynamic:!0,base:o,mass:Ae(o.mass||4,.85,150)})),this.grid=new Ef(this.static),this.nearby=[],this.hit={},this.ceilingList=[],this.world=new qh({gravity:new P(0,-9.81,0),allowSleep:!0,broadphase:new Af(this.grid,this.props)}),this.world.collisionMatrix=new oc,this.world.collisionMatrixPrevious=new oc,this.world.defaultContactMaterial.friction=.49,this.world.defaultContactMaterial.restitution=.12,this.world.defaultContactMaterial.contactEquationStiffness=1e7,this.world.defaultContactMaterial.contactEquationRelaxation=4;let i={};if(this.props.length)for(let o of[...this.static,...this.props]){let a=i[r=o.mat]??(i[r]=new Io({friction:o.mat==="metal"?.59:.78,restitution:o.mat==="wood"?.28:.39})),c=o.body=new ee({mass:o.dynamic?o.mass:0,position:new P(o.x,o.y,o.z),material:a,shape:d3(o),linearDamping:.15,angularDamping:.25,sleepSpeedLimit:.105,sleepTimeLimit:.6});this.world.addBody(c),o.breakable&&o.mesh&&(o.mesh.visible=!0),o.dynamic&&(o.last=-1,c.addEventListener("collide",l=>{let h=Je(l.contact.getImpactVelocityAlongNormal());h>1.15&&this.time-o.last>.12&&(o.last=this.time,n({type:"collision",x:o.x,y:o.y,z:o.z,mat:o.mat,speed:h,mass:o.mass}))}),l1(o))}}cast(t,e,n,i,r,o,a=120){let c=this.hit;c.distance=a,c.box=null,c.nx=c.ny=c.nz=0;let l=this.grid,h=++l.stamp,d=Ni(t*Pn),u=Ni(n*Pn),f=i<0?-1:1,p=o<0?-1:1,x=i===0?1/0:1/(Je(i)*Pn),g=o===0?1/0:1/(Je(o)*Pn),m=i===0?1/0:((d+(i>0?1:0))/Pn-t)/i,v=o===0?1/0:((u+(o>0?1:0))/Pn-n)/o;for(let _=0;_<256;_++){let w=l.buckets.get(Tf(d,u));if(w)for(let E of w)!E.disabled&&E.tag!==h&&(E.tag=h,c1(c,E,t-E.x,e-E.y,n-E.z,i,r,o));if(Mr(m,v)>c.distance)break;m<v?(d+=f,m+=x):(u+=p,v+=g)}for(let _ of this.props){if(Je(t-_.x)>_.hx+Je(i)*c.distance||Je(n-_.z)>_.hz+Je(o)*c.distance)continue;let w=(_.x-t)*i+(_.z-n)*o+(_.y-e)*r;if((t-_.x)**2+(e-_.y)**2+(n-_.z)**2-w*w>_.body.boundingRadius**2+1e-4)continue;let E=_.body.quaternion;a1(Po.set(t-_.x,e-_.y,n-_.z),E,Po),a1(Lo.set(i,r,o),E,Lo);let y=_.obb??(_.obb={hx:_.base.hx,hy:_.base.hy,hz:_.base.hz,dynamic:!0,body:_.body});c1(c,y,Po.x,Po.y,Po.z,Lo.x,Lo.y,Lo.z),c.box===y&&(c.box=_)}return c}impact(t,e,n,i,r,o,a,c){if(t.breakable){t.disabled=!0,t.mesh&&(t.mesh.visible=!1);for(let{body:l}of this.props)l.sleepState===ee.SLEEPING&&h3(l.position.x-e,l.position.z-i)<2&&l.wakeUp()}else if(t.dynamic){let l=Mr(c,t.mass*6.2);t.body.applyImpulse(Lo.set(r*l,(o+.19)*l,a*l),Po.set(e-t.x,n-t.y,i-t.z))}}run(t,e){this.time+=t;let n=1/[40,60,60,120][e];if(this.next+=t,!(this.next<n-1e-6)&&(this.next-=n,!!this.props.some(i=>i.body.sleepState!==ee.SLEEPING))){for(let i of this.props){let r=i.body,o=r.velocity,a=r.angularVelocity;o.lengthSquared()>100&&o.scale(10/o.length(),o),a.lengthSquared()>100&&a.scale(10/a.length(),a)}this.world.solver.iterations=[6,9,12,16][e],this.world.step(n);for(let i of this.props){let r=i.body;(r.position.y<-5||!Number.isFinite(r.position.x+r.position.y+r.position.z))&&(r.position.set(i.base.x,i.base.y,i.base.z),r.quaternion.set(0,0,0,1),r.velocity.setZero(),r.angularVelocity.setZero(),r.wakeUp(),r.aabbNeedsUpdate=!0),l1(i)}}}dispose(){for(let t of this.static)t.breakable&&t.mesh&&(t.mesh.visible=!0);for(let t of this.props)t.mesh&&(t.mesh.position.set(t.base.x,t.base.y,t.base.z),t.mesh.quaternion.identity());this.world.bodies.length=0}};var{abs:Do,sin:f3,cos:p3,hypot:jh,max:Cf,min:Fo}=Math,m3=new P,g3=new P,x3=.219;function y3(s,t,e){let n=s.x-Ae(s.x,t.x-t.hx,t.x+t.hx),i=s.z-Ae(s.z,t.z-t.hz,t.z+t.hz),r=n*n+i*i;if(r>=gi*gi)return!1;let o=Math.sqrt(r);if(o<1e-7){let c=t.hx-Do(s.x-t.x),l=t.hz-Do(s.z-t.z);c<l?(n=s.x<t.x?-1:1,i=0,o=-c):(i=s.z<t.z?-1:1,n=0,o=-l)}else n/=o,i/=o;s.x+=n*(gi-o),s.z+=i*(gi-o);let a=s.vx*n+s.vz*i;if(t.dynamic&&e>0){let c=t.body,l=c.velocity.x*n+c.velocity.z*i-a;if(l>.06){let h=Fo(490*e,l*Fo(5,t.mass)*.83);c.applyImpulse(m3.set(-n*h,0,-i*h),g3.set(n*t.hx,.32*t.hy,i*t.hz))}}return a<0&&(s.vx-=n*a,s.vz-=i*a),!0}function v3(s,t){let e=1e3;for(let n of t)n.y-n.hy>s.y+.6&&xi(n,s.x,s.z,gi)&&(e=Fo(e,n.y-n.hy));return e}function Rf(s,t,e){let n=s.x,i=s.z,r=t.grid.at(s.x,s.z,.69,.69,t.nearby);for(let m of t.props)Do(m.x-s.x)<m.hx+.69&&Do(m.z-s.z)<m.hz+.69&&r.push(m);let o=v3(s,r);s.stance=Ae(Cf(s.stance,(1.78+s.y-o)/.57)),s.height=1.78-s.stance*.57,e&&(s.x+=s.vx*e,s.z+=s.vz*e);let a=s.grounded?x3:0,c=Cf(a,.065),l=s.y-.002,h=s.y+s.height-.002;for(let m=0;m<4;m++){let v=!1;for(let _ of r)_.y-_.hy>=h||_.hy+_.y<=l||!xi(_,s.x,s.z,gi)||zi(_,s.x,s.z)<=s.y+(_.slope?c:a)+.002||y3(s,_,m?0:e)&&(v=!0);if(!v)break;if(m===3&&e){for(let _ of r)if(!(_.dynamic||_.y-_.hy>=h||!xi(_,s.x,s.z,gi-1e-4))&&!(zi(_,s.x,s.z)<=s.y+(_.slope?c:a)+.002)){s.x=n,s.z=i;break}}}if(!e)return;let d=s.vy-=e*17.8,u=-1e3,f=1e3,p="concrete";for(let m of r){if(!xi(m,s.x,s.z,gi-1e-5))continue;let v=zi(m,s.x,s.z);if(v>s.y+(m.slope?c:a)+.003){m.y-m.hy>s.y+1&&(f=Fo(f,m.y-m.hy));continue}v>u&&(u=v,p=m.mat)}let x=s.y,g=s.grounded;s.y+=d*e,s.y+s.height>f&&f>x+1&&(s.y=f-s.height,s.vy=Fo(0,s.vy)),s.grounded=d<=0&&u>=s.y-(g?.255:0)-.001||u>s.y+.001,s.grounded&&(s.y=u,s.vy=0,s.surface=p,!g&&d<-2.4&&(s.land=Ae((-d-1.75)*.15),t.emit({type:"land",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:p,speed:-d})),g&&(s.stepOffset=Ae(s.stepOffset+x-s.y,-.19,.23))),s.stepOffset=os(s.stepOffset,0,19,e),s.eye=Ae(1.6-.54*s.stance+s.stepOffset,.97,Fo(s.height-.03,f-s.y-.06))}function h1(s,t,e,n){let i=Ae(t.pitch||0,-1.49,1.49);s.pitch=i,s.yaw=Number.isFinite(t.yaw)?t.yaw:0;let r=Ae(t.forward||0,-1,1),o=Ae(t.right||0,-1,1),a=t.sprint&&r>.2&&!t.crouch&&!t.aim&&!t.shoot&&!s.reload&&!s.inspect;s.sprint=os(s.sprint,a?1:0,8,n),s.stance=os(s.stance,t.crouch?1:0,13,n),s.aim=os(s.aim,t.aim&&!s.swap&&!s.inspect&&!s.reload?1:0,16,n);let l=(3.57+2.19*s.sprint)*(1-.48*s.stance)*(1-.36*s.aim)*(s.speedScale||1)/Cf(1,jh(r,o)),h=f3(s.yaw),d=p3(s.yaw),u=s.x,f=s.z,p=s.grounded?r||o?12.6:16.8:1.9;s.vx=os(s.vx,(o*d-r*h)*l,p,n),s.vz=os(s.vz,(-o*h-r*d)*l,p,n),t.jump&&!s.jumpWas&&s.grounded&&s.stance<.6&&(s.vy=5.25,s.grounded=!1,e.emit({type:"jump",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:s.surface})),s.jumpWas=!!t.jump,Rf(s,e,n),s.grounded&&(s.travel+=jh(s.x-u,s.z-f),s.travel>.98+s.sprint*.58-s.stance*.22&&(s.travel=0,e.emit({type:"step",actor:s,x:s.x,y:s.y+.06,z:s.z,mat:s.surface,speed:jh(s.vx,s.vz)})))}function u1(s,t){for(let e=0;e<s.length;e++){let n=s[e];if(!n.dead)for(let i=e+1;i<s.length;i++){let r=s[i];if(r.dead||Do(n.x-r.x)>.65||Do(n.z-r.z)>.65||n.y+n.height<=r.y||r.y+r.height<=n.y)continue;let o=n.x-r.x,a=n.z-r.z,c=jh(o,a);if(c>=2*gi)continue;let l=.5*(2*gi-c),h=c>0?o*l/c:l,d=c>0?a*l/c:0;n.x+=h,n.z+=d,r.x-=h,r.z-=d,Rf(n,t,0),Rf(r,t,0)}}}var{abs:Sr,max:uc,min:Zh,hypot:V5,round:d1,ceil:f1,floor:p1}=Math,Bi=.405,If=(s,t)=>s*4096+t,_3=.392,m1=(s,t)=>Math.sqrt((s.x-t.x)**2+(s.z-t.z)**2+(s.y-t.y)**2*1.8),$h=class{constructor(t){let e=t.static,n=t.grid,i=[],r=[];this.columns=new Map,this.nodes=[],this.zones=[],this.serial=0;let o=1e5,a=-1e5,c=1e5,l=-1e5;for(let d of e)o=Zh(o,d.x-d.hx),a=uc(a,d.x+d.hx),c=Zh(c,d.z-d.hz),l=uc(l,d.z+d.hz);for(let d=f1(uc(-56,o)/Bi);d<=p1(Zh(56,a)/Bi);d++)for(let u=f1(uc(-56,c)/Bi);u<=p1(Zh(56,l)/Bi);u++){let f=d*Bi,p=u*Bi;r.length=0,n.at(f,p,.35,.35,i);for(let x of i)if(Sr(x.x-f)<x.hx+.001&&Sr(x.z-p)<x.hz+.001){let g=zi(x,f,p);g>=-.1&&g<5&&!r.some(m=>Sr(m-g)<.025)&&r.push(g)}for(let x of r){if(r.some(_=>_>x&&_<=x+.221))continue;let g=!0;for(let _ of i)if(_.y-_.hy<x+1.78&&zi(_,f,p)>x+.221&&xi(_,f,p,.349)){if(zi(_,f,p)<=x+.341&&i.some(w=>w!==_&&zi(w,f,p)>x+.08&&zi(w,f,p)<x+.207&&xi(w,f,p,.344)))continue;g=!1;break}if(!g)continue;let m=If(d,u);this.columns.has(m)||this.columns.set(m,[]);let v={x:f,z:p,y:x,i:d,j:u,edges:[],zone:-1,g:0,f:0,stamp:0,closed:0,slot:-1};this.nodes.push(v),this.columns.get(m).push(v)}}let h=(d,u,f)=>this.columns.get(If(d.i+u,d.j+f))?.find(p=>Sr(d.y-p.y)<=_3);for(let d of this.nodes)for(let[u,f]of[[-1,0],[0,-1],[1,0],[0,1],[1,1],[1,-1],[-1,1],[-1,-1]]){let p=h(d,u,f);p&&(u&&f&&(!h(d,u,0)||!h(d,0,f)||!h(p,-u,0)||!h(p,0,-f))||d.edges.push(p))}this.main=[];for(let d of this.nodes){if(d.zone>=0)continue;let u=this.zones.length,f=[d];this.zones.push(f),d.zone=u;for(let p=0;p<f.length;p++)for(let x of f[p].edges)x.zone<0&&(x.zone=u,f.push(x));f.length>this.main.length&&(this.main=f)}this.zone=this.main[0]?.zone??-1,this.heap=[]}nearest(t,e=9){let n=d1(t.x/Bi),i=d1(t.z/Bi),r,o=1/0;for(let a=0;a<=e;a++){for(let c=-a;c<=a;c++)for(let l=-a;l<=a;l++){if(uc(Sr(c),Sr(l))!==a)continue;let h=this.columns.get(If(n+c,i+l));if(h){for(let d of h)if(d.zone===this.zone){let u=m1(d,t);u<o&&(r=d,o=u)}}}if(o<(a+.45)*Bi)return r}return r}up(t){let e=this.heap,n=t.slot;for(n<0&&(n=e.length);n>0;){let i=n-1>>1,r=e[i];if(r.f<=t.f)break;e[n]=r,r.slot=n,n=i}e[n]=t,t.slot=n}pop(){let t=this.heap,e=t[0],n=t.pop();if(t.length){let i=0;for(;;){let r=i*2+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=n.f))break;t[i]=t[r],t[i].slot=i,i=r}t[i]=n,n.slot=i}return e.slot=-1,e}path(t,e,n=null){let i=this.nearest(t),r=e?.edges?e:e&&this.nearest(e);if(!i||!r||i===r)return[];let o=++this.serial;for(this.heap.length=0,i.parent=null,i.stamp=o,i.slot=-1,i.g=0,i.f=0,this.up(i);this.heap.length;){let a=this.pop();if(a===r){let c=[];for(let l=a;l!==i;l=l.parent)c.push(l);return c.reverse()}a.closed=o;for(let c of a.edges){if(c.closed===o||c.zone!==this.zone)continue;let l=n&&(c.x-n.x)**2+(c.z-n.z)**2<.9?1.4:0,h=a.g+(c.x!==a.x&&c.z!==a.z?.573:Bi)+Sr(c.y-a.y)*.2+l;c.stamp===o&&h>=c.g||(c.stamp!==o&&(c.slot=-1),c.stamp=o,c.parent=a,c.g=h,c.f=h+m1(c,r)*1.14,this.up(c))}}return[]}};var{abs:Pf,min:Lf,max:g1,hypot:Tr,sin:No,cos:zo,atan2:Kh,PI:W5}=Math,Ff=s=>Kh(No(s),zo(s)),x1=[{kind:"Runner",speed:1.1,gap:5.5,aggression:.85},{kind:"Warden",speed:.89,gap:11,aggression:.4},{kind:"Rover",speed:1,gap:7.8,aggression:.62},{kind:"Relay",speed:1.04,gap:7.2,aggression:.5}];function y1(s,t){let e=t.random,n=x1[(s.id-1)%x1.length];s.personality=n.kind,s.speedScale=n.speed*(.93+.13*e()),s.ai={p:n,nextScan:t.time+.1+e()*.33,path:[],way:0,focus:null,memory:null,noise:null,noiseAt:-2,footAt:t.time+.9,anchor:{x:s.x,z:s.z},patience:t.time,evade:0,stuck:0,lane:e()>.5?-1:1,laneTime:0,jumpTime:0,nextError:0,errX:0,errY:0,respond:0,breakUntil:0,burst:0,stance:0,input:{slot:s.weapon,yaw:s.yaw,pitch:s.pitch}}}function v1(s,t){for(let e=1;e<s.actors.length;e++){let n=s.actors[e],i=n.ai;if(!i||n.dead||i.focus!==null||!s.hostile(n,t)||s.time-i.noiseAt<1.8)continue;let r=t.x-n.x,o=t.z-n.z,a=t.y-n.y,c=Tr(r,o,a);if(c>17||c<.2)continue;let l=s.ray(n.x,n.y+1.31,n.z,r/c,a/c,o/c,c)>.95*c;if(!l&&c>7)continue;let h=l?1.8:4;i.noise={x:t.x+(s.random()-.5)*h,y:t.y,z:t.z+(s.random()-.5)*h},i.noiseAt=s.time,i.reactToNoise=s.time+.23+s.random()*.37}}function b3(s,t,e){let n=s.options,i=n.difficulty-1,r=s.random,o=s.time,a=s.player,c=(t.x-a.x)**2+(t.z-a.z)**2>24**2;e.nextScan=o+(.169-.015*i+r()*.052)*(c?1.35:1);let l=1/0,h=null,d=No(t.yaw),u=zo(t.yaw),f=t.y+t.eye;for(let p of s.actors){if(p.dead||p.protection>.16||!s.hostile(t,p))continue;let x=p.x-t.x,g=p.z-t.z,m=Tr(x,g);if(m>32||m<.05)continue;let v=(-d*x-u*g)/m,_=m<1.3?-.5:.51-i*.057;if(v<_)continue;let w=m*(p.id===e.focus?.57:1)+(1-v)*2;if(w>=l)continue;let E=p.y+p.height*.665;for(let y=0;y<2;y++){y&&(E=p.y+p.height*.91);let b=E-f,M=Tr(m,b);if(s.ray(t.x,f,t.z,x/M,b/M,g/M,M)>=M-.055){h={x:p.x,y:p.y,z:p.z,at:E,vx:p.vx,vz:p.vz,id:p.id,seen:o},l=w;break}}}h?(e.focus!==h.id&&(e.respond=o+[.88,.62,.395,.265,.164][i]*(.86+.42*r())*n.reaction,e.nextError=0,e.breakUntil=0,e.burst=0),e.memory=h,e.focus=h.id,e.noise=null):e.focus!==null&&(e.focus=null,e.patience=o,e.path.length=0,e.way=0)}function w3(s,t,e){let n=s.time,i=s.random,r=s.nav,o=e.memory&&n-e.memory.seen<3.1,a=e.noise&&n-e.noiseAt<3.3&&n>e.reactToNoise;if(a&&!o&&!e.pursuing&&(e.patience=n,e.path.length=0),e.way>=e.path.length||n>e.patience){let c;if(e.pursuing=!1,o||a)c=o?e.memory:e.noise,e.memory=null,e.noise=null,e.pursuing=!0;else{for(let l=0;l<14;l++){let h=s.map.targets?.length&&i()<.36?s.map.targets:r.main,d=h[Math.floor(i()*h.length)];if(!d)break;let u=Tr(d.x-t.x,d.z-t.z);if(u>4&&u<15+e.p.aggression*17){c=d;break}}c?.radius&&(c={x:c.x,y:c.y-1.2,z:c.z}),c||(c=r.main[Math.floor(i()*r.main.length)])}e.path=r.path(t,c,e.avoid),e.way=0,e.avoid=null,e.patience=n+(e.pursuing?4.4:6+i()*4)}for(;e.way<e.path.length;e.way++){let c=e.path[e.way];if((t.x-c.x)**2+(t.z-c.z)**2>.095)break}return e.path[e.way]}function _1(s,t,e){let n=t.ai,i=s.time,r=n.input,o=s.random,a=s.options,c=a.difficulty-1;i>=n.nextScan&&b3(s,t,n),r.jump=!1,r.shoot=!1,r.aim=!1,r.crouch=!1,r.sprint=!1,r.reload=!1;let l=0,h=0,d=0,u=t.yaw,f=0;if(i>n.laneTime&&(n.laneTime=i+.82+1.12*o(),n.lane*=-1,n.stance=o()>.87?1:0),n.focus!==null){let m=n.memory,v=Lf(i-m.seen,.18),_=m.x-t.x+v*m.vx*.71,w=m.z-t.z+v*m.vz*.71,E=g1(.1,Tr(_,w));if(u=Kh(-_,-w),f=Kh(m.at-t.y-t.eye,E),i>n.nextError){let y=[.177,.123,.075,.05,.028][c]/a.accuracy*(1+Lf(E/24,1)*.11);n.errX=(o()-.5)*2*y,n.errY=(o()-.5)*1.66*y,n.nextError=i+.091+o()*.17}if(u+=n.errX,f+=n.errY,i>=n.respond){i>n.breakUntil&&i>n.burst&&(n.burst=i+.36+o()*.45+.045*c,n.breakUntil=n.burst+.18+(.54-.094*c)*o());let y=Ff(u-t.yaw);r.shoot=i<n.burst&&Pf(y)<.17&&Pf(t.pitch-f)<.18,r.aim=E>7,r.crouch=!!n.stance&&E>7;let b=n.lane*(.46+.04*c),M=Ae((E-n.p.gap)*.18,-.62,1);l=(_*M-w*b)/E,h=(w*M+_*b)/E,d=Lf(1,Tr(l,h))}}else{let m=w3(s,t,n);if(m){let v=n.path[Math.min(n.way+1,n.path.length-1)];l=m.x-t.x,h=m.z-t.z,u=Kh(t.x-v.x,t.z-v.z),f=Ae((v.y-t.y)*.28,-.22,.22),d=.91,r.sprint=n.p.aggression>.58&&Pf(Ff(u-t.yaw))<.38&&n.path.length-n.way>5}t.ammo<s.weapons[t.weapon].capacity*.47&&!t.reload&&(r.reload=!0)}if(i>=n.footAt){let m=(t.x-n.anchor.x)**2+(t.z-n.anchor.z)**2<.102&&d>.25;if(n.footAt=i+.87,n.anchor.x=t.x,n.anchor.z=t.z,m){n.stuck++,n.lane*=-1;let v=n.path[n.way];v&&(n.avoid={x:v.x,z:v.z}),n.evade=i+.42,n.path.length=0,n.patience=i,n.stuck>=2&&t.grounded&&(n.jumpTime=i+.03)}else n.stuck=0}i<n.evade&&(l=zo(t.yaw)*n.lane+No(t.yaw)*.64,h=-No(t.yaw)*n.lane+zo(t.yaw)*.64,d=.93),r.jump=n.jumpTime>i;let p=Ff(u-t.yaw),x=(4.2+.57*c)*e;r.yaw=t.yaw+Ae(p*(1-Math.exp(-(n.focus!==null?12+2.2*c:9)*e)),-x,x),r.pitch=os(t.pitch,f,12,e);let g=d/g1(.05,Tr(l,h));return r.forward=-(No(r.yaw)*l+zo(r.yaw)*h)*g,r.right=(zo(r.yaw)*l-No(r.yaw)*h)*g,r}var{abs:K5,min:Bo,max:en,sin:Jh,cos:Df,hypot:Nf,sqrt:S1,floor:b1}=Math,M3=["Kite","Pacer","Silt","Forge","Proxy","Talon","Echo","Soma","Vale","Rivet","Arrow","Circuit"],Uo=[{name:"Vela 9",capacity:12,damage:34,period:.235,charge:1.36,spread:.006,impulse:11},{name:"Kestrel",capacity:32,damage:15,period:.078,charge:1.67,spread:.016,impulse:7},{name:"Axis C",capacity:24,damage:22,period:.128,charge:1.84,spread:.008,impulse:10},{name:"Meridian",capacity:15,damage:39,period:.249,charge:2.13,spread:.003,impulse:16}],w1=s=>Ae((s>4?s/100:s)||1,.5,1.5);function S3(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function T3(s){return{mode:["ffa","team","target"].includes(s.mode)?s.mode:"ffa",bots:[2,4,6,8,12].includes(+s.bots)?+s.bots:6,difficulty:Ae(Math.round(s.difficulty||3),1,5),duration:Ae(+s.duration||180,1,3600),limit:Ae(Math.floor(+s.limit||20),1,5e3),respawn:Ae(+s.respawn||3,.3,30),physics:Ae(Math.floor(s.physics??2),0,3),accuracy:w1(s.accuracy),reaction:w1(s.reaction)}}function M1(s,t){return{id:s,team:t,name:s===0?"You":M3[s-1],score:0,kills:0,deaths:0,shots:0,hits:0,dead:!0,respawn:0,weapon:s===0?2:[1,2,0,3,2][(s-1)%5],streak:0,maxStreak:0,chargeCount:0,speedScale:1}}function E3(s,t){s.kick=en(0,s.kick-t/.14),s.land=en(0,s.land-t/.24),s.hurt=en(0,s.hurt-t/.34),s.shieldHit=en(0,s.shieldHit-t/.42),s.protection=en(0,s.protection-t),s.cooldown-=t,s.age+=t,s.since+=t,s.since>4.2&&(s.shield=Bo(50,s.shield+t*17))}function Bf(s,t,e,n,i,r,o){let a=-(s*n+t*i+e*r),c=o*o-s*s-t*t-e*e+a*a;return c<0||a<0?1/0:en(.01,a-S1(c))}function A3(s,t,e,n,i,r,o){let c=s-o.x,l=e-o.z,h=t-o.y,d=n*n+r*r,u=c*n+l*r,f=c*c+l*l-.326*.326;if(d>1e-4&&u*u-d*f>=0){let p=(-u-S1(u*u-d*f))/d;if(p>0&&h+p*i>=.326&&h+p*i<=o.height-.326)return p}return Bo(Bf(c,h-.326,l,n,i,r,.326),Bf(c,h-o.height+.326,l,n,i,r,.326))}var zf=new WeakMap,dc=class{constructor(t,e={},n=()=>{}){if(this.map=t,this.options=T3(e),this.weapons=Uo,this.emit=n,this.random=S3(e.seed??b1(Math.random()*4294967295)),this.time=0,this.ended=!1,this.result=null,this.scores=[0,0],this.combo=1,this.comboUntil=0,this.space=new Yh(t,this.options.physics,n),this.props=this.space.props,zf.has(t)||zf.set(t,new $h(this.space)),this.nav=zf.get(t),this.actors=[],this.player=M1(0,0),this.leader=this.player,this.actors.push(this.player),this.targets=[],this.team=this.options.mode==="team",this.challenge=this.options.mode==="target",this.spawn(this.player,!0),this.challenge)this.setupTargets();else for(let i=1;i<=this.options.bots;i++){let r=M1(i,this.team&&i%2===0?0:1);this.actors.push(r),this.spawn(r,!0)}}ray(t,e,n,i,r,o,a=120){return this.space.cast(t,e,n,i,r,o,a).distance}hostile(t,e){return t!==e&&(!this.team||t.team!==e.team)}spawn(t,e=!1){let n=this.map.spawns[0];if(t.id||!e){let c=-1/0;for(let l of this.map.spawns){let h=26,d=0;for(let f of this.actors){if(t===f||f.dead)continue;let p=f.x-l.x,x=f.z-l.z,g=f.y-l.y,m=Nf(p,g,x);if(m<1.55&&(d+=1e3),!this.hostile(t,f)){m<4&&(d+=4);continue}h=Bo(h,m),!e&&m>.1&&m<20&&this.ray(l.x,l.y+1.41,l.z,p/m,g/m,x/m,m)>=m-.1&&(d+=3)}for(let f of this.props)f.y-f.hy<l.y+1.78&&f.y+f.hy>l.y+.01&&xi(f,l.x,l.z,.36)&&(d+=50);let u=h-d+this.random()*2;u>c&&(n=l,c=u)}if(!n||c<-38)for(let l=0;l<160;l++){let h=this.nav.main[b1(this.random()*this.nav.main.length)];if(!h)break;if(!this.actors.some(d=>t!==d&&!d.dead&&Nf(h.x-d.x,h.z-d.z)<3)&&!this.props.some(d=>xi(d,h.x,h.z,.4))){n=h;break}}}let{x:i,y:r,z:o}=n,a=Uo.map(c=>c.capacity);Object.assign(t,{x:i,y:r,z:o,yaw:n.yaw??Math.atan2(i,o),pitch:0,vx:0,vy:0,vz:0,grounded:!0,jumpWas:!1,stance:0,aim:0,sprint:0,eye:1.6,height:1.78,hp:100,shield:50,shieldHit:0,protection:e?1.15:1.8,hurt:0,dead:!1,deathAge:0,respawn:0,reload:0,inspect:0,swap:0,kick:0,land:0,travel:0,surface:"concrete",stepOffset:0,since:0,age:0,charges:a,ammo:a[t.weapon],cooldown:0,reloadAlt:!1,heldReload:!1,heldInspect:!1}),t.id&&y1(t,this),e||this.event(t,"spawn")}setupTargets(){let t=this.map.targets?.length?this.map.targets:this.map.spawns;for(let e=0;e<t.length;e++){let n=t[e],i=n.x,r=n.y+(this.map.targets?.length?0:1.6),o=n.z,a=n.radius||.35,c=e%2,l=1-c,h=en(0,Bo(1.4,this.ray(i,r,o,c,0,l,2)-a-.12,this.ray(i,r,o,-c,0,-l,2)-a-.12));this.targets.push({id:e,x:i,y:r,z:o,bx:i,by:r,bz:o,phase:this.random()*6.28,period:1.25+this.random()*.9,amp:e%4===0?0:h,dx:c,dz:l,radius:a,bonus:e%5===2,active:!0,delay:0})}}targetsStep(t){let e=.56+this.options.difficulty*.147;for(let n of this.targets){n.active||(n.delay=en(0,n.delay-t),n.delay||(n.active=!0));let i=n.amp*Jh(this.time*n.period*e+n.phase);n.x=n.bx+n.dx*i,n.z=n.bz+n.dz*i,n.y=n.by+.105*Jh(this.time*2.7+n.phase)}this.time>this.comboUntil&&(this.combo=1)}event(t,e,n={}){this.emit({type:e,actor:t,x:t.x,y:t.y+t.eye-.14,z:t.z,weapon:t.weapon,...n})}equipment(t,e,n){let i=Uo[t.weapon],r=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<4?e.slot:t.weapon;if(r!==t.weapon&&!t.swap&&(t.swap=.001,t.requested=r,t.inspect=t.reload=0,this.event(t,"swap",{to:r})),t.swap){let o=t.swap;t.swap+=n/.56,o<.5&&t.swap>=.5&&(t.weapon=t.requested,t.ammo=t.charges[t.weapon]),t.swap>=1&&(t.swap=0);return}if(t.reload){t.reload+=n/(i.charge*(t.reloadAlt?1.04:1)),t.reload>=1&&(t.reload=0,t.ammo=t.charges[t.weapon]=i.capacity);return}if(e.reload&&!t.heldReload&&t.ammo<i.capacity||!t.ammo&&t.cooldown<=0){t.reload=.001,t.inspect=0,t.reloadAlt=!!(t.chargeCount++%2),this.event(t,"reload",{alt:t.reloadAlt});return}e.inspect&&!t.heldInspect&&!e.shoot&&!t.inspect&&(t.inspect=.001,this.event(t,"inspect")),t.inspect&&(t.inspect+=n/1.9,(e.shoot||e.sprint||e.aim||t.inspect>=1)&&(t.inspect=0)),e.shoot&&t.cooldown<=0&&t.ammo>0&&!t.inspect&&t.sprint<.62&&(t.protection=0,t.cooldown=en(0,t.cooldown+n)+i.period-n,t.kick=1,t.shots++,t.charges[t.weapon]=--t.ammo,this.fire(t,i))}fire(t,e){let{x:n,z:i}=t,r=t.y+t.eye,o=e.spread*(t.grounded?1:2.45)*(1-.86*t.aim)*(1-.34*t.stance)*(.33+.15*Nf(t.vx,t.vz)),a=t.yaw+(this.random()-.5)*2*o,c=t.pitch+(this.random()-.5)*2*o,l=-Jh(a)*Df(c),h=Jh(c),d=-Df(a)*Df(c),{distance:u,box:f,nx:p,ny:x,nz:g}=this.space.cast(n,r,i,l,h,d),m=u,v=null;if(this.challenge)for(let y of this.targets){if(!y.active)continue;let b=Bf(n-y.x,r-y.y,i-y.z,l,h,d,y.radius);b<m&&(m=b,v=y)}else for(let y of this.actors){if(y===t||y.dead)continue;let b=A3(n,r,i,l,h,d,y);b<m&&(m=b,v=y)}let _={x:n+l*m,y:r+h*m,z:i+d*m};if(this.event(t,"shot",{x:n,y:r,z:i,dx:l,dy:h,dz:d,distance:m}),this.challenge||v1(this,t),!v){f&&(this.space.impact(f,_.x,_.y,_.z,l,h,d,e.impulse),this.event(t,"impact",{..._,nx:p,ny:x,nz:g,mat:f.mat,prop:!!f.dynamic,glass:!!f.breakable,surface:f}));return}if(this.challenge){t.hits++,v.active=!1,v.delay=2.2+this.random()*1.6;let y=this.combo,b=y*(v.bonus?2:1);this.combo=Bo(5,this.combo+1),this.comboUntil=this.time+2.7,t.score+=b,this.event(t,"target",{..._,points:b,combo:y,bonus:v.bonus,target:v});return}if(!this.hostile(t,v)||v.protection>0)return;t.hits++;let w=v.shield,E=Bo(e.damage,w+v.hp);v.shield=en(0,w-E),v.hp=en(0,v.hp-en(0,E-w)),v.since=0,v.hurt=1,w&&(v.shieldHit=1),this.event(t,"hit",{..._,victim:v,damage:E,shield:w>0,broke:w>0&&!v.shield}),v.hp||(v.dead=!0,v.deaths++,v.streak=0,v.deathAge=0,v.respawn=this.options.respawn,v.reload=v.inspect=v.swap=0,v.vx=v.vz=0,t.kills++,t.score++,t.streak++,t.maxStreak=en(t.streak,t.maxStreak),this.scores[t.team]++,t.score>this.leader.score&&(this.leader=t),this.event(t,"kill",{..._,victim:v}))}finish(){let t=!1,e,n,i=this.player;if(this.challenge)t=i.score>=this.options.limit,e=t?"Challenge complete":"Time expired",n=i.score+" / "+this.options.limit+" points";else if(this.team){let[r,o]=this.scores;t=r>o,e=r===o?"Draw":t?"Team victory":"Team defeat",n=r+" \u2013 "+o}else{let r=this.actors.filter(o=>o.score===this.leader.score).length>1;t=!r&&this.leader===i,e=r?"Draw":t?"Victory":"Defeat",n=r?"Tied on "+this.leader.score:this.leader.name+" \xB7 "+this.leader.score+" points"}this.result={won:t,title:e,reason:n},this.ended=!0,this.emit({type:"end",result:this.result,x:i.x,y:i.y,z:i.z})}step(t,e={}){if(this.ended||t<=0)return;this.time+=t;let n=this.options.limit;this.challenge&&this.targetsStep(t),this.space.run(t,this.options.physics);for(let r of this.actors){if(r.dead){r.hurt=en(0,r.hurt-t/.34),r.shieldHit=en(0,r.shieldHit-t/.42),r.deathAge+=t,r.respawn=en(0,r.respawn-t),r.respawn||this.spawn(r);continue}E3(r,t);let o=r.id?_1(this,r,t):e;h1(r,o,this.space,t),this.equipment(r,o,t),r.heldReload=!!o.reload,r.heldInspect=!!o.inspect,(!Number.isFinite(r.x+r.y+r.z)||r.y<-8)&&this.spawn(r)}u1(this.actors,this.space),((this.team?en(...this.scores):this.leader.score)>=n||this.time>=this.options.duration-1e-7)&&this.finish()}dispose(){this.space.dispose()}};function T1(s){let t=[],e=0,n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let[h,d]of Object.entries(s))if(["metal","wood","poly","cloth","leather"].includes(h)){t.push([d,e]),e+=d.p.length/3;for(let u=0;u<d.p.length;u+=3)for(let f=0;f<3;f++)n[f]=Math.min(n[f],d.p[u+f]),i[f]=Math.max(i[f],d.p[u+f])}if(e<50)return;let r=Math.min(940,640/Math.max(i[0]-n[0],i[1]-n[1],i[2]-n[2])),o=n.map((h,d)=>Math.ceil((i[d]-h)*r)+4),a=new Float32Array(e),c=new Float32Array(Math.max(o[0]*o[1],o[2]*o[1],o[2]*o[0])),l=new Float32Array(c.length);for(let h=0;h<3;h++){let d=(h+1)%3,u=(h+2)%3,f=o[d];c.fill(-1/0),l.fill(1/0);for(let[{p,i:x}]of t)for(let g=0;g<x.length;g+=3){let m=x[g]*3,v=x[g+1]*3,_=x[g+2]*3,w=(p[m+d]-n[d])*r+2,E=(p[m+u]-n[u])*r+2,y=p[m+h],b=(p[v+d]-p[m+d])*r,M=(p[v+u]-p[m+u])*r,T=p[v+h]-y,S=(p[_+d]-p[m+d])*r,A=(p[_+u]-p[m+u])*r,I=p[_+h]-y,C=b*A-M*S;if(Math.abs(C)<.2)continue;let z=Math.ceil(w+Math.min(0,b,S)),N=Math.floor(w+Math.max(0,b,S)),L=Math.ceil(E+Math.min(0,M,A)),H=Math.floor(E+Math.max(0,M,A));for(let F=L;F<=H;F++)for(let O=z;O<=N;O++){let X=((O-w)*A-(F-E)*S)/C,j=((F-E)*b-(O-w)*M)/C;if(X<0||j<0||X+j>1)continue;let $=y+X*T+j*I,tt=O+F*f;$>c[tt]&&(c[tt]=$),$<l[tt]&&(l[tt]=$)}}for(let[{p,n:x},g]of t)for(let m=0;m<p.length;m+=3){let v=Math.round((p[m+d]-n[d])*r+2)+f*Math.round((p[m+u]-n[u])*r+2),_=x[m+h],w=p[m+h],E=c[v]-w,y=w-l[v],b=_*_,M=E>.0014?Math.min(1,E*265):0,T=y>.0014?Math.min(1,y*265):0;a[g+m/3]+=b*(_>0?M:T)*.28+(1-b)*(M+T)*.066}}for(let[{c:h},d]of t)for(let u=0;u<h.length;u+=3){let f=1-a[d+u/3];h[u]*=f,h[u+1]*=f,h[u+2]*=f}}function Qh(s){return s.customProgramCacheKey=()=>"RF-finish-v1",s.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 rfLocal,rfHalf; varying vec3 vLocalPart,vHalfPart;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vLocalPart=rfLocal;
   vHalfPart=rfHalf;
  `),t.fragmentShader=`varying vec3 vLocalPart,vHalfPart;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec3 rfPattern=texture2D(roughnessMap,vRoughnessMapUv).rgb;
   float roughnessFactor=roughness*rfPattern.g;
   vec3 rfD=max(vHalfPart-abs(vLocalPart),vec3(0.));
   float rfEdgeD=min(max(rfD.x,rfD.y),max(rfD.z,min(rfD.x,rfD.y)));
   float rfNear=1.-smoothstep(.00008,.00125,rfEdgeD);
   float rfEdge=rfNear*(.044+.31*smoothstep(.43,.91,rfPattern.r));
   float rfScratch=(.102+.31*rfNear)*rfPattern.b;
   float rfWear=min(.46,rfEdge+rfScratch);
   float rfAlloy=step(.4,metalness);
   vec3 rfBase=diffuseColor.rgb;
   vec3 rfBare=mix(rfBase*1.6+vec3(.026),vec3(.41,.396,.378),rfAlloy);
   diffuseColor.rgb=mix(rfBase,rfBare,rfWear);
   roughnessFactor=max(mix(roughnessFactor,.31,rfWear*.89),roughness>1.2?.57:.175);
  `)},s}var fc=new V;function ni(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;fc.copy(t),fc[n]=0,fc.normalize();let l=.5*o/(o+a),h=1-fc.angleTo(s)/c;return Math.sign(fc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var tu=class s extends Ci{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new V,g=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=ni(x,l,"z","y",r,n),f[v+1]=1-ni(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-ni(x,l,"z","y",r,n),f[v+1]=1-ni(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-ni(x,l,"x","z",r,t),f[v+1]=ni(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-ni(x,l,"x","z",r,t),f[v+1]=1-ni(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-ni(x,l,"x","y",r,t),f[v+1]=1-ni(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=ni(x,l,"x","y",r,t),f[v+1]=1-ni(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var he=(s=0,t=0,e=0)=>new V(s,t,e),kf=he(0,1,0),{abs:Er,min:Ar,max:yi,sin:jt,cos:fe,sqrt:iu,PI:Hn}=Math,ii=Hn*2,$t=Hn/2,Cr=s=>yi(0,Ar(1,s)),Sn=(s,t,e)=>s+(t-s)*e,Oo=s=>Cr(s)**2*(3-2*Cr(s)),si=(s,t,e,n)=>Sn(s,t,1-Math.exp(-e*n)),as=(s,t,e,n,i)=>Oo((s-t)/(e-t))*(1-Oo((s-n)/(i-n))),eu=new Yt;function C3(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}var ke=512;function Uf(s,t=!1){let e=new Ks(s,ke,ke,_n);return e.wrapS=e.wrapT=Ai,e.anisotropy=4,e.generateMipmaps=!0,e.magFilter=mn,e.minFilter=Qn,t&&(e.colorSpace=xe),e.needsUpdate=!0,e}function nu(s){let t=s==="alloy",e=s==="wood",n=s==="hide",i=(u,f)=>(u&511)+((f&511)<<9),r=new Uint8ClampedArray(ke*ke*4),o=new Float32Array(ke*ke),a=new Uint8ClampedArray(ke*ke*4),c=new Uint8ClampedArray(ke*ke*4),l=C3(t?8246:e?7417:n?598:2246),h=new Float32Array(ke*ke);for(let u=0;u<h.length;u++)h[u]=l()-.5;let d=(u,f,p)=>{let x=Math.floor(u/p)*p,g=Math.floor(f/p)*p,m=(u-x)/p,v=(f-g)/p;return Sn(Sn(h[i(x,g)],h[i(x+p,g)],m),Sn(h[i(x,g+p)],h[i(x+p,g+p)],m),v)};for(let u=0;u<ke;u++)for(let f=0;f<ke;f++){let p=i(f,u),x=h[p],g=d(f,u,32)*.67+d(f,u,8)*.33,m,v,_;if(t){let w=d(9*f,u,16),E=d(3*f,u,4),y=d(f,u,64)*.55+d(f,u,16)*.45;m=.055*x+.025*w+.015*E,v=224+x*17+g*22+w*9+E*11+y*29,_=135+82*y+44*g+36*x+28*w,c[4*p]=120+88*g+158*y+110*x+55*E}else if(e){let w=ii*u/ke,E=jt(w)+.67*jt(2*w+2.18*d(f,u,128)),y=f+E*5.4+d(f,u,128)*32+d(f,u,32)*3.4,b=ii*18*y/ke,M=jt(b)-.48*fe(b*2)+.24*jt(b*3),T=d(y*7,u,8),S=d(y*3,u,4),A=M*.49+T+S*.57;m=.049*A+x*.091,v=215+A*29+x*21+g*27+d(f,u,128)*33,_=143-A*21+x*28+g*35}else if(n){let w=d(f,u,2),E=d(2*f+u,u,16),y=Math.max(0,.22-Math.abs(.6*(w+.5*x)+g));m=.22*w+.098*x-.34*y+.17*E,v=211+31*g+32*x+19*E-80*y+18*w,_=174+45*g+31*x+44*y+37*E}else{let w=jt($t*f+.6*x),E=fe($t*u-.5*x),y=fe((f-u)*Hn/4)>0?w:E;m=.45*y+.29*x+.11*g,v=212+25*y+x*54+g*46,_=220+30*y+x*15}o[p]=m,r[4*p]=v,r[4*p+1]=v,r[4*p+2]=v,r[4*p+3]=255,a[4*p+3]=_}if(t)for(let u=0;u<218;u++){let f=l()*ke,p=l()*ke,x=2+l()**3*84,g=l()*ii,m=fe(g),v=jt(g),_=30+225*l()**2;for(let w=0;w<x;w++){let E=i(Math.round(f+m*w),Math.round(p+v*w+.5*jt(w*.3)));if(l()<.11)continue;o[E]-=.14;let y=l()*28;c[4*E+2]=_*(.6+.4*l()),r[4*E]+=y,r[4*E+1]+=y,r[4*E+2]+=y,a[4*E+3]-=24}}for(let u=0;u<ke;u++)for(let f=0;f<ke;f++){let p=i(f,u),x=o[i(f-1,u)]-o[i(f+1,u)],g=o[i(f,u-1)]-o[i(f,u+1)],m=127/iu(x*x+g*g+1);c[4*p+3]=255,c[4*p+1]=a[4*p+3],a[4*p]=128+m*x,a[4*p+1]=128+m*g,a[4*p+2]=128+m,a[4*p+3]=255}return{map:Uf(new Uint8Array(r.buffer),!0),roughnessMap:Uf(new Uint8Array(c.buffer)),normalMap:Uf(new Uint8Array(a.buffer))}}function A1(){let s=nu("fabric"),t=nu("alloy"),e=nu("wood"),n=nu("hide"),i=(o,a,c,l)=>new xn({vertexColors:!0,roughness:a,metalness:c,normalScale:new yt(l,l),...o});return{cloth:i(s,1.01,.008,.6),leather:i(n,.95,.035,.82),metal:Qh(i(t,.78,.69,.68)),poly:Qh(i(t,1.35,.044,1.21)),glass:new xn({vertexColors:!0,metalness:.47,roughness:.15,envMapIntensity:1.55}),wood:Qh(i(e,.92,.031,.47)),lit:new Bn({vertexColors:!0,toneMapped:!1}),coating:new xn({vertexColors:!0,roughness:.16,metalness:.63,transparent:!0,opacity:.115,depthWrite:!1}),marker:new xn({color:16777215,roughness:.75,metalness:.05}),paint:new xn({vertexColors:!0,roughness:.63,metalness:.25})}}function E1(s,t){return Math.sign(s)*Math.pow(Er(s),t)}var ve=he(),Ui=he(),R3=new $e,Of=new an;function I3(){return{p:[],n:[],u:[],c:[],i:[],s:[],local:[],half:[]}}var P3={cloth:.177,leather:.187,poly:.182,wood:.32,metal:.179,glass:.3},vi=class{constructor(t=!1,e=!1){this.pool={},this.simple=t,this.skin=e,this.joint=0}section(t){return this.joint=t,this}push(t,e,n,i,r,o,a=0,c=0,l=0,h=1){var S;let d=this.simple&&e!=="marker"&&e!=="glass"?this.skin?"cloth":"paint":e,u=(S=this.pool)[d]??(S[d]=I3()),f=u.p.length/3,p=1/(P3[e]||.22),{position:x,normal:g}=t.attributes,m=t.index?.array,v=t.attributes.uv,_=t.userData.grey,w=a||c||l;w&&Of.setFromEuler(R3.set(a,c,l));let E=d==="metal"||d==="wood"||d==="poly",y,b,M,T;E&&(t.computeBoundingBox(),y=t.boundingBox.getCenter(he()),b=t.boundingBox.getSize(he()).multiplyScalar(.5),t.type==="ExtrudeGeometry"&&(M=he().fromBufferAttribute(g,0)),t.type==="CylinderGeometry"&&(T=t.parameters)),eu.setHex(n);for(let A=0;A<x.count;A++){ve.fromBufferAttribute(x,A),Ui.fromBufferAttribute(g,A);let I,C;if(t.userData.scale)I=v.getX(A)*p,C=v.getY(A)*p;else{let N=Er(Ui.x),L=Er(Ui.y),H=Er(Ui.z);N>=yi(L,H)?(I=ve.y*p,C=ve.z*p):L>H?(I=ve.x*p,C=ve.z*p):(I=ve.x*p,C=ve.y*p)}if(E){let N=M?Er(Ui.dot(M)):0;if(N>.27&&N<.94)u.local.push(0,0,0),u.half.push(25e-5,25e-5,25e-5);else if(T){let L=ve.y>0?T.radiusTop:T.radiusBottom;u.local.push(iu(ve.x*ve.x+ve.z*ve.z),ve.y,0),u.half.push(L,b.y,1)}else u.local.push(ve.x-y.x,ve.y-y.y,ve.z-y.z),u.half.push(b.x,b.y,b.z)}w&&(ve.applyQuaternion(Of),Ui.applyQuaternion(Of));let z=h*(_?_[A]:1);u.c.push(eu.r*z,eu.g*z,eu.b*z),u.p.push(ve.x+i,ve.y+r,ve.z+o),u.n.push(Ui.x,Ui.y,Ui.z),u.u.push(I+i*.7,C+o*.5),this.skin&&u.s.push(this.joint,0,0,0)}if(m)for(let A=0;A<m.length;A++)u.i.push(f+m[A]);else for(let A=0;A<x.count;A++)u.i.push(f+A);t.dispose()}box(t,e,n,i,r,o,a,c,l=0,h=0,d=0,u=0){let f=this.fitted&&Ar(o,a,c)>.029?.006:l&&!this.simple?l:0,p=f?new tu(o,a,c,1,f):new Ci(o,a,c);this.push(p,t,e,n,i,r,h,d,u)}oval(t,e,n,i,r,o,a,c,l=0,h=0,d=0,u=12){this.simple&&(u=this.fitted?10:8);let f=new nr(1,u,yi(4,u>>1)).scale(o*.5,a*.5,c*.5);this.push(f,t,e,n,i,r,l,h,d)}cyl(t,e,n,i,r,o,a,c=0,l=0,h=0,d=16,u=o){let f=this.simple?Ar(d,8):d,p=new ba(o,u,a,f);for(let x=0;x<2*f+2;x++){let g=p.attributes.uv;g.setXY(x,g.getX(x)*ii*o,g.getY(x)*a)}for(let x=2*f+2;x<p.attributes.position.count;x++){let g=p.attributes.position;p.attributes.uv.setXY(x,g.getX(x),g.getZ(x))}p.userData.scale=!0,this.push(p,t,e,n,i,r,c,l,h)}loft(t,e,n,i=1,r=16,o=!1,a=0){this.simple&&(r=Ar(r,this.fitted?12:10));let c=this.fitted&&a>0;if(c){let v=[];n.forEach((_,w)=>{if(v.push(_),w===n.length-1)return;let E=n[w+1],y=Math.ceil((E[0]-_[0])/.019);for(let b=1;b<y;b++)v.push([0,1,2,3,4,5].map(M=>Sn(_[M]??+(M===5),E[M]??+(M===5),b/y)))}),n=v}let l=[],h=[],d=[],u=[],f=n.reduce((v,_)=>v+_[1]+_[2],0)/n.length*.25,p=0,x=o?1:0;for(let[v,[_,w,E,y=0,b=0,M=1]]of n.entries()){for(let T=0;T<=r;T++){let S=ii*(T%r)/r,A=c?jt(3.3*fe(S)+_*148+1.6*jt(S*2+_*51)):0,I=1+a*(.44*jt(S*3+v*2)+.33*fe(S*5+v*.6)+.66*A),C=w*E1(fe(S),i)*I*.5,z=E*E1(jt(S),i)*I*.5;if(x?l.push(C+y,b-z,_):l.push(C+y,_,b+z),d.push(M*(1+.02*jt(S+v)+.16*A)),h.push(ii*f*T/r,_),v&&T){let N=p+T;u.push(N-r-2,N-1,N,N-r-2,N,N-r-1)}}p+=r+1}for(let v of[0,n.length-1]){let _=l.length/3;for(let w=0;w<r;w++){let E=3*(v*(r+1)+w);l.push(l[E],l[E+1],l[E+2]),d.push(n[v][5]??1),h.push(l[E],l[E+(x?1:2)]),w>1&&(v?u.push(_,_+w,_+w-1):u.push(_,_+w-1,_+w))}}let g=new Ee;g.setAttribute("position",new Zt(l,3)),g.setAttribute("uv",new Zt(h,2)),g.userData={scale:!0,grey:d},g.setIndex(u),g.computeVertexNormals();let m=g.attributes.normal;for(let v=0;v<n.length;v++){let _=v*(r+1),w=_+r;ve.fromBufferAttribute(m,_).add(Ui.fromBufferAttribute(m,w)).normalize(),m.setXYZ(_,ve.x,ve.y,ve.z),m.setXYZ(w,ve.x,ve.y,ve.z)}this.push(g,t,e,0,0,0)}tube(t,e,n,i,r=6,o=1){let a=new _s(n.map(d=>he(...d)),!1,"centripetal"),c=new Fa(a,yi(2,(n.length-1)*o),i,r,!1),l=c.attributes.uv,h=a.getLength();for(let d=0;d<l.count;d++)l.setXY(d,l.getX(d)*h,l.getY(d)*ii*i);c.userData.scale=!0,this.push(c,t,e,0,0,0)}geo(){let t={};!this.skin&&!this.simple&&T1(this.pool);for(let[e,n]of Object.entries(this.pool)){let i=t[e]=new Ee;for(let[r,o,a]of[["position",n.p,3],["normal",n.n,3],["uv",n.u,2],["color",n.c,3]])i.setAttribute(r,new Zt(o,a));if(n.local.length&&(i.setAttribute("rfLocal",new Zt(n.local,3)),i.setAttribute("rfHalf",new Zt(n.half,3))),this.skin){i.setAttribute("skinIndex",new $s(n.s,4));let r=new Float32Array(n.s.length);for(let o=0;o<r.length;o+=4)r[o]=1;i.setAttribute("skinWeight",new on(r,4))}i.setIndex(n.i),i.computeBoundingSphere()}return t}};function Oi(s,t,e=!1){let n=new Ue;for(let[i,r]of Object.entries(s)){let o=new Fe(r,t[i]);e?o.layers.set(1):o.castShadow=o.receiveShadow=!0,n.add(o)}return n}var le=.001,_i=Math.PI/2,bi=[-1,1],{sin:ko,cos:mc}=Math,_t="metal",_e="poly",Rr="wood",we=1448218,pc=2369064,Tn=3751231,Ve=5396055,wi=6316124,gc=8881275,Vf=2631978,Ir=12356947;function C1(s,t){return s.map(([n,i])=>new yt(t?-n:n,i))}function Pr(s,t,e,n,i,r=4){let o=[];for(let a=0;a<4;a++){let c=s+(e/2-i)*(a===1||a===2?-1:1),l=t+(n/2-i)*(a>=2?-1:1);for(let h=0;h<=r;h++){let d=(a+h/r)*_i;o.push([c+i*mc(d),l+i*ko(d)])}}return o}function L3(s,t){function e(h,d,u,f,p,x,g,m=[],v=1,_=!0){let w=new po(C1(g,_));for(let b of m){let M=C1(b,_);$n.isClockWise(M)&&M.reverse(),w.holes.push(new Qs(M))}let E=s.simple?0:Math.min(v,.42*x),y=new Ia(w,{depth:x-2*E,bevelEnabled:E>0,bevelSize:E,bevelThickness:E,bevelSegments:1});y.translate(0,0,-x*.5+E).scale(le,le,le),_&&y.rotateY(_i),s.push(y,h,d,u*le,f*le,p*le)}let n=(h,d,u,f,p,x,g)=>e(h,d,u,0,0,f,p,x,g),i=(h,d,u,f,p,x,g,m)=>e(h,d,0,u,f,p,x,g,m,!1),r=(h,d,u,f,p,x,g,m,v=0,_=0,w=0,E=0)=>s.box(h,d,u*le,f*le,p*le,x*le,g*le,m*le,v*le,_,w,E),o=(h,d,u,f,p,x,g,m="z",v=16,_=x)=>s.cyl(h,d,u*le,f*le,p*le,x*le,g*le,m==="z"?_i:0,0,m==="x"?_i:0,v,_*le);return{b:s,side:n,across:i,box:r,disc:o,rivet:(h,d,u,f=3.4,p=wi,x="x")=>{if(s.simple)return;let g=(m,v,_,w,E)=>o(_t,_,h+(x==="x"?m*Math.sign(h):0),d+(x==="y"?m:0),u+(x==="z"?m:0),v,E,x,w);g(0,f*1.24,we,12,1.1),g(.45,f,p,12,1.1),g(1,f*.49,we,6,.4)},ink:(h,d,u,f,p,x,g,m)=>t(s,h,d*le,u*le,f*le,p*le,x*le,g,m),long:(h,d,u,f=.65,p=18)=>s.loft(h,d,u.map(([x,g,m,v,_])=>[x*le,g*le,m*le,0,v*le,_??1]),f,p,!0),high:!s.simple}}function F3(s,t){let{disc:e,box:n,across:i,ink:r,rivet:o,high:a}=s,c=-48,l=[[-37,-24],[-37,11],[-34,18],[-21,28],[21,28],[34,18],[37,11],[37,-24],[30,-31],[-30,-31]],h=[[-29,-14],[-29,10],[-27,13],[-19,21],[19,21],[27,13],[29,10],[29,-14],[24,-20],[-24,-20]],d=(u,f)=>u.map(([p,x])=>[f*p,f*x]);if(n(_t,Tn,0,t-35,c,80,17,75,2.6),i(_t,4540489,t,c,47,l,[h],1.35),!!a){i(_e,2434857,t,c+20,10,d(l,1.023),[d(h,.952)],.76),i(_t,wi,t,c+25.15,1.45,d(l,.983),[d(h,1.076)],.29),i(_t,we,t,c-23,4,d(l,.995),[d(h,.918)],.72),i("coating",7053226,t,c-15,1.3,h,[],.1),e("lit",16728610,0,t,c-11,1.46,.65,"z",14),e("lit",16767402,0,t,c-10.56,.74,.43,"z",14);for(let u of bi){n(_e,we,35*u,t-40,c,13,9,72,1.4);for(let p=0;p<2;p++)o(41.4*u,t-39,c+23-p*46,3.5);n(_t,Ve,u*29,t-33,c+37.5,14,14,5,1.8),o(29*u,t-33,c+40,3,gc,"z");let f=u===1?10:20;e(_t,we,37*u,t-7,c-1,12,6,"x",20),e(_t,Tn,42*u,t-7,c-1,10,8,"x",24);for(let p=0;p<f;p++){let x=4*_i*p/f;n(_t,Ve,43*u,t-7+10*mc(x),c-1+10*ko(x),6,1.1,1,0,x)}e(_t,wi,46*u,t-7,c-1,8,1,"x",16),e(_e,we,46.55*u,t-7,c-1,6,1,"x",16),n(_t,11448746,47.1*u,t-7,c-1,1,1.2,7,0,.3);for(let p=0;p<4;p++)n(_t,3751228,34*u,t-12+p*5,c+25.5,4.4,.6,.3)}n(_e,we,0,t-32,c+37,42,13,4,1.5);for(let u of bi)n(_e,4408131,10*u,t-32,c+39,18,10,2,1),n(_t,13355195,10*u,t-32,c+40.12,5,.96,.5);n(_t,13355195,10,t-32,c+40.09,1,5,.6),r(4,0,t-26,c+25.95,37,5.5,0,11579559);for(let u=-2;u<=2;u++)n(_t,Ve,u*6,t+25,c+25.78,1,u===0?3.2:1.7,.46);for(let u of bi)o(31*u,t+15,c+25.95,1.88,Ve,"z")}}function D3(s){let{side:t,box:e,disc:n,rivet:i,high:r,long:o}=s;t(_e,3422263,0,45,[[91,64],[130,59],[174,8],[180,2],[201,0],[201,54],[165,73],[110,78],[87,71]],[[[130,52],[175,42],[183,37],[183,15],[170,16],[148,38]]],2.7),n(_t,Tn,0,66,97,22,64,"z",24);for(let l=0;l<3;l++)n(_t,[pc,wi,we][l],0,66,91+l*5,26,4,"z",20);if(t(_e,Vf,0,63,[[185,52],[196,74],[208,74],[214,68],[211,-14],[216,-33],[206,-39],[184,-34],[178,-29],[189,2]],[],4),o(_e,3948608,[[114,44,30,67],[120,55,34,67],[134,62,40,64],[165,65,46,60],[189,63,51,55],[201,55,52,50]],.57),!!r){o(_e,2106405,[[122,49,25,74],[129,55,27,74],[174,61,32,69],[193,54,32,65],[198,49,32,62]],.52);for(let l of bi){t(_e,Tn,31*l,3,[[137,52],[145,69],[183,61],[190,52],[173,45]],[],1);for(let h of[147,180])i(33*l,56,h,2.84,wi);for(let h=0;h<3;h++)e(_e,we,l*32.8,50,158+6*h,1.8,11,2,0,-.38);for(let h=0;h<11;h++)e(_e,2171941,l*31.3,38-6*h,201,2.7,2,17,.5);n(_t,we,l*30,15,196,9,9,"x"),n(_t,wi,l*34.55,15,196,7,1,"x",20),n(_t,we,l*35.2,15,196,5,1,"x"),i(24*l,54,110,3);for(let h=111;h<=117;h+=3)e(_t,we,l*10,85.5,h,1,2,1)}}}function N3(s,t){let{side:e,across:n,box:i,disc:r,ink:o,rivet:a,long:c,high:l}=s;e(_t,4541001,0,69,[[81,89],[74,101],[-176,101],[-196,95],[-201,73],[-192,44],[-86,43],[-76,49],[73,49],[83,58]],[],4),e(_e,5395275,0,65,[[38,43],[-174,44],[-181,15],[-176,-5],[-116,-10],[-92,1],[-78,22],[-47,23],[-29,11],[22,9],[38,22]],[],2.7),i(_t,pc,0,105,-171,39,10,506,2.2),c(_t,4672330,[[-425,61,60,70],[-408,71,75,67],[-392,74,81,65],[-231,75,80,65],[-205,73,82,65],[-191,65,71,68]],.37,20);for(let u of bi){let f=[[-191,72],[-181,92],[40,92],[68,83],[68,57],[-40,53],[-72,58],[-176,58]];if(e(_t,3553850,36*u,6,f,[],1.5),e(_t,5527122,34*u,6,[[-177,42],[-99,42],[-90,34],[-104,16],[-107,0],[-176,3]],[],1.1),!l)continue;i(_e,we,u*36.5,68,-310,3.5,41,193,1.25);let p=Pr(-308,68,204,43,7,2),x=[];for(let g=0;g<6;g++){let m=-387+g*31.2;x.push(Pr(m,76.5,22,9,4,3)),x.push(Pr(m+2,58,21,7,3,3))}e(_t,4540746,u*39,4,p,x,.9);for(let g of[-402,-353,-258,-211])a(41*u,67,g,2.6,Ve);for(let g=0;g<2;g++){let m=94-g*54;i(_t,Tn,u*31,m,-304,8,4,180,.75,0,0,.55*u*(g?-1:1))}e(_t,2698286,u*40,3,[[-34,59],[38,60],[52,69],[50,82],[-28,82],[-35,75]],[],1.1),i(_t,we,u*42,72,9,3,14,68,1.3),i(_t,wi,u*43.5,73,21,2,7,37,.88),i(_t,3948350,u*44.6,73,23,1.3,4,31);for(let g=0;g<3;g++)i(_t,Ve,u*42,72,2-g*8,2,14,2.4,0,-.25);i(_t,wi,u*35.7,89,-65,3,4,190,.82),i(_t,we,u*35.6,47,-63,3,2,207);for(let g of[-168,-39,60])a(u*39.1,69,g,g===60?4:3.1);for(let g of[-157,-110])a(u*36.5,35,g,3.3);for(let g of[-45,16])a(32.5*u,34,g,4);r(_t,we,u*34,34,-60,10,7,"x"),r(_t,Ve,u*38,34,-60,7.7,3,"x"),i(_t,Tn,u*40,31,-69,5,8,31,1.2,.22);for(let g=0;g<6;g++)i(_e,we,u*42.5,31.5-g*.7,-67-g*3,1.25,4,.8);i(_e,2764076,u*39.4,74,-102,1.8,24,98,.6),o(2,40.36*u,78,-106,66,9,u*_i,13026744),o(6,40.36*u,69,-105,57,4.5,u*_i,9934728);for(let g=0;g<3;g++)i(_t,g===0?Ir:gc,u*40.36,76,-63-g*3,1,8,1.4,0,.4);for(let g=0;g<7;g++)i(_e,pc,u*34.3,20,-35+g*8,1.8,8,2,0,.28)}if(l){let u=[[-23,4],[-18,7],[18,7],[23,4],[23,1],[17,-4],[-17,-4],[-23,1]];for(let f=0;f<40;f++){let p=74-f*12.5;p<-12&&p>-86||n(_t,f%5===0?5461589:4869453,110,p,7.7,u,[],.68)}for(let f of bi){i(_t,we,f*22,102,-38,7,4,229,.95),i(_t,Ve,f*25,65,80,11,23,12,1.6),i(_e,pc,f*32,94,71,10,16,31,2),a(33*f,90,86.6,3.2,gc,"z");for(let p=64;p<=80;p+=3)i(_t,Ve,36.9*f,95,p,1.5,8,.9)}n(_t,Ve,75,84,7,Pr(0,0,63,43,9),[],1.5),n(_t,4211520,102,81.5,8,[[-29,0],[-19,10],[19,10],[29,0],[24,-5],[-24,-5]],[],1.25),i(_t,4804174,0,104,85.5,23,6,1.9,.65);for(let f=-9;f<=9;f+=3)i(_e,we,f,104,86.5,1.2,4.4,.5);for(let f=0;f<4;f++)i(_e,we,0,88.3-f*.36,128+f*5,22,1.25,1.5,.46);i(_e,we,0,97,88,50,12,5,2),o(2,0,97,90.6,37,5,0,12039847)}D3(s),F3(s,t.sight/le)}function z3(s,t){let{disc:e,rivet:n,across:i,box:r,ink:o,high:a}=s,c=-492,l=56,h=[],d=[];for(let f=0;f<30;f++){let p=4*_i*f/30;h.push([21*mc(p),22*ko(p)]),d.push([18*mc(p),19*ko(p)])}i(_t,Tn,t,c,9,h,[d],.45),e(_t,Tn,0,t-50,c,21,26,"z",18),r(_t,Ve,0,t-32,c,21,24,17,1),i(_t,2961459,t,c,6,[[-6,-20],[-3,-2],[3,-2],[6,-20]],[],.58),e("lit",16362848,0,t,c+3,2.55,2,"z",10);let u=[[-28,-12],[-26,4],[-20,8],[-13,8],[-10,-4],[-6,-8],[6,-8],[10,-4],[13,8],[20,8],[26,4],[28,-12],[17,-18],[-17,-18]];if(i(_t,4408901,t,l-3,17,u,[],1.15),r(_t,Tn,0,t-19,l-15,43,12,47,1),!!a){i(_e,2698026,t,l+5,4,u.map(([f,p])=>[f*.95,p*.94]),[],.68);for(let f of bi)r("lit",12894101,16*f,t,l+7.2,3.5,5,1,.33),e(_t,Tn,f*27,t-10,l-3,8,7,"x"),n(30*f,t-10,l-3,5.4,Ve),r(_t,gc,f*21,t-13,l+6,3,1,2);for(let f=0;f<8;f++)r(_t,5461587,0,t-17,l-15-f*3,28,11,1.7);o(6,0,t-13,l+7.22,24,3.6,0,11511956)}}function B3(s,t){let{b:e,side:n,long:i,disc:r,ink:o,rivet:a,box:c,high:l,across:h}=s,d=7881515,u=6436384;n(_t,4408906,0,65,[[-213,65],[-177,80],[72,80],[85,68],[86,36],[59,31],[41,26],[27,15],[-46,12],[-55,18],[-85,18],[-99,5],[-170,3],[-184,22],[-202,31]],[],3),i(_t,3750974,[[-219,43,45,75],[-213,56,53,76],[-184,62,57,78],[-169,58,56,79],[41,58,55,79],[70,58,52,78],[85,48,45,76],[88,38,35,76]],.83,24),i(Rr,d,[[-421,38,31,41],[-413,51,42,43],[-398,62,46,40],[-360,70,49,38],[-325,75,50,36],[-283,74,53,35],[-240,73,54,36],[-213,76,57,39],[-197,74,56,41],[-188,60,49,44]],.61,24),i(Rr,u,[[-389,48,27,80],[-384,54,33,80],[-361,56,33,82],[-295,58,34,83],[-254,52,35,83],[-241,42,30,83]],.62,20),i(_t,Tn,[[-248,48,51,76],[-242,59,54,76],[-213,62,57,77],[-192,56,57,75]],.55,16),i(Rr,7552294,[[64,43,48,53],[80,55,53,54],[98,53,49,53],[115,51,46,52],[132,56,54,51],[147,62,76,46],[167,65,86,35],[185,66,92,28],[202,67,96,21],[213,67,98,19]],.72,26),i(_t,5985616,[[207,67,98,21],[210,69,100,20],[214,69,100,19]],.73,20),i(_e,Vf,[[213,68,98,19],[218,67,98,19],[223,61,93,19]],.72,24),i(_t,Ve,[[72,58,67,57],[82,61,66,56],[88,60,58,56],[92,56,56,56]],.69,18),r(_t,3750716,0,76,-409,14.1,313,"z",22),r(_t,Tn,0,55,-420,9.2,110,"z"),r(_t,3750716,0,73,-400,22,33,"z");for(let f of bi){if(n(_t,Tn,33*f,5,[[-185,70],[-173,75],[45,75],[78,59],[76,35],[42,33],[5,39],[-80,34],[-173,30]],[],1.62),n(_t,3882300,31*f,7,[[-170,4],[-102,7],[-87,17],[-92,30],[-176,30]],[],1.55),!l)continue;n(_t,2829099,f*36,2,[[-173,52],[-166,65],[-49,65],[-43,55],[-51,47],[-167,47]],[],.8),o(3,f*37.18,58,-109,78,10,_i*f,13746590),o(6,f*37.18,51,-110,49,4.7,_i*f,12036758),n(_t,we,36*f,3,[[-32,67],[13,67],[30,58],[25,49],[-34,49]],[],.8),n(_t,wi,37*f,3,[[-29,62],[13,62],[22,55],[-30,53]],[],.9);for(let x of[45,64,-177,-38,-79])a(35.3*f,x===-79?43:55,x,3.12,x>60?Ir:wi);for(let x of[-160,-102,-140])a(f*34.6,19,x,3.4);a(f*29.3,54,81,4.5,Ir),c(_t,we,f*27,62,-310,4,8,145,1.1),c(_t,R1,f*28,64,-310,4,1.4,144);for(let x=0;x<6;x++){let g=-372+x*21;c(_t,1447704,f*29,69,g,3,9,13,1.48),c(_t,2566439,f*29.6,71,g,2.9,3,13,1)}let p=[[-349,44],[-336,48],[-231,49],[-224,46],[-230,41],[-341,39]];n(Rr,5517090,f*36,3,p,[],1);for(let x=0;x<11;x++){let g=-319+x*7;c(Rr,7620659,f*36,29,g,2,12,1.55,0,.44)}r(_t,2172195,f*31,51,160,9,3.6,"x",20),r(_t,Ir,f*32.8,51,160,7,2,"x",20),r(_t,4797990,f*34.1,51,160,4,1,"x",5),a(30*f,47,190,3.3,Ir),e.tube(Rr,11891781,[[f*.029,.05,.145],[f*.025,.056,.116],[f*.027,.06,.092]],85e-5,6,4)}if(l){h(_e,2763820,20,223,3,Pr(0,0,53,83,21,6),[],1),a(0,53,224.55,3.6,Ve,"z");for(let f=0;f<14;f++){let p=45-f*3.7;c(_e,2039841,0,p,225,43+Math.min(6,4*ko(f*.25)),2.15,1.85,.78)}for(let f=-2;f<=2;f++){let p=f*8,x=106.8-f*f*1.43;r(_t,f===0?5855575:Ve,p,x,-65,2.25,175,"z",8)}for(let f=0;f<4;f++)i(_t,f===0?Ve:Tn,[[-185+f*8,58,57,78],[-182+f*8,61,60,78],[-178+f*8,61,60,78],[-177+f*8,56,55,78]],.85,18);for(let f of[-241,-391]){i(_t,3947320,[[f-6,63,82,57],[f-3,68,88,57],[f+6,68,88,57],[f+9,64,80,57]],.43,20);for(let p of bi)a(34*p,71,f,3.5)}for(let f=0;f<3;f++)r(_t,f===0?gc:Ve,0,76,-518-f*4,16,3,"z",24);r(_t,R1,35,63,29,8,31,"x",16),n(_t,Ve,50,12,[[20,64],[29,70],[57,43],[54,33],[43,33]],[],3),e.oval(_t,4604732,.055,.035,.052,.028,.025,.032,0,0,0,16),a(67,35,52,5,Ir),h(_t,4342597,78,84,15,Pr(0,0,51,42,13),[],2),h(_t,2369062,78,92,3,Pr(0,1,37,24,9),[],1);for(let f=0;f<5;f++)c(_t,Ve,0,74+f*3,94,26,1.5,2,.41);for(let f of bi)a(18*f,90,91,2.6,Ir,"z")}z3(s,t.sight/le)}var R1=5461078;function U3(s,t,e){let{box:n,disc:i,high:r}=s,o=e.core/le+(t===3?10:0),a=-e.long/le,c=t===2?20:17;if(i(_t,Tn,0,o,a+58,c*.79,116,"z",20),i(_t,3816250,0,o,a+34,c,65,"z",20),i(_t,pc,0,o,a+6,c+1.4,12,"z",20),!!r){for(let l=0;l<3;l++)i(_t,l===2?wi:we,0,o,a+12+l*5,c+1,2,"z",24);i(_t,we,0,o,a-.5,c*.83,1.5,"z",24),i(_t,6315606,0,o,a-1.5,c*.55,1,"z",16),i("coating",9808030,0,o,a-2.3,c*.41,1,"z",18);for(let l=0;l<12;l++){let h=l*_i/3;n(_t,we,c*ko(h),o+c*mc(h),a+40,5,1.4,24,.6,0,0,-h)}if(t===2){i(_t,2566956,0,o,a+93,21,21,"z",22);for(let l=0;l<4;l++)i(_t,Ve,0,o,a+74+l*5,22,3,"z",20)}}}function O3(s,t){let{b:e,side:n,box:i,high:r,rivet:o}=s,a=t===3?Rr:_e;if(e.loft(a,t===3?6963244:Vf,[[-.094,.049,.058,0,.034],[-.088,.054,.065,0,.033],[-.057,.05,.065,0,.025],[-.015,.045,.061,0,.012],[.003,.043,.058,0,.004],[.02,.05,.074,0,0],[.035,.052,.079,0,0]],.75),!!r){i(_e,1776669,0,-92,33,51,9,62,3);for(let c of bi){o(c*25,-63,25,3);for(let l=0;l<5;l++)i(a,t===3?4664098:3421750,23.3*c,-23-8*l,13+2*l,2,2,27,0,-.26)}}}function I1(s,t,e,n){let i=L3(s,n);t===2?N3(i,e):B3(i,e),U3(i,t,e),O3(i,t)}var Ce=1316633,Ye=2632750,ri=4343626,Fr=5593691,Dr=7369846,P1=10921116,k3=13880765,V3=6447950,Gf=2435110,ki=[-1,1],Is=.001;function Wn(s,t,e,n,i,r=!1,o=0){let a=[],c=[],l=[],h=[],d=n.length,u=(v,[_,w=1,E=1,y=0,b=1,M=0])=>{let[T,S]=n[v];return[T*w*Is,(S*E+y)*Is,(_+S*M)*Is,b]},f=(v,_,w)=>{a.push(v[0],v[1],v[2]),c.push(_,w),h.push(v[3])},p;for(let v of i){let _=0;if(p)for(let w=0;w<d;w++){let E=l.length/6*4,y=(w+1)%d,b=u(w,p),M=u(w,v),T=u(y,v),S=u(y,p),A=_+Math.hypot(S[0]-b[0],S[1]-b[1]);f(b,_,b[2]),f(S,A,S[2]),f(T,A,T[2]),f(M,_,M[2]),l.push(E,E+1,E+2,E,E+2,E+3),_=A}p=v}let x=n.map(([v,_])=>new yt(v,_)),g=$n.triangulateShape(x,[]);for(let v=0;v<2;v++){let _=i[v?i.length-1:0],w=a.length/3;for(let E=0;E<d;E++){let y=u(E,_);f(y,y[0],y[1])}for(let[E,y,b]of g)l.push(w+E,w+(v?y:b),w+(v?b:y))}let m=new Ee;m.setAttribute("position",new Zt(a,3)),m.setAttribute("uv",new Zt(c,2)),m.setIndex(l),m.computeVertexNormals(),m.userData={grey:h,scale:!0},s.push(m,t,e,0,0,o*Is,0,r?$t:0,0)}function xc(s,t,e,n,i,r,o){let a=o.reduce((u,[f,p])=>[u[0]+f/o.length,u[1]+p/o.length],[0,0]),c=o.map(([u,f])=>[-u,f]);$n.isClockWise(c.map(([u,f])=>new yt(u,f)))&&c.reverse();let l=s.simple?1:.965,h=[[-r*.5,1,1,0,.48],[r*.25,1,1,0,1.15],[r*.5,l,l,a[1]*(1-l),.91]].map(([u,...f])=>[t*(i+u),...f]),d=c.map(([u,f])=>[u+a[0],f]);Wn(s,e,n,d,t<0?h.reverse():h,!0,a[0])}function un(s,t,e,n,i,r=.0034){if(s.simple)return;let o=t===0,a=(c,l,h,d,u,f)=>s.cyl(c,l,o?e:e+t*u,n,o?i+u:i,h,d,o?$t:0,0,o?0:$t,f);a("poly",Ce,r*1.21,.0012,0,16),a("metal",Dr,r,.0012,53e-5,16),a("metal",Ye,r*.73,5e-4,.001,14),a("poly",Ce,r*.42,5e-4,.00128,6)}function G3(s,t){let e=t?3685695:3159095;if(s.loft("poly",e,[[-.09,.046,.063,0,.028],[-.086,.051,.068,0,.027],[-.078,.049,.061,0,.026],[-.056,.045,.058,0,.017],[-.012,.046,.055,0,.006],[.017,.052,.061,0,.002],[.029,.057,.081,0,.007],[.045,.051,.093,0,.01]],.65,20),s.loft("poly",Ce,[[-.094,.051,.059,0,.026],[-.09,.054,.07,0,.027],[-.086,.053,.068,0,.027]],.44,16),!s.simple)for(let n of ki){xc(s,n,"poly",Ye,21.9,4.6,[[-18,10],[-9,-34],[6,-76],[41,-79],[52,-69],[31,-8],[22,5]]);for(let i=0;i<7;i++)s.box("poly",Gf,n*.0242,-.012-i*.009,.006+i*.0027,.0019,.0021,.033,6e-4,.14);un(s,n,n*.024,-.066,.019,.003)}}function H3(s,t,e){let n=t.core,i=t.sight,r=[[-20,-19],[20,-19],[24,-15],[24,9],[21,15],[16,20],[12,21],[-12,21],[-16,20],[-21,15],[-24,9],[-24,-15]],o=[[-176,.8,.76,79,.72],[-170,.95,.96,79,1.22],[-161,1,1,79]];if(!s.simple){for(let h=0;h<5;h++){let d=-154+h*6.5;o.push([d,1,1,79,1,.27],[d+1,.935,.969,79,.43,.27],[d+3.2,.935,.969,79,.69,.27],[d+4.5,1,1,79,1.22,.27])}o.push([-103,1,1,79],[-61,1,1,79],[-26,1,1,79]);for(let h=0;h<9;h++){let d=-13+h*5.8;o.push([d,1,1,79,.98,.155],[d+.86,.925,.983,79,.47,.155],[d+2.85,.925,.983,79,.62,.155],[d+4.05,1,1,79,1.23,.155])}}o.push([44,1,1,79],[49,.91,.97,79,1.2],[51,.805,.895,79,.92]),Wn(s,"metal",4475472,r,o),Wn(s,"poly",2501421,[[-19,-10],[19,-10],[24,-4],[25,5],[24,11],[-24,11],[-25,5],[-24,-4]],[[-159,.7,.53,51,.72],[-154,.93,.93,47,1.05],[-86,1,1,46],[-77,1.02,1.18,44],[-32,1.07,1.84,36],[23,1.08,1.85,36],[45,.99,1,46],[58,.68,.37,50]]),s.box("metal",Ce,0,.057,-.054,.046,.003,.199,.0012),s.cyl("metal",Ye,0,n,-t.long+.007,.016,.016,$t,0,0,24),s.cyl("metal",Dr,0,n,-t.long,.0128,.003,$t,0,0,20),s.cyl("glass",1516337,0,n,-t.long-.0018,.0101,.0011,$t),s.cyl("metal",Ce,0,.046,-.155,.008,.016,$t);let a=[[-12,-15],[12,-15],[15,-12],[15,9],[11,14],[-11,14],[-15,9],[-15,-12]];if(Wn(s,"metal",Ce,a,[[50,1.11,1.11,78],[51.8,1.11,1.11,78]]),Wn(s,"metal",3751492,a,[[51.2,1,1,78],[52.4,1,1,78,1.3],[53.3,.92,.96,78,.83]]),!s.simple){s.box("metal",2237994,0,.0998,-.076,.024,.0019,.061,65e-5),s.box("metal",Dr,0,.1008,-.075,.021,.0015,.054,72e-5),s.box("metal",3817799,0,.1017,-.074,.019,.001,.051,4e-4);for(let h=0;h<18;h++)s.box("metal",ri,0,.1003,-.035+h*.002,.021,86e-5,.0012);for(let h of ki){s.box("poly",1316892,h*.0256,.05,-.008,.007,.008,.038,.0011),s.box("metal",Fr,h*.029,.051,-.012,.003,.009,.024,.0016);for(let d=0;d<5;d++)s.box("poly",Ce,h*.0305,.051,-.018+d*.0036,.001,.006,.001,2e-4);s.box("metal",P1,h*.0237,.086,-.075,99e-5,58e-5,.072),s.box("metal",Ye,h*.0244,.069,-.065,.001,.002,.08),un(s,h,h*.025,.047,-.051,.0032),un(s,h,h*.0247,.047,-.114,.0026)}e(s,0,-.02416,.078,-.082,.047,.0078,-$t,11645351),e(s,6,-.02416,.078,-.035,.034,.0045,-$t,8750978),e(s,4,.02418,.078,-.069,.051,.0065,$t,P1);for(let h=0;h<6;h++)s.box("poly",Ce,0,.081-h*.0024,.05348,.023,87e-5,67e-5);un(s,0,0,.086,.0533,.0045);for(let h of ki)un(s,0,h*.008,.066,.0533,.002);s.box("poly",Ye,0,.0938,.051,.018,.005,.002),s.box("metal",Dr,0,.094,.0522,.009,.0013,55e-5)}Wn(s,"metal",Ye,[[-20,0],[20,0],[20,4],[16,6],[-16,6],[-20,4]],[[13,.77,.55,99],[21,.97,1,99,1.14],[38,1,1,99],[40,.96,1,99,.83]]);let l=i*1e3-104;for(let h of ki){let d=[[6.5,0],[19,0],[19,l-2],[16.8,l+3.1],[15.3,l+4.1],[7,l+4.1]].map(([u,f])=>[h*u,f]);if(Wn(s,"metal",2369580,h>0?d:d.reverse(),[[20,.95,.24,104],[33,1,1,104,1.12],[42,1,1,104],[43,.966,.95,104,.82]]),!s.simple){s.cyl("poly",Ce,h*.0119,i,.0432,.0032,.001,$t,0,0,18),s.cyl("lit",15394509,h*.0119,i,.0438,.00214,8e-4,$t,0,0,16);for(let u=5;u<l;u+=2)s.box("metal",ri,h*.012,i-u*Is,.0433,.009,65e-5,6e-4)}}s.box("metal",Ye,0,.099,-.152,.019,.007,.021,.002),s.box("metal",Ce,0,(i+.104)/2,-.151,.0076,i-.098,.013,.0013),s.simple||s.cyl("lit",16760928,0,i,-.144,.00245,.0012,$t)}function Lr(s,t,e,n,i){let r=i.concat([i[0]]).map(([c,l])=>new yt(c*Is,l*Is)),o=new Pa(r,s.simple?14:44),a=o.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*ii*i[0][0]*Is,a.getY(c)*.074);o.userData.scale=!0,s.push(o,"metal",t,0,e,n,$t)}function W3(s,t,e){if(s.box("poly",Ye,0,.108,-.019,.059,.013,.074,.0028),s.box("metal",3685180,0,.117,-.019,.045,.017,.051,.0026),Lr(s,3422525,t,-.019,[[31,-46],[33,-43],[33,-35],[31,-33],[31,21],[33,23],[33,28],[31.5,30],[26,30],[26,-46]]),Lr(s,Gf,t,-.019,[[33,-6],[33,13],[31.1,15],[30.5,15],[30.5,-8],[32,-8]]),Lr(s,2369065,t,-.019,[[32,28],[34,30],[34,35],[32,37],[26.5,37],[25,35],[25,31],[26,28]]),s.cyl("metal",Ye,-.033,t,-.019,.0148,.014,0,0,$t,20),s.cyl("metal",ri,-.041,t,-.019,.0155,.011,0,0,$t,28),s.cyl("poly",Ye,0,t+.031,-.019,.011,.009,0,0,0,18),!s.simple){Lr(s,Dr,t,-.019,[[31.2,36.8],[31.3,37.2],[31,37.8],[30.3,37.8],[30,36.6]]),Lr(s,Ce,t,-.019,[[26,34],[26,36],[25.8,36],[24.5,33],[24.5,-33],[26,-37]]),Lr(s,5264725,t,-.019,[[32.4,-33],[32.5,-31.5],[30.5,-31.5],[30.5,-33]]);for(let i=0;i<44;i++){let r=ii*i/44;s.box("metal",2632750,.0338*jt(r),t+.0338*fe(r),-.019+.0325,.00195,.00175,.005,0,0,0,-r),i%4||s.box("metal",i===0?k3:Fr,.0289*jt(r),t+.0289*fe(r),-.019+.0371,93e-5,.00226,28e-5,0,0,0,-r)}s.cyl("metal",ri,-.0471,t,-.019,.012,.002,0,0,$t,24),s.cyl("metal",Ce,-.0485,t,-.019,.0103,.001,0,0,$t,24),s.box("metal",Dr,-.0492,t,-.019,.001,.0021,.012,4e-4,.49);for(let i=0;i<21;i++){let r=ii*i/21;s.box("poly",Ce,-.042,t+.0155*fe(r),-.019+.0155*jt(r),.0082,.002,.00165,0,r)}s.cyl("metal",Fr,0,t+.037,-.019,.0116,.005,0,0,0,24),s.cyl("poly",Ye,0,t+.0398,-.019,.009,.0014,0,0,0,24),s.box("poly",Ce,0,t+.0408,-.019,.011,7e-4,.002,2e-4,0,-.56);for(let i of ki){s.box("metal",ri,i*.021,.118,-.019,.008,.018,.04,.002,0,0,i*.22),s.box("metal",Ye,i*.029,.109,-.019,.009,.015,.062,.002);for(let r of[-.04,.002])un(s,i,i*.033,.109,r,.003);un(s,0,i*.021,.108,-.019+.037,.0026)}s.oval("coating",5147282,0,t,-.019-.032,.051,.051,.005,0,0,0,28),s.oval("coating",4545132,0,t,-.019+.027,.05,.05,.0025,0,0,0,28),s.cyl("lit",16729380,0,t,-.019-.027,.00154,68e-5,$t,0,0,16);for(let i of ki)s.box("lit",13525288,i*.008,t,-.019-.027,.0054,44e-5,4e-4);s.box("lit",13525288,0,t-.008,-.019-.027,44e-5,.0054,4e-4),e(s,4,0,.113,-.019+.0375,.033,.0045,0,10066057)}}function q3(s){let t=[[-27,-22],[27,-22],[34,-14],[34,10],[29,21],[21,26],[-21,26],[-29,21],[-34,10],[-34,-14]];Wn(s,"metal",3290680,t,[[43,.85,.95,60],[48,1.02,1,60],[65,.99,1,60],[68,.85,.93,60,1.21]]),Wn(s,"poly",Ce,t,[[68,.86,.91,60],[69,.8,.88,60]]),s.loft("poly",2435884,[[-.04,.055,.025,0,.178],[-.034,.062,.032,0,.175],[.018,.064,.035,0,.17],[.065,.069,.046,0,.165],[.081,.066,.041,0,.161],[.085,.059,.032,0,.159]],.49,16),s.loft("poly",Gf,[[.021,.059,.052,0,.059],[.037,.06,.051,0,.071],[.052,.061,.043,0,.088],[.068,.062,.042,0,.084],[.075,.057,.035,0,.076]],.54);for(let e of ki)if(s.cyl("metal",5264212,e*.023,.054,.116,.009,.114,$t,0,0,14),s.cyl("poly",Ye,e*.023,.054,.089,.012,.046,$t),s.cyl("metal",ri,e*.023,.054,.144,.011,.028,$t),!s.simple){s.cyl("metal",Fr,e*.023,.054,.112,.0121,.003,$t),s.box("metal",2369321,e*.029,.068,.119,.006,.006,.08,.001),un(s,e,.033*e,.061,.16);for(let n=0;n<4;n++)s.box("poly",Ce,e*.032,.039-n*.009,.169,.001,.003,.024,4e-4,.28)}if(!s.simple){s.box("poly",3685436,0,.073,.065,.04,.021,.016,.003),s.box("metal",ri,0,.073,.074,.033,.017,.002,.001),s.box("poly",Ce,0,.073,.0752,.031,.014,.0013,52e-5);for(let e of ki)un(s,0,e*.011,.076,.0755,.002);s.box("metal",ri,0,.077,.0758,.012,.002,8e-4,36e-5);for(let e of ki)un(s,0,e*.022,.075,.0689,.003),s.box("metal",1382683,e*.031,.075,.056,.007,.01,.036,.0019);for(let e=0;e<5;e++)s.box("poly",1514010,0,.0848,.148+e*.005,.041,.0019,.0021,46e-5);s.loft("poly",1514268,[[.001,.059,.015,0,.187],[.047,.063,.017,0,.182],[.064,.065,.016,0,.182],[.074,.064,.014,0,.181],[.081,.055,.013,0,.175],[.083,.04,.009,0,.172]],.61);for(let e=0;e<7;e++)s.box("poly",2698027,0,.036+.005*e,.1909,.041,.002,.002,9e-4);un(s,0,0,.075,.187,.0035)}}function X3(s,t,e){let n=t.sight,i=t.core,r=-t.long;Wn(s,"metal",3554367,[[-27,-30],[27,-30],[33,-24],[33,7],[28,13],[27,24],[20,31],[-20,31],[-27,24],[-28,13],[-33,7],[-33,-24]],[[-263,.72,.75,68,.7],[-252,.88,.86,68,1.28],[-228,.99,.98,68],[-154,1,1,68],[-147,1.037,1.01,68],[-137,1,1,68],[42,1,1,68],[52,.91,.91,68,.95]]),Wn(s,"poly",3751225,[[-22,-16],[22,-16],[31,-10],[31,8],[29,16],[-29,16],[-31,8],[-31,-10]],[[-196,.91,.48,28],[-173,1,1,27],[-164,1.06,1.32,24],[-106,1.09,1.35,24],[-96,1,.82,32],[-67,1,.65,32],[-37,1,1,32],[32,.95,.9,36],[54,.73,.64,42]]),Wn(s,"poly",Ye,[[108,22],[99,-9],[91,-15],[67,-16],[46,-13],[17,-11],[14,-3],[47,-6],[69,-9],[88,-8],[92,-4],[95,26]].reverse(),[[-12,.99,.9,0,.86],[-9,1,1,0,1.22],[9,1,1],[12,.99,.9,0,.86]],!0),Wn(s,"poly",V3,[[-25,-33],[25,-33],[34,-25],[36,-18],[36,10],[33,16],[31,23],[22,30],[-22,30],[-31,23],[-33,16],[-36,10],[-36,-18],[-34,-25]],[[-264,.75,.94,67,.48],[-257,.96,.99,67,1.15],[-248,1,1,67],[-179,1,1,67],[-170,.9,.95,67,.85]]),s.cyl("metal",2238250,0,i,r+.049,.016,.106,$t,0,0,24),s.cyl("metal",Fr,0,i,-.267,.024,.017,$t,0,0,28),s.cyl("metal",Ce,0,i,-.278,.021,.012,$t),s.cyl("metal",3423037,0,i,r+.024,.021,.043,$t,0,0,24),Lr(s,Ye,i,r+.012,[[20,-14],[21,-12],[21,12],[20,14],[18,13],[18,-14]]),s.cyl("metal",Ce,0,i,r,.016,.001,$t),s.cyl("glass",2042932,0,i,r-.001,.011,.0012,$t),s.box("metal",Ye,0,.099,-.092,.042,.008,.264,.0012);for(let l of ki)if(xc(s,l,"metal",Ce,33.8,3.4,[[-164,70],[-154,80],[-65,80],[-53,73],[-54,48],[-64,42],[-158,42],[-164,49]]),xc(s,l,"metal",4409675,35,3.3,[[-160,70],[-153,77],[-67,77],[-57,69],[-57,48],[-63,45],[-155,45],[-160,50]]),xc(s,l,"poly",5199179,32.5,4.5,[[-47,68],[-39,78],[34,78],[42,73],[42,43],[25,30],[-39,34],[-47,39]]),s.box("poly",Ce,l*.036,.062,-.215,.0014,.026,.072,4e-4),!s.simple){for(let h=0;h<5;h++){let d=-246+h*13.8;xc(s,l,"poly",5001541,36.65,1.56,[[d,47],[d+5,78],[d+10,78],[d+5,47]]),s.box("metal",3685952,l*.031,.084,d*.001,.003,.005,.009,65e-5,.29)}for(let h=0;h<3;h++)s.box("metal",Dr,l*.0367,.056,-.148+h*.006,6e-4,.011,.002,26e-5,.29);s.box("poly",1646110,l*.0346,.066,.002,.0018,.013,.056,78e-5),s.box("metal",Fr,l*.036,.066,.001,.002,.009,.053,94e-5),s.box("poly",Ye,l*.0371,.066,-.004,.001,.005,.037,48e-5),s.cyl("metal",ri,l*.037,.044,-.026,.011,.008,0,0,$t,22),s.box("metal",Ye,l*.042,.044,-.014,.005,.009,.03,.002,-.19),un(s,l,l*.0445,.044,-.026,.0032),un(s,l,l*.0348,.048,.026,.0041),un(s,l,l*.0364,.066,-.067,.0029),un(s,l,l*.0364,.068,-.148,.0029),un(s,l,l*.0351,.066,-.175,.0024),s.cyl("poly",Ce,l*.034,.025,-.12,.008,.004,0,0,$t),s.cyl("metal",ri,l*.036,.025,-.12,.006,.001,0,0,$t),s.box("metal",ri,l*.031,.054,.043,.008,.016,.024,.003),s.box("metal",Ce,l*.03,.081,.002,.006,.005,.071,7e-4);for(let h=0;h<7;h++)s.box("metal",Fr,l*.031,.081,.001+h*.004,.006,.006,.0015)}if(!s.simple){for(let l=0;l<24;l++){let h=.033-l*.0108;h<.018&&h>-.061||s.box("metal",4474954,0,.104,h,.042,.005,.006,9e-4)}for(let l=0;l<14;l++){let h=l*ii/14;s.box("poly",Ce,.02095*jt(h),i+.02095*fe(h),r+.019,.004,89e-5,.016,42e-5,0,0,-h)}s.cyl("metal",ri,0,i,r+.043,.022,.004,$t,0,0,28),s.cyl("metal",Ye,0,i,r+.035,.0217,.003,$t,0,0,28),e(s,1,-.03675,.066,-.105,.054,.009,-$t,12171180),e(s,6,-.03675,.055,-.106,.055,.0055,-$t,9934219),e(s,4,.03675,.059,-.111,.053,.008,$t,10000007)}q3(s),W3(s,n,e)}function L1(s,t,e,n){G3(s,t===1),t===0?H3(s,e,n):X3(s,e,n)}var Ps=[{name:"VELA / 09",body:6646379,trim:10132888,long:.184,sight:.113,core:.078,hand:-.049,tag:16232756,cap:3157545},{name:"KESTREL",body:5396808,trim:7041634,long:.344,sight:.152,core:.068,hand:-.177,tag:9026236,cap:3422774},{name:"AXIS // C",body:5330522,trim:6776415,long:.522,sight:.163,core:.072,hand:-.259,tag:14594416,cap:3881525},{name:"MERIDIAN",body:6709077,trim:8476220,long:.611,sight:.126,core:.066,hand:-.302,tag:14452806,cap:4407611}],F1=2632493,yc=1316890,D1=5198933,Y3=3487544,j3=[-1,1];function B1(){if(typeof document>"u")return null;let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d"),e=[...Ps.map(o=>o.name),"RF / SERIES 07","R  A  W  F  R  A  M  E","INDEX  05      \u25C7      REV. 2","ION // 33"];for(let o=0;o<8;o++)t.save(),t.translate(0,o*128),t.fillStyle="#f3f1d9",t.font="900 italic 86px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e[o],512,66,924),t.fillRect(14,20,9,88),t.fillRect(25,20,12,88),t.fillRect(987,20,16,88),t.restore();let n=t.getImageData(0,0,1024,1024),i=91;for(let o=3;o<n.data.length;o+=4){i=i*1664525+1013904223>>>0;let a=i>>10&255;n.data[o]&&a<90&&(n.data[o]=a*2)}t.putImageData(n,0,0);let r=new di(s);return r.anisotropy=4,r.colorSpace=xe,new xn({map:r,roughness:.61,metalness:.16,vertexColors:!0,alphaTest:.25})}function Z3(s,t,e,n,i,r,o,a=0,c=10986903){if(s.simple||typeof document>"u")return;let l=new On(r,o),h=l.attributes.uv;for(let d=0;d<4;d++)h.setXY(d,(h.getX(d)-e*.7)*.22,((7-t+h.getY(d))/8-i*.5)*.22);l.userData.scale=!0,s.push(l,"print",c,e,n,i,0,a,0)}function N1(s,t){return(t<2?L1:I1)(s,t,Ps[t],Z3)}function z1(s,t){let e=Ps[t];if(!t){if(s.loft("metal",4277834,[[-.147,.027,.023,0,.029],[-.142,.04,.031,0,.029],[-.101,.04,.031,0,.029],[-.095,.031,.022,0,.029]],.6,14,!0),s.cyl("poly",yc,0,.027,-.144,.014,.009,$t,0,0,16),s.cyl("metal",D1,0,.027,-.149,.011,.003,$t),s.simple)return;for(let f=0;f<4;f++){let p=-.134+.0095*f;s.cyl("metal",F1,0,.027,p,.0182,.006,$t),s.box("poly",yc,-.02,.027,p,.002,.01,.008,6e-4),s.box("lit",e.tag,-.021,.027,p,.0015,.0024,.004)}return}let n=t===3,i=t===1,r=n?"metal":"poly",o=i?.094:n?.151:.131,a=i?.008:n?.055:.026,c=f=>-.129-a*f*(.32+.68*f),l=i?.048:n?.051:.058,h=i?.057:n?.081:.079,d=(f,p=1,x=1,g=1)=>[-o*f,l*p,h*x,0,c(f),g];s.loft(r,e.cap,[d(1,.91,.93,.61),d(.96),d(.72),d(.48),d(.27),d(.1),d(-.08,.985,.98,.72),[.038,l,h,0,-.127,.63]],.31,16);let u=Math.atan(a*1.65/o);if(s.box("poly",F1,0,-o,c(1),l+.005,.016,h+.007,.003,u),s.box("metal",D1,0,.012,-.128,l+.008,.016,h+.011,.003,.01),!s.simple){s.box("poly",yc,0,-o-.008,c(1),l-.002,.006,h+.002,.002,u);for(let f of j3){let p=f*(l*.5);for(let x=-1;x<=1;x++){let g=[];for(let m of[.095,.25,.5,.75,.965])g.push([p,-o*m,c(m)+h*x*.32]);s.tube(r,x===0?yc:4868936,g,x===0?.0018:.00235,7,2)}for(let x=0;x<6;x++){let g=.29+x*.076,m=c(g),v=-o*g,_=Math.atan((.32+1.36*g)*a/o);s.box("poly",yc,p+f*.0015,v,m,.002,.07*o,.012,8e-4,_),s.box("lit",e.tag,p+f*.0026,v,m,6e-4,.022*o,.0045,0,_)}if(!n)for(let x of[.203,.76,.82,.88])s.box("poly",x===.203?Y3:3158578,p,-o*x,c(x),.0045,.004,h*.78,.001,Math.atan((.32+1.36*x)*a/o))}}}var Hf=(s,t)=>{let e=new vi(s);return t(e),e.geo()};function U1(){return Ps.map((s,t)=>({high:Hf(!1,e=>N1(e,t)),cell:Hf(!1,e=>z1(e,t)),low:Hf(!0,e=>{N1(e,t),z1(e,t)}),tip:he(0,s.core+(t===3?.01:0),-s.long-.008)}))}function O1(s,t,e){let n=Oi(t[s].high,e,!0),i=Oi(t[s].cell,e,!0);n.add(i);let r=t[s].cell.lit.attributes.color,o=r.array.slice(),a=s===0?4:6,c=r.count/(s===0?4:12),l=-1;return{group:n,cell:i,indicator:d=>{let u=Math.ceil(d*a);if(l!==u){l=u;for(let f=0;f<r.count;f++){let x=Math.floor(f/c)%a<u?1:.075;for(let g=0;g<3;g++)r.array[3*f+g]=o[3*f+g]*x}r.needsUpdate=!0}}}}var qn=2304042,k1=1514012,Nr=3422265,su=6382174,W1=5132881,ru=4671561,$3=10130306,ou=5921105;function au(s,t,e){s.tube("leather",Nr,t,e,12,4);for(let n=0;n<t.length;n++){let i=he(...t[n]);if(s.oval("leather",n===t.length-1?qn:Nr,i.x,i.y,i.z,2*e,2.14*e,2.04*e),n===t.length-1)continue;let r=he(...t[n+1]),o=r.clone().sub(i),a=o.length(),c=new an().setFromUnitVectors(kf,o.normalize()),l=new $e().setFromQuaternion(c);i.lerp(r,.5),s.cyl("poly",qn,...i.toArray(),e*1.02,a*.37,l.x,l.y,l.z,12)}}function K3(){let s=new vi;s.loft("leather",ru,[[-.075,.032,.047,.019,.039],[-.064,.063,.071,.026,.03],[-.049,.066,.091,.028,.023],[-.012,.07,.109,.027,.016],[.012,.059,.116,.024,.012],[.025,.039,.082,.021,.022]],.79,16,!1,.02);for(let t=0;t<4;t++){let e=.014-t*.023,n=.006*t;au(s,[[.049,e,.002+n],[.037,e+.001,-.029+n],[.008,e-.001,-.043+n],[-.017,e-.003,-.031+n],[-.028,e-.005,-.01+n]],t===3?.0112:.0126),s.oval("poly",qn,.057,e-.003,.001+n,.027,.022,.031,0,.2),s.oval("poly",su,.064,e,.003+n,.014,.014,.024,0,.15),s.tube("leather",6907999,[[-.024,e+.003,-.039+n],[-.034,e+.002,-.027+n],[-.039,e+.002,-.011+n]],67e-5,5,2),s.oval("leather",qn,-.037,e-.005,-.016+n,.006,.012,.019,0,-.32);for(let i of[-.004,0,.004])s.box("leather",ru,-.04-i*.28,e-.005,-.016+n+i,.002,.008,.0017,5e-4,0,-.32)}au(s,[[.012,.002,.05],[-.011,.005,.043],[-.031,.011,.027],[-.042,.017,.005],[-.04,.016,-.018]],.015),s.tube("leather",ou,[[-.021,.02,.043],[-.041,.02,.028],[-.054,.022,.005],[-.053,.022,-.017]],69e-5,5,3);for(let t=0;t<4;t++)s.oval("leather",2697771,-.051,.014,.009-.004*t,.009,.016,.003,0,.1,-.18);s.oval("leather",qn,-.024,.007,.024,.043,.051,.062,.18,.21),s.oval("leather",Nr,-.019,-.02,.008,.045,.092,.054,.17,.12),s.oval("leather",qn,.042,-.016,.046,.067,.089,.08,.26,.17),s.box("cloth",su,.068,-.017,.035,.018,.067,.055,.008,.2,.25,-.09),s.box("leather",Nr,.071,-.018,.037,.018,.055,.047,.007,.2,.25,-.09);for(let t=0;t<4;t++)s.box("poly",qn,.08,-.001-t*.01,.039,.003,.004,.037,.001,.2,.25,-.09);return s.tube("cloth",ou,[[.066,.007,.009],[.071,.012,.041],[.062,.009,.062],[.048,.003,.076]],.0013,5,3),s.geo()}function J3(){let s=new vi;s.oval("leather",Nr,-.01,-.006,-.004,.119,.058,.106),s.loft("cloth",ru,[[-.061,.044,.029,-.02,-.012],[-.048,.081,.045,-.014,-.012],[-.015,.11,.056,-.017,-.01],[.015,.119,.061,-.012,-.01],[.038,.111,.056,-.014,-.009],[.061,.074,.051,-.033,-.021]],.73,16,!0,.03);for(let t=0;t<4;t++){let e=-.046+t*.025;au(s,[[.003-t*.005,-.027,e],[.036-t*.003,-.014,e],[.049-t*.001,.011,e],[.047,.038-t*.004,e],[.032,.056-t*.004,e+.005]],.012),s.oval("poly",qn,.022,-.018,e,.034,.031,.023,0,0,.21)}au(s,[[-.053,.002,.024],[-.057,.026,.016],[-.056,.045,-.004],[-.051,.062,-.028],[-.047,.069,-.053]],.014),s.oval("leather",ru,-.057,.002,.013,.066,.081,.098,.16,0,-.25),s.oval("leather",Nr,-.054,.028,.001,.042,.042,.065,.67,.12,-.19),s.oval("cloth",qn,-.062,.022,.012,.033,.065,.04,.48),s.tube("leather",$3,[[-.074,.02,.018],[-.074,.033,.011],[-.071,.044,-.004],[-.065,.057,-.027],[-.058,.066,-.053]],66e-5,5,4),s.box("poly",qn,-.079,.006,.003,.019,.058,.067,.009,.25,-.13,-.23);for(let t=0;t<4;t++)s.box("leather",W1,-.087,.007-t*.002,.022-t*.014,.011,.041,.009,.003,.19,-.13,-.23);return s.tube("cloth",ou,[[-.073,.028,.036],[-.076,.035,.018],[-.067,.042,-.012],[-.065,.055,-.045]],.00125,6,3),s.geo()}function Q3(){let s=new vi;s.loft("leather",Nr,[[-.039,.068,.067],[-.017,.09,.089],[.008,.094,.089],[.05,.112,.109],[.067,.104,.107]],.89),s.cyl("poly",k1,0,.023,0,.056,.046),s.cyl("cloth",W1,0,.023,0,.0569,.038);for(let t of[0,.58,1.74,2.32,3.48,4.06,5.22,5.8])s.box("poly",qn,.0555*jt(t),.022,.0555*fe(t),.025,.029,.005,.002,0,t),s.box("leather",su,.0585*jt(t),.022,.0585*fe(t),.01,.019,.002,.001,0,t);for(let t=0;t<20;t++)for(let e of[.005,.04]){let n=t*Hn/10;s.box("cloth",ou,.0567*jt(n),e,.0567*fe(n),.009,.0013,.001,0,0,n)}return s.box("poly",k1,.05,.024,.029,.034,.036,.01,.003,0,1.04),s.box("metal",su,.054,.024,.031,.03,.029,.006,.002,0,1.04),s.box("poly",qn,.058,.024,.033,.023,.022,.003,.001,0,1.04),s.geo()}function tS(){let s=new vi,t=[],e=[],n=[],i=[],r=34,o=48,a=(l,h,d=0)=>{let u=fe(h),f=jt(h),p=Math.min(1,l*4.1),x=17.7*l+2.2*fe(2*h+l*7)+.86*fe(5*h+2*l)+1.06*Math.sin(7*l),g=.55*jt(x)+.31*fe(2*x+.55)+.18*jt(46*l-1.24*jt(h*3+l*5)),m=.049+.014*p+.013*l+.003*jt(h+l*6)+.009*g*p+d;return[m*u+.004*jt(l*9),.363*l,m*f+.004*jt(l*7),.83+.24*g]};for(let l=0;l<=o;l++)for(let h=0;h<=r;h++){let d=2*Hn*h/r,u=l/o,f=a(u,d);if(t.push(f[0],f[1],f[2]),i.push(f[3]),e.push(d*.069,u*.363),l&&h){let p=l*(r+1)+h;n.push(p-r-2,p-1,p,p-r-2,p,p-r-1)}}let c=new Ee;c.setAttribute("position",new Zt(t,3)),c.setAttribute("uv",new Zt(e,2)),c.setIndex(n),c.computeVertexNormals(),c.userData={scale:!0,grey:i},s.push(c,"cloth",4803397,0,0,0);for(let l of[.85,3.36]){let h=Array.from({length:39},(d,u)=>a(.188+u*.02,l,6e-4).slice(0,3));s.tube("cloth",2698279,h,.0025,6);for(let d=0;d<29;d++){let u=.198+.016*d,f=l+.012;s.tube("cloth",6842719,[a(u,f,.003).slice(0,3),a(u+.009,f,.003).slice(0,3)],42e-5,4)}}return s.cyl("cloth",qn,0,.048,0,.063,.024,0,0,0,30,.058),s.cyl("cloth",4277307,0,.049,0,.0635,.017,0,0,0,30,.058),s.geo()}function q1(){return{left:J3(),right:K3(),cuff:Q3(),sleeve:tS()}}var eS=he(),V1=he();function G1(s,t){let e=new Ue,n=Oi(s.sleeve,t,!0),i=Oi(s.cuff,t,!0);return e.add(i,n),{base:e,sleeve:n}}function H1(s,t,e,n,i,r){V1.copy(e).applyQuaternion(t.quaternion).add(t.position),s.base.position.copy(V1).applyQuaternion(n.quaternion).add(n.position);let o=eS.copy(i).sub(s.base.position),a=o.length();s.base.quaternion.setFromUnitVectors(kf,o.normalize()),s.base.rotateY(r),s.sleeve.scale.y=a/.333}var cu=class{constructor(t,e,n,i){this.camera=t;let r=this.group=new Ue,o=this.holder=new Ue,a=this.left=Oi(i.left,n,!0),c=this.right=Oi(i.right,n,!0),l=this.foreL=G1(i,n),h=this.foreR=G1(i,n);this.wristL=he(-.065,-.028,.04),this.wristR=he(.042,-.022,.06),this.elbowL=he(),this.elbowR=he(),this.models=e.map((d,u)=>O1(u,e,n));for(let d of this.models)o.add(d.group);o.add(a,c),r.add(o,l.base,h.base),t.add(r),this.sprint=0,this.move=0,this.aim=0,this.reload=0,this.inspect=0,this.swap=0,this.kick=0,this.hurt=0,this.last=-1,this.lastTime=0,this.leftTarget=he(),this.rightTarget=he(),this.glint=new Fe(new er(.017),new Bn({color:16765587,toneMapped:!1})),this.glint.layers.set(1),o.add(this.glint)}update(t,e,n,i,r,o,a){let{holder:c,foreL:l,foreR:h,left:d,right:u}=this;if(this.group.visible=!t.dead,t.dead){this.last=-1;return}let f=t.weapon,p=Ps[f],x=this.models[f],g=t.reload||0,m=a?Cr(t.ammo/a):1;x.indicator(Sn(m,1,as(g,.22,.78,1,1.05)));let v=i.intensity??1,_=o.reduced?.53:1;this.move=si(this.move,i.pace||0,12,e),this.sprint=si(this.sprint,t.sprint||0,14,e),this.aim=si(this.aim,t.aim||0,53,e),this.reload=si(this.reload,as(g,0,.21,.76,1),34,e),this.inspect=si(this.inspect,as(t.inspect||0,0,.23,.73,1),28,e),this.swap=jt(Hn*(t.swap||0))**2,this.kick=si(this.kick,t.kick||0,49,e),this.hurt=si(this.hurt,t.hurt||0,28,e);let w=this.last<0||this.lastTime>n;w&&(this.kick=this.hurt=this.move=this.reload=this.inspect=0,this.aim=t.aim||0,this.sprint=t.sprint||0),this.lastTime=n;for(let R=0;R<4;R++)this.models[R].group.visible=f===R;this.last=f;let E=this.reload,y=g*Hn*2,b=t.reloadAlt?1:-1,M=this.inspect,T=t.inspect||0,S=jt((T-.126)*Hn*2.4),A=[.69,.96,1.1,1.24][f],I=b>0?jt(y*1.5):jt(y*2.5)*.63,C=this.swap,z=this.kick*_,N=this.hurt*_,L=this.sprint*(1-M)*(1-E),H=this.aim*(1-C)*(1-L)*(1-M)*(1-E),F=1-H,O=t.stance||0,X=(t.land||0)*_,j=v*this.move*(1-.88*H)*(1-.35*O),$=jt(n*2.38)*v*(1-.85*H),tt=i.stride||0,Z=j*fe(tt*2),W=j*jt(tt),k=Math.min(.085,Math.max(-.085,i.swayX||0))*v*F,G=Math.min(.085,Math.max(-.085,i.swayY||0))*v*F,q=[-.376,-.408,-.445,-.453][f],it=f===0?.011:.054,ht=this.camera.fov,pt=Math.min(1,this.camera.aspect/.92),Ft=Math.min(1.25,Math.max(.65,Math.tan(ht*Hn/360)/Math.tan(74*Hn/360))),U=1-.81*M-.5*E,et=[.097,.143,.152,.157][f]*pt*Ft*U*F+.009*W+.002*$+.47*k-L*.043+.009*L*W-C*.017+.018*M*S+E*b*.023+N*.015+z*.002,at=-Sn((f===0?.235:.254)*Ft,p.sight,H)+.006*Z+.0025*$+.27*G+O*.015*F-L*.034+.016*L*Z-.04*X-C*.39+(.055+.017*I)*E+.107*M+z*.012-.006*N,ct=q+it*H+.036*L-.011*Z+z*.035+.014*M+.014*E-C*.026,gt=-.035*F+.055*L*Z+.25*L-.024*X+.012*Z+.004*$-.49*G+z*(f===0?.114:.082)+E*(.283+.102*b*fe(y)+.058*A*I)+M*(.177+.122*fe(T*5.72))+C*.68+N*.039,dt=.147*F+L*.51+W*.027+$*.003+.57*k+E*(.64+.13*b*jt(y)*A-.06*I)+M*(.6+.55*S)+C*.21+N*.015,xt=-.024*F+.015*W-.4*L+.17*N-.035*O*F+.045*L*Z+E*(-.59+.182*b*jt(y)*A)+M*(-.41+.16*fe(T*5.74))-.49*C-z*.015;c.position.set(et,at,ct),c.rotation.set(gt,dt,xt,"YXZ");let Ut=x.cell;Ut.rotation.set(.073*jt(2*y)*E,b*.12*E*jt(2*y),-.13*E*jt(y)),Ut.position.set(.003*jt(2*y)*E,-.014*E*(1+.3*fe(2*y)),0);let Pt=b<0?as(g,.12,.37,.61,.84):as(g,.08,.29,.66,.89)*(1-.33*as(g,.32,.41,.45,.6)),B=f===0?-.056:f===1?-.015:-.004;this.leftTarget.set(f===0?.006:.004,B,p.hand),this.leftTarget.x-=Pt*(.025+.015*b),this.leftTarget.y-=Pt*(f===0?.016:.057),this.leftTarget.z+=Pt*(f===0?-.031:-.134-p.hand),this.leftTarget.y-=M*.006,f===0&&(this.leftTarget.y-=M*.182,this.leftTarget.z-=M*.081,this.leftTarget.x-=M*.066),w||C>.87?d.position.copy(this.leftTarget):d.position.lerp(this.leftTarget,1-Math.exp(-e*38)),d.rotation.set((f===0?-.25:-.06)+Pt*.17,Pt*.1-.017,Pt*.43+(f===0?-.22+.63*M:0),"YXZ"),u.position.set(0,0,0),u.rotation.set(0,0,0),this.elbowL.set(-.204+et*.16,-.343-.061*C,-.025),this.elbowR.set(.261+et*.21,-.348-.092*C,.04),H1(h,u,this.wristR,c,this.elbowR,.21+xt*.6),H1(l,d,this.wristL,c,this.elbowL,-.5+xt*.65),this.glint.visible=!o.safe&&!o.reduced&&t.kick>.61,this.glint.visible&&(this.glint.position.copy(r[f].tip),this.glint.position.z-=.021,this.glint.scale.set(.61,.61,1.6).multiplyScalar(Cr((t.kick-.61)*3)),this.glint.rotation.z=n*32)}dispose(){this.group.removeFromParent(),this.glint.geometry.dispose(),this.glint.material.dispose()}};var lu=6513761,zr=4605765,dn=3488059,Re=1842977,En=5197897,Ls=7631721,Ct="cloth",Fs="marker",Ds=16777215;function nS(s,t){s.section(0),s.loft(Ct,lu,[[-.072,.273,.22],[.04,.315,.224],[.06,.305,.215,0,0,.6],[.138,.284,.214],[.175,.322,.23],[.318,.356,.234],[.44,.433,.23],[.478,.404,.21],[.526,.221,.177]],.81,10,!1,.063),s.oval(Ct,Re,0,.553,0,.166,.185,.164),s.loft(Ct,En,[[.461,.229,.218],[.505,.24,.227],[.528,.235,.214],[.546,.211,.204]],.9),s.loft(Ct,dn,[[.126,.296,.251],[.154,.329,.278],[.353,.371,.286],[.401,.337,.275],[.44,.286,.244]],.55),s.loft(Ct,Re,[[.025,.344,.258],[.089,.352,.264]],.59),s.box(Ct,Ls,0,.055,-.137,.079,.046,.015),s.box(Ct,Re,0,.055,-.148,.04,.022,.01),s.loft(Ct,dn,[[.139,.208,.106,0,.163],[.2,.276,.14,0,.16],[.428,.246,.139,0,.146],[.46,.205,.11,0,.147]],.46),s.box(Ct,Re,0,.371,.217,.213,.106,.023),s.box(Fs,Ds,0,.37,.231,.176,.065,.005),s.box(Ct,Re,0,.392,-.133,.149,.065,.027),s.box(Fs,Ds,0,.393,-.15,.112,.036,.013);for(let e of[-1,1])if(s.loft(Ct,En,[[.341,.062,.047,e*.123,-.131],[.45,.057,.079,e*.129,-.108],[.487,.063,.137,e*.128,-.059],[.499,.065,.21,e*.124,.01],[.517,.061,.133,e*.124,.034]],.46),s.box(Ct,Re,e*.13,.391,-.155,.065,.073,.021),s.box(Ct,Ls,e*.13,.399,-.168,.061,.014,.009),s.box(Ct,Re,e*.165,.044,.058,.083,.121,.088,0,0,-e*.37),t){s.box(Ct,En,e*.18,.084,.063,.081,.041,.082,0,0,-e*.37),s.box(Ct,En,e*.15,.342,.183,.039,.142,.057),s.box(Ct,Ls,e*.143,.357,.213,.031,.015,.011),s.box(Ct,Ls,e*.084,.04,-.128,.014,.078,.015),s.box(Ct,dn,e*.012,.37,.236,.014,.056,.006,0,0,0,-e*.49),s.box(Ct,dn,e*.009,.392,-.158,.011,.034,.004,0,0,0,e*.49);for(let n=0;n<4;n++)s.box(Ct,En,e*.159,.173+.039*n,.02,.03,.018,.185)}if(t){for(let e=-1;e<=1;e++){s.box(Ct,Re,e*.086,.237,-.166,.081,.17,.077),s.box(Ct,En,e*.086,.221,-.172,.08,.123,.072),s.box(Ct,zr,e*.086,.282,-.185,.078,.069,.069,0,.026),s.box(Ct,dn,e*.086,.242,-.219,.024,.052,.01),s.cyl(Ct,Ls,e*.086,.229,-.227,.007,.009,$t),s.box(Ct,En,e*.071,.243,.216,.065,.142,.063);for(let n=0;n<3;n++)s.box(Ct,dn,e*.071,.19+n*.039,.253,.059,.011,.012)}s.tube(Ct,Re,[[-.134,.255,.172],[-.187,.357,.129],[-.176,.472,.084],[-.157,.529,.007],[-.143,.508,-.068],[-.139,.385,-.18]],.012,6,2),s.box(Ct,Re,-.171,.303,.16,.059,.138,.072),s.cyl(Ct,Re,-.178,.41,.171,.005,.14),s.cyl(Ct,Ls,-.178,.484,.171,.006,.029)}}function iS(s,t){s.section(1),s.loft(Ct,Re,[[-.168,.114,.12,0,-.015],[-.134,.156,.187,0,-.024],[-.091,.191,.225,0,-.011],[.03,.207,.248],[.107,.162,.201]],.89),s.loft(Ct,dn,[[-.153,.104,.089,0,-.091],[-.119,.142,.137,0,-.084],[-.064,.18,.15,0,-.084],[-.012,.194,.127,0,-.078]],.59),s.oval(Ct,Re,0,-.007,-.076,.246,.14,.165),s.loft("glass",4740185,[[-.056,.14,.081,0,-.095],[-.026,.213,.124,0,-.103],[.013,.213,.131,0,-.1],[.038,.188,.122,0,-.1]],.74),s.loft(Ct,En,[[-.055,.218,.083,0,.093],[.01,.272,.215,0,.033],[.043,.271,.313,0,0],[.09,.25,.29],[.132,.194,.244],[.15,.111,.141]],.83),s.loft(Ct,Re,[[.027,.253,.269,0,-.024],[.04,.278,.332,0,-.003],[.057,.277,.316]],.77),s.box(Fs,Ds,0,.076,.152,.119,.026,.017),s.box(Ct,dn,0,.079,-.145,.07,.065,.025,0,.32),s.box(Fs,Ds,0,.08,-.16,.043,.014,.007,0,.32);for(let e of[-1,1])if(s.oval(Ct,Re,e*.113,-.03,.006,.055,.126,.105),s.oval(Ct,En,e*.129,-.025,.008,.046,.109,.089),s.box(Fs,Ds,e*.15,-.027,.011,.007,.022,.05),!!t){s.oval(Ct,dn,e*.068,-.082,-.122,.046,.086,.043,0,0,e*.27);for(let n=0;n<4;n++)s.box(Ct,Re,e*.042,-.068-.013*n,-.158+n*.001,.029,.007,.014,0,0,e*.134);s.tube(Ct,Re,[[e*.127,-.037,.039],[e*.145,.015,.034],[e*.141,.065,.021],[e*.099,.104,-.085]],.008),s.box(Ct,dn,e*.123,.072,.019,.019,.042,.137,0,0,0,e*.15),s.box(Ct,En,e*.057,.155,.004,.029,.009,.118)}t&&s.tube(Ct,Re,[[.135,-.038,.034],[.119,-.085,-.05],[.087,-.121,-.13],[.024,-.124,-.173]],.007,6,2)}function sS(s,t,e,n){if(s.section(2+t),s.loft(Ct,lu,[[-.073,.108,.127],[0,.179,.191],[.116,.158,.164],[.213,.134,.158],[.294,.137,.136],[.333,.106,.114]],.85,10,!1,.087),s.loft(Fs,Ds,[[.084,.176,.185],[.148,.164,.183]],.88),s.oval(Ct,dn,e*.03,.012,0,.157,.163,.193),s.box(Fs,Ds,e*.108,.012,0,.01,.053,.081),n&&(s.oval(Ct,En,e*.064,.017,0,.105,.117,.163),s.box(Fs,Ds,e*.119,.012,0,.009,.044,.073),s.loft(Ct,zr,[[.177,.138,.15],[.191,.163,.169],[.205,.141,.161]],.86,8,!1,.08)),s.section(4+t),s.loft(Ct,zr,[[-.018,.109,.123],[.035,.143,.148],[.112,.133,.129],[.182,.109,.128],[.205,.117,.118],[.25,.102,.114],[.274,.088,.081]],.86,10,!1,.087),s.oval(Ct,dn,e*.028,.021,0,.121,.144,.132),s.loft(Ct,Re,[[.209,.127,.131],[.257,.114,.119],[.29,.105,.108]],.88),n&&(s.box(Ct,dn,e*.049,.247,.005,.037,.064,.074),s.box(Ct,Ls,e*.069,.254,.005,.008,.012,.063)),s.section(6+t),s.oval(Ct,dn,0,0,.009,.094,.105,.13),s.oval(Ct,Re,e*.017,.003,-.009,.091,.084,.11),n){s.oval(Ct,En,-e*.028,.032,.014,.038,.036,.095,.17);for(let i=0;i<4;i++)s.oval(Ct,zr,0,-.033+i*.022,-.042,.071,.028,.041)}}function rS(s,t,e,n){if(s.section(8+t),s.loft(Ct,lu,[[-.069,.147,.157],[.059,.167,.219],[.156,.182,.211],[.248,.173,.18],[.308,.149,.174],[.354,.16,.152],[.422,.14,.148],[.437,.127,.138]],.78,10,!1,.074),s.loft(Ct,zr,[[.143,.196,.22],[.177,.194,.22]],.85),s.box(Ct,En,e*.091,.189,0,.054,.17,.121),n&&(s.box(Ct,dn,e*.096,.142,0,.066,.07,.13),s.box(Ct,Re,e*.122,.206,0,.01,.085,.035),s.box(Ct,Ls,e*.13,.215,0,.009,.028,.03),s.loft(Ct,En,[[.288,.16,.171],[.297,.168,.179],[.31,.153,.171]],.83,8,!1,.068)),s.section(10+t),s.loft(Ct,lu,[[-.059,.136,.135],[.038,.157,.162],[.145,.153,.15],[.178,.134,.15],[.221,.141,.152],[.298,.132,.137],[.387,.103,.11]],.82,10,!1,.091),s.loft(Ct,Re,[[.051,.168,.179],[.087,.171,.179]],.8),s.oval(Ct,dn,0,.024,.074,.139,.173,.068),s.oval(Ct,En,0,.02,.091,.108,.129,.059),s.loft(Ct,Re,[[.249,.141,.147],[.268,.152,.163],[.304,.132,.153],[.42,.11,.143]],.77),s.section(12+t),s.loft(Ct,Re,[[-.088,.136,.276,0,-.057],[-.064,.14,.28,0,-.057],[-.043,.136,.275,0,-.057],[-.006,.135,.241,0,-.04],[.038,.12,.158],[.068,.117,.14]],.56),n){s.loft(Ct,zr,[[-.089,.138,.282,0,-.057],[-.065,.143,.287,0,-.057]],.59);for(let i=0;i<4;i++)s.box(Ct,zr,0,.012+i*.014,-.121+i*.012,.076,.009,.016,0,0,.21*(i%2?1:-1))}}function X1(s){let t=new vi(!0,!0);t.fitted=s,nS(t,s),iS(t,s);for(let e=0;e<2;e++)sS(t,e,e*2-1,s),rS(t,e,e*2-1,s);return t.geo()}function $1(){return[X1(!1),X1(!0)]}var _c=he(),Ln=he(),bc=he(),vc=he(),K1=he(),Wf=he(),J1=he(),Y1=new ie;function j1(s,t,e,n){let i=J1.copy(e).sub(t);s.scale.y=i.length()/n,i.normalize(),Wf.set(1,0,0).addScaledVector(i,-i.x).normalize(),Y1.makeBasis(Wf,i,K1.crossVectors(Wf,i)),s.position.copy(t),s.quaternion.setFromRotationMatrix(Y1)}function Z1(s,t,e,n){let i=K1.copy(Ln).sub(_c),r=yi(.001,i.length());i.divideScalar(r);let o=Ar(r,(r*r+e*e-n*n)/(2*r)),a=iu(yi(1e-4,e*e-o*o));bc.addScaledVector(i,-bc.dot(i)).normalize(),vc.copy(_c).addScaledVector(i,o).addScaledVector(bc,a),vc.y=yi(.091,vc.y),j1(s,_c,vc,e),j1(t,vc,Ln,n)}var hu=class{constructor(t,e,n,i){this.geos=e;let r=this.root=new Ue,o=this.bones=Array.from({length:14},()=>new ho),a=this.skeleton=new ya(o,o.map(()=>new ie));r.add(...o),this.parts={};for(let[l,h]of Object.entries(e[1])){let d=this.parts[l]=new xa(h,i[l]);d.bind(a,new ie),d.boundingSphere=new Jn(he(0,.91,0),1.32),d.castShadow=d.receiveShadow=l==="cloth",r.add(d)}let c=this.mount=new Ue;this.models=n.map(l=>Oi(l.low,i)),c.add(...this.models),r.add(c),t.add(r),this.phase=0,this.weight=0,this.forward=1,this.slide=0,this.refresh=0}update(t,e,n,i,r,o){let{root:a,bones:c,mount:l,models:h,parts:d}=this,u=t.dead&&t.deathAge||0;a.visible=u<1.52;let f=t!==this.actor||this.lastDead!==t.dead||this.weapon!==t.weapon||d.marker.material!==o;if(this.actor=t,this.lastDead=t.dead,this.weapon=t.weapon,!a.visible)return;let p=r.distanceToSquared(t),x=i.geometry??2,g=p<[6,10,17,27][x]**2,m=p<484&&x>0,v=this.geos[+g];d.marker.material=o;for(let q in d)d[q].geometry=v[q];d.cloth.castShadow=m;for(let q=0;q<h.length;q++)h[q].visible=q===t.weapon;a.position.set(t.x,t.y,t.z);let _=t.id%2?1:-1,w=Oo(u/.58),E=Oo(u/.32),y=Oo((u-1.27)/.25);a.rotation.set(0,t.yaw,0),a.scale.setScalar(1-y*.997);let b=Math.hypot(t.vx,t.vz),M=t.vx*fe(t.yaw)-t.vz*jt(t.yaw),T=-(t.vx*jt(t.yaw)+t.vz*fe(t.yaw));this.weight=si(this.weight,t.grounded?Cr(b/3.4):0,13,e),b>.1&&(this.forward=si(this.forward,T/b,12,e),this.slide=si(this.slide,M/b,12,e)),this.phase+=e*(b*1.58+5.1)*this.weight,this.refresh-=e;let S=i.animation??2;if(this.refresh>0&&!f&&!g&&!t.dead&&t.kick<.3)return this.syncBones();this.refresh=g?0:1/[10,18,35,120][S];let A=t.grounded?0:1,I=this.weight*(1-E),C=t.stance,z=t.sprint,N=jt(this.phase),L=(.038*Er(N)-.02)*I-.056*t.land+.004*jt(3.8*n+t.id),H=z*.168+C*.17+.11,F=c[0],O=c[1],X=1.56*w*_,j=Sn(t.eye-.681+L,.43,E),$=t.hurt*.066*_-.063*this.slide*I;F.position.set(.014*N*I,0,0),F.position.y=Sn(j,.211,w),F.rotation.set(-H+E*.22,-.23+N*I*.059,$+X,"ZXY"),O.position.set(0,.664,-.043).applyQuaternion(F.quaternion).add(F.position),O.rotation.set(t.pitch*.88-.06+t.hurt*.126,0,$+X,"ZXY");let tt=as(t.reload,0,.21,.75,1),Z=jt(Hn*t.swap),W=Ar(.86,yi(-.86,t.pitch)),k=.082*t.aim-.043*z-.06*Z,G=(t.weapon===0?.435:.339)-.043*t.kick-.039*tt;l.position.set(.089,.489+k+G*jt(W),-G*fe(W)+tt*.06),l.position.applyAxisAngle(J1.set(0,0,1),X).add(F.position),l.position.z-=H*.42,l.position.y=yi(.149,l.position.y),l.rotation.set(W+.101*t.kick-.23*z+.17*tt-.71*Z-.35*w,.032+.35*tt+.164*z,.054-.44*tt-.21*Z+X,"ZXY");for(let q=0;q<2;q++){let it=q*2-1,ht=c[6+q],pt=c[12+q];_c.set(it*.189,.431,0).applyQuaternion(F.quaternion).add(F.position),q?Ln.set(.019,-.019,.044):Ln.set(-.038,-.033-.087*tt,Sn(Ps[t.weapon].hand,-.121,tt)),Ln.applyQuaternion(l.quaternion).add(l.position),bc.set(it*.76,-1,.43).applyQuaternion(F.quaternion),Z1(c[2+q],c[4+q],.305,.28),ht.position.copy(Ln),ht.quaternion.copy(l.quaternion),_c.set(it*.093,0,0).applyQuaternion(F.quaternion).add(F.position);let Ft=it*fe(this.phase)*I,U=yi(0,it*N)*I,st=.28+z*.093-C*.095;Ln.set(it*(.129+.053*C)+Ft*this.slide*st*.72+.024*C,.09+U*(.107+.09*z)+A*(.107+.067*it),-Ft*this.forward*st+.091*it+.074*C+.35*E),w>0&&(Ln.x=Sn(Ln.x,_*(.59-.104*it),w),Ln.y=Sn(Ln.y,.113+.131*(1+_*it)*.5,w),Ln.z=Sn(Ln.z,.343+.166*it,w)),bc.set(it*(.13+.44*C),w*.13,-1),Z1(c[8+q],c[10+q],.421,.407),pt.position.copy(Ln),pt.rotation.set(-U*.38-.27*E,-it*.145,X-it*.026)}this.syncBones()}syncBones(){this.root.updateMatrixWorld(!0),this.skeleton.update()}dispose(){this.skeleton.dispose(),this.root.removeFromParent()}};var oS=new $e;function aS(s,t,e){let n=t.x-e.x,i=t.y+.9-e.y,r=t.z-e.z;if(n*n+r*r<144||!s.space)return!1;let o=Math.hypot(n,i,r),c=s.space.cast(e.x,e.y,e.z,n/o,i/o,r/o,o).box;if(!c||c.dynamic||c.breakable||c.mat==="glass"||c.slope||c.hy<1.2)return!1;let l=c.hx<c.hz,h=l?(c.x-e.x)/n:(c.z-e.z)/r;if(h<=.035||h>=.95||!Number.isFinite(h)||Math.abs(e.y+i*h-c.y)+h*1.2>=c.hy)return!1;let d=1.5*h*o/Math.max(.01,Math.abs(l?n:r));return l?Math.abs(e.z+r*h-c.z)+d<c.hz:Math.abs(e.x+n*h-c.x)+d<c.hx}var uu=class{constructor(t,e){this.scene=t,this.camera=e;let n=this.mats=A1(),i=B1();i&&(n.print=i),this.lib=U1(),this.hands=q1(),this.bodies=$1(),this.rig=new cu(e,this.lib,n,this.hands),this.view=this.rig.group,this.view.visible=!1,this.view.traverse(r=>{r.isMesh&&(r.receiveShadow=!0)}),this.bots=[],this.bands=[n.marker.clone(),n.marker.clone()]}update(t,e,n={},i={}){let{rig:r,lib:o,bots:a,camera:c,bands:l}=this,h=!!n.teamColors;if(this.alt!==h){this.alt=h;let u=h?[4629503,16773673]:[6090239,16751396];l.forEach((f,p)=>{f.color.setHex(u[p]),f.emissive.copy(f.color).multiplyScalar(h?.59:.24)})}this.player=t?.player,this.player?r.update(t.player,e,t.time,i,o,n,t.weapons?.[t.player.weapon]?.capacity):this.view.visible=!1;let d=t?.actors.length-1||0;for(let u=0;u<d;u++){let f=a[u]??(a[u]=new hu(this.scene,this.bodies,o,this.mats)),p=t.actors[u+1];if(aS(t,p,c.position)){f.root.visible=!1,f.actor=null;continue}f.update(p,e,t.time,n,c.position,l[p.team===0?0:1])}for(let u=Math.max(0,d);u<a.length;u++)a[u].actor=null,a[u].root.visible=!1}muzzle(t,e=he()){let n=t===this.player?this.rig.holder:this.bots.find(i=>i.actor===t)?.mount;return n?(n.updateWorldMatrix(!0,!1),e.copy(this.lib[t.weapon].tip).applyMatrix4(n.matrixWorld)):(e.set(0,0,-.62).applyEuler(oS.set(t.pitch,t.yaw,0,"YXZ")),e.x+=t.x,e.y+=t.y+t.eye-.14,e.z+=t.z,e)}dispose(){this.rig.dispose();for(let n of this.bots)n.dispose();this.bots.length=0;let t=new Set;for(let n of[...Object.values(this.mats),...this.bands]){for(let i of Object.values(n))i?.isTexture&&t.add(i);n.dispose()}for(let n of t)n.dispose();let e=n=>Object.values(n).forEach(i=>i.dispose());for(let n of Object.values(this.hands))e(n);for(let n of this.bodies)e(n);for(let{high:n,cell:i,low:r}of this.lib)e(n),e(i),e(r)}};var{sin:cS,min:Ur,max:Yf,abs:Vo,random:nn,floor:jf}=Math,oi=()=>nn()*2-1,Q1=s=>Ur(Yf(s,0),1),Go=new V(0,0,1),qf=new V(0,1,0),je=new V,An=new V,Mi=new an,zs=new He,fu=new Yt,Ns=class{constructor(t,e,n,i,r){let o=this.mesh=new va(e,n,i);o.name=r,o.frustumCulled=!1,o.visible=!1,o.count=0,o.instanceMatrix.setUsage(Xa),o.setColorAt(0,fu.set(16777215)),o.instanceColor.setUsage(Xa),this.tint=new Js(new Float32Array(i*2),2).setUsage(Xa),e.setAttribute("params",this.tint),this.slots=Array.from({length:i},()=>({p:new V,v:new V,color:new Yt,age:0,life:0,rot:new an,link:null})),this.n=0,this.i=0,this.limit=i,t.add(o)}next(){this.i>=this.limit&&(this.i=0);let t=this.slots[this.i++];return t.age=0,t.roll=nn()*6.28,t.turn=oi()*12,t.link=null,t.v.set(0,0,0),t}cap(t){let e=Ur(t,this.slots.length);for(let n=e;n<this.limit;n++)this.slots[n].life=0,this.slots[n].link=null;this.limit=e}draw(t,e,n=1,i=0){let r=this.mesh;r.setMatrixAt(this.n,t),r.setColorAt(this.n,e),this.tint.setXY(this.n++,n,i)}flush(){let t=this.mesh,e=this.n;t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,this.tint.needsUpdate=!0),this.n=0}reset(){this.n=this.i=0,this.cap(0),this.flush()}dispose(){let t=this.mesh;t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose()}},lS=`
 attribute vec2 params;
 varying vec3 pos, shade;
 varying vec2 state;
 void main(){
  pos=position;
  state=params;
  shade=instanceColor;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }
`,hS=`
 varying vec3 pos,shade;
 varying vec2 state;
 float hash(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.113,.127,.106));
  a+=dot(a,a.yzx+19.12);
  return fract((a.x+a.y)*a.z);
 }
 float noise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 float ring(float r,float center,float width,float feather){
  return 1.-smoothstep(width,width+feather,abs(r-center));
 }
`,du=(s,t={})=>new gn({vertexShader:lS,fragmentShader:hS+s,...t}),uS=`
 void main(){
  vec2 p=pos.xy*2.;
  float micro=noise(36.*p);
  float r=length(p)+.23*(noise(7.*p)-.5)+.086*(micro-.5);
  float chip=1.-smoothstep(.24,.33,r);
  float rim=ring(r,.38,.054,.12);
  float dust=(1.-smoothstep(.22,.90,r))*(.14+.5*micro);
  float a=clamp(dust+.66*rim+.92*chip,0.,1.);
  if(a<.02)discard;
  vec3 c=shade*(.17+(.62-.61*p.y)*rim+.11*micro);
  c=mix(c,vec3(.013,.012,.011),chip);
  gl_FragColor=vec4(c,a);
 }`,tg=`
 void main(){
  vec2 p=pos.xy*2.;
  float r=length(p);
  if(r>1.)discard;
  float a=0.;
  if(state.y<.5){
   float clouds=noise(p*3.)*.56+noise(p*7.)*.31+noise(p*13.)*.13;
   a=(1.-smoothstep(.0,.9,r+.46*(clouds-.52)))*(.49+clouds);
  }else if(state.y<1.5){
   a=.56*exp(-5.*r*r)+1.8*exp(-40.*r*r);
   a+=.46*exp(-33.*abs(p.y)-3.*abs(p.x));
  }else{
   a=ring(r,.71,.017,.075)+.21*(1.-r);
   a*=.52+.48*noise(p*11.);
  }
  gl_FragColor=vec4(shade,clamp(a*state.x,0.,1.));
 }`,dS=`
 void main(){
  vec3 n=normalize(pos);
  vec2 p=n.xy;
  float r=length(p);
  float light=max(0.,dot(n,normalize(vec3(-.55,.9,.42))));
  float glint=pow(max(0.,dot(n,normalize(vec3(-.29,.47,.81)))),28.);
  float rim=1.-abs(n.z);
  vec3 c=vec3(.052,.069,.079)*(.45+.93*light)+.35*glint;
  c+=vec3(.17,.19,.22)*(ring(r,.92,.013,.011)+ring(r,.635,.016,.012));
  c*=.73+.27*(.5+.5*sin(r*367.));
  float separators=smoothstep(.019,.041,min(abs(p.x),abs(p.y)));
  float dial=ring(r,.78,.064,.011)*(.21+.79*separators);
  float dotShape=mix(r,abs(p.x)+abs(p.y),state.y);
  float lamp=1.-smoothstep(.259,.286,dotShape);
  float glyph=ring(dotShape,.43,.036,.016);
  float edge=ring(r,.988,.008,.008);
  float rays=1.-smoothstep(.005,.015,min(abs(p.x),abs(p.y)));
  rays*=ring(r,.48,.10,.014);
  c+=shade*(lamp*1.4+dial+.62*glyph+.38*rays+.27*edge)*state.x;
  c+=shade*(.076*pow(1.-r,2.)+.17*rim*rim)+vec3(.9,.96,1.)*.4*glint;
  gl_FragColor=vec4(c,1.);
 }`,eg=16494936,Xf=3794431,Br={metal:[10858171,7433829,.14],wood:[13478009,11833702,.17],dirt:[10519909,12428672,.25],glass:[13497855,13230312,.1],tiles:[15196893,13685209,.14],concrete:[11905951,12236721,.19],plaster:[14209725,13354167,.2]};function fS(){let s=new er(1),t=s.attributes.position,e=[];for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n);t.setXYZ(n,i+.18*r-.12*o,.64*r+.14*i,1.32*o+.1*r);let a=[.7,.43,1,.69,.81,.61,.5,.97][jf(n/3)];e.push(a,a,a)}return s.setAttribute("color",new Zt(e,3)),s}function wc(s,t,e,n=e,i=e){return zs.position.copy(s),zs.quaternion.copy(t),zs.scale.set(e,n,i),zs.updateMatrix(),zs.matrix}var pS=[0,36,112,256],mS=[0,24,64,128],gS=[0,18,40,64],pu=class{constructor(t){let e=this.root=new Ue;e.name="Arena feedback",t.add(e);let n={transparent:!0,depthWrite:!1};this.marks=new Ns(e,new On,du(uS,{...n,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),256,"Surface chips"),this.dust=new Ns(e,new On,du(tg,n),128,"Contact dust"),this.light=new Ns(e,new On,du(tg,{...n,blending:Oa}),64,"Transient glow"),this.chips=new Ns(e,fS(),new Bn({vertexColors:!0}),240,"Fragments"),this.targets=new Ns(e,new nr(1,40,24),du(dS),64,"Timing beacons"),this.frame=new Ns(e,new La(1.028,.041,7,44),new xn({roughness:.36,metalness:.6}),64,"Sensor rings"),this.all=[this.marks,this.dust,this.light,this.chips,this.targets,this.frame],this.marks.mesh.renderOrder=1,this.dust.mesh.renderOrder=2,this.light.mesh.renderOrder=3}budget(t){let e=t.particles??2;this.chips.cap(e?jf(t.debris??90):0),this.dust.cap(mS[e]),this.light.cap(gS[e]),this.marks.cap(pS[t.decals??2])}mark(t,e){if(!this.marks.limit||t.glass)return;let n=t.surface,i=e[2]*(.67+.48*nn());if(An.set(t.nx,t.ny,t.nz),je.copy(t).addScaledVector(An,.002),n){je.sub(n),t.prop&&(Mi.copy(n.body.quaternion).invert(),je.applyQuaternion(Mi),An.applyQuaternion(Mi));let o=n.base||n;Vo(An.x)<.999&&(i=Ur(i,(o.hx-Vo(je.x))*2.1)),Vo(An.y)<.999&&(i=Ur(i,(o.hy-Vo(je.y))*2.1)),Vo(An.z)<.999&&(i=Ur(i,(o.hz-Vo(je.z))*2.1)),t.prop||je.add(n)}if(i<.028)return;let r=this.marks.next();r.link=t.prop&&n?n.body:null,r.life=1/0,r.p.copy(je),r.color.set(e[0]),r.rot.setFromUnitVectors(Go,An).multiply(Mi.setFromAxisAngle(Go,r.roll)),r.width=i}haze(t,e,n,i,r,o){if(this.dust.limit)for(let a=0;a<n;a++){let c=this.dust.next();c.p.copy(t).addScaledVector(e,.035),c.v.set(oi()*.28,.18+oi()*.24,oi()*.28).addScaledVector(e,.22+.6*nn()),c.width=r*(.71+.66*nn()),c.life=.39+nn()*.5,c.turn*=.12,c.color.set(i).multiplyScalar(.58+.31*nn()),c.strength=o}}glow(t,e,n,i,r,o=1){if(!this.light.limit)return;let a=this.light.next();a.p.copy(t),a.life=n,a.width=e,a.kind=o,a.color.set(i).multiplyScalar(r)}fragments(t,e,n,i,r,o,a){if(!this.chips.limit)return;let c=i==="glass",l=i==="metal"||i==="energy",h=i==="wood";for(let d=0;d<n;d++){let u=this.chips.next();u.p.copy(t).addScaledVector(e,.025),c&&a&&d%2===0&&u.p.set(a.x+oi()*a.hx,a.y+oi()*a.hy,a.z+oi()*a.hz),u.v.set(oi(),oi()+.33,oi()).addScaledVector(e,.75+nn()).normalize(),u.v.multiplyScalar((l?5.5:c?2.6:3.3)*(.25+.83*nn())),u.color.set(l&&i==="metal"?d%2?16751411:16768134:r),u.color.multiplyScalar(l?o?1:2.5+nn()*4:.56+.77*nn()),u.width=(l?.006:c?.045:h?.014:.024)*(.5+.92*nn()),u.length=l?5+nn()*5:h?1.4+nn()*2:1.11,u.flat=c?.13:.72,u.life=l?.16+.18*nn():.49+.68*nn(),u.spinX=oi()*11,u.spinY=oi()*7,u.bounces=0,u.rot.setFromUnitVectors(Go,An.copy(u.v).normalize()),u.spark=l}}event(t,e,n,i){if(this.budget(n),t.type==="impact"){let l=Br[t.mat]||Br.concrete;this.mark(t,l)}if(!this.dust.limit)return;let r=(t.x-e.player.x)**2+(t.z-e.player.z)**2;if(r>45**2)return;let o=(r>16**2?.51:1)*(n.particles??2),a=l=>Yf(1,jf(l*o)),c=n.safe||n.reduced;if(t.type==="shot"){if(!i||c)return;let l=t.actor===e.player,h=(l?.15:.34)*(.85+.32*nn())*(1-.47*t.actor.aim);je.copy(i),je.x+=t.dx*.05,je.y+=t.dy*.05,je.z+=t.dz*.05,this.glow(je,h,.071,16760952,l?.94:1.7)}else if(t.type==="impact"){let l=Br[t.mat]||Br.concrete,h=new V(t.nx,t.ny,t.nz),d=t.mat==="metal";this.haze(t,h,a(t.glass?1.4:.82),l[1],t.glass?.83:d?.22:.55,d?.23:.49),this.fragments(t,h,a(t.glass?12:d?4:3.1),t.mat,l[0],c,t.surface),d&&!c&&this.glow(je.copy(t).addScaledVector(h,.034),.26,.11,16757849,.82)}else if(t.type==="hit"&&t.victim!==e.player){let l=new V().subVectors(t.actor,t);l.y+=t.actor.eye,l.normalize();let h=t.shield?Xf:16767381;this.fragments(t,l,a(t.broke?6:2),"energy",h,c),t.shield&&this.glow(t,t.broke?.91:.45,.17,h,c?.38:1.24,2)}else if(t.type==="target"){let l=t.bonus?eg:Xf;this.fragments(t,qf,a(6),"energy",l,c),this.glow(t,1.48,.24,l,c?.48:1.81,2)}else t.type==="collision"&&t.speed>2.7?this.haze(t,qf,a(.56),(Br[t.mat]||Br.concrete)[1],.41,.29):t.type==="land"&&t.mat==="dirt"&&this.haze(t,qf,a(.95),Br.dirt[1],.47,.31)}drawMarks(){let t=this.marks;for(let e=0;e<t.limit;e++){let n=t.slots[e];if(n.life)if(n.link){let i=n.link;je.copy(n.p).applyQuaternion(i.quaternion).add(i.position),Mi.copy(i.quaternion).multiply(n.rot),t.draw(wc(je,Mi,n.width),n.color)}else t.draw(wc(n.p,n.rot,n.width),n.color)}t.flush()}particles(t,e,n,i){let r=e===this.chips,o=e===this.light;for(let a=0;a<e.limit;a++){let c=e.slots[a];if(c.age>=c.life)continue;let l=c.age/c.life;if(c.age+=n,r){let h=c.width*Q1(4*(1-l));if(c.bounces<2){c.v.y-=9.81*n;let d=c.v.length(),u=d*n;An.copy(c.v).normalize();let f=c.p,p=t.space.cast(f.x,f.y,f.z,An.x,An.y,An.z,u+h);p.box?(je.set(p.nx,p.ny,p.nz),f.addScaledVector(An,Yf(0,p.distance-h)).addScaledVector(je,.002),c.v.reflect(je).multiplyScalar(.38),c.bounces++,c.spark&&(c.life=Ur(c.life,c.age+.031))):f.addScaledVector(c.v,n)}c.spark?c.rot.setFromUnitVectors(Go,An.copy(c.v).normalize()):c.bounces<2&&c.rot.setFromEuler(zs.rotation.set(c.spinX*c.age,c.roll+c.spinY*c.age,c.turn*c.age)),e.draw(wc(c.p,c.rot,h,h*c.flat,h*c.length),c.color)}else{c.p.addScaledVector(c.v,n),Mi.copy(i.quaternion),zs.quaternion.setFromAxisAngle(Go,c.roll+c.turn*c.age),Mi.multiply(zs.quaternion);let h=o?(1-l)**1.85:c.strength*(1-l),d=c.width*(o?c.kind===2?.41+.76*l:1+.29*l:.25+l);e.draw(wc(c.p,Mi,d),c.color,h,o?c.kind:0)}}e.flush()}drawTargets(t,e,n){let i=this.targets,r=this.frame,o=t.time;t!==this.last&&(this.last=t,this.lastActive=new Float32Array(t.targets.length));for(let a of t.targets){if(!a.active){this.lastActive[a.id]=o;continue}let c=Q1((o-this.lastActive[a.id])*9),l=a.radius*(.3+.7*c*c*(3-2*c)),h=An.subVectors(e.position,a).normalize();Mi.setFromUnitVectors(Go,h);let d=wc(a,Mi,l),u=n.safe?1:1.18+.18*cS(4*o+a.id);fu.set(a.bonus?eg:Xf),i.draw(d,fu,u,+a.bonus),r.draw(d,fu.set(a.bonus?16761966:8884888))}i.flush(),r.flush()}update(t,e,n,i){if(!t){this.last&&this.reset();return}this.budget(n),e=Ur(e,.09),this.drawMarks();for(let r of[this.chips,this.light,this.dust])this.particles(t,r,e,i);this.drawTargets(t,i,n)}reset(){for(let t of this.all)t.reset();this.last=null}dispose(){this.reset();for(let t of this.all)t.dispose();this.root.removeFromParent()}};var xS={0:"jump",1:"crouch",2:"reload",3:"inspect",4:"prev",5:"next",6:"aim",7:"shoot",8:"score",9:"pause",10:"sprint"},Ho=s=>({Mouse0:"LMB",Mouse1:"MMB",Mouse2:"RMB",WheelUp:"Wheel \u2191",WheelDown:"Wheel \u2193"})[s]||s.replace(/^Key|^Digit/,"").replace("Control","Ctrl").replace(/(Right|Left)$/," $1"),mu=class{constructor(t,e,n){this.app=n,this.canvas=t,this.s=e,this.slot=2,this.pressedPad=[],this.reset();let i=(o,a,c,l)=>o.addEventListener(a,c,l),r=(o,a,c)=>{if(this.binding){if(o.preventDefault(),!a||o.repeat)return;if(c!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(c)){let h=e.bind,d=Object.keys(Ti).find(u=>h[u]===c);d&&(h[d]=h[this.binding]),h[this.binding]=c}this.binding=null,n.bound();return}if(!n.playing){a&&c==="Escape"&&!o.repeat&&n.escape();return}if((o.ctrlKey&&["KeyR","KeyW","KeyT","KeyF","KeyS"].includes(c)||!o.metaKey)&&o.preventDefault(),o.repeat)return;if(c==="Escape"&&a){n.pause();return}let l=Object.keys(Ti).find(h=>e.bind[h]===c);l&&this.set(l,a,c)};for(let o of["keydown","keyup"])i(window,o,a=>r(a,o==="keydown",a.code));for(let o of["mousedown","mouseup"])i(window,o,a=>r(a,o==="mousedown","Mouse"+a.button));i(window,"wheel",o=>{if(!o.deltaY)return;let a=o.deltaY>0?"WheelDown":"WheelUp";r(o,!0,a),r(o,!1,a)},{passive:!1}),i(window,"contextmenu",o=>o.preventDefault()),i(window,"mousemove",o=>{!n.playing||!this.fallback&&document.pointerLockElement!==t||this.turn(o.movementX,o.movementY)}),i(t,"click",()=>{n.playing&&this.fallback&&this.lock()}),i(document,"pointerlockchange",()=>{document.pointerLockElement===t?(this.fallback=!1,n.playing||this.release()):n.playing&&!this.fallback&&n.pause()}),i(document,"pointerlockerror",()=>{this.fallback=!0}),i(document,"visibilitychange",()=>{document.hidden&&n.pause(),n.audio.sync()}),i(window,"blur",()=>n.pause())}lock(){if(this.fallback=!1,!this.canvas.requestPointerLock){this.fallback=!0;return}try{this.canvas.requestPointerLock()?.catch(()=>{this.fallback=!0})}catch{this.fallback=!0}}release(){this.reset(),document.pointerLockElement===this.canvas&&document.exitPointerLock()}reset(){this.down={},this.tap={},this.run=this.duck=!1,this.x=this.y=0}sync(t){this.yaw=t.yaw,this.pitch=t.pitch,this.slot=t.weapon}turn(t,e){let n=this.s,i=22e-6*(1-(this.app.game?.player.aim||0)*.37);this.yaw-=t*i*n.xSens,this.pitch=Math.max(-1.48,Math.min(1.48,this.pitch-e*i*n.ySens*(n.invert?-1:1)))}set(t,e,n){var r;if(!this.app.playing)return;let i=(r=this.down)[t]??(r[t]=new Set);if(!e){i.delete(n);return}i.has(n)||(i.add(n),this.tap[t]=!0,t==="pause"&&this.app.pause(),t==="next"&&(this.slot=(this.slot+1)%4),t==="prev"&&(this.slot=(this.slot+3)%4),t.startsWith("slot")&&(this.slot=+t[4]-1),t==="sprint"&&(this.run=!this.run),t==="crouch"&&(this.duck=!this.duck))}pad(t){let e=navigator.getGamepads&&Array.from(navigator.getGamepads()).find(Boolean);if(!e&&!this.hasPad)return;this.hasPad=!!e;let n=this.s.padDead*.01,i=r=>Math.sign(r)*Math.max(0,Math.abs(r)-n)/(1-n);this.x=i(e?.axes[0]||0),this.y=i(e?.axes[1]||0),this.turn(i(e?.axes[2]||0)*t*1480,i(e?.axes[3]||0)*t*1230);for(let[r,o]of Object.entries(xS)){let a=e?.buttons[r]?.pressed||!1;a!==this.pressedPad[r]&&this.set(o,a,"Pad"+r),this.pressedPad[r]=a}}held(t){return!!this.down[t]?.size||!!this.tap[t]}input(){let t=i=>this.held(i),e=this.s,n={yaw:this.yaw,pitch:this.pitch,forward:t("forward")-t("back")-this.y,right:t("right")-t("left")+this.x,sprint:e.runToggle?this.run:t("sprint"),crouch:e.duckToggle?this.duck:t("crouch"),jump:t("jump"),shoot:t("shoot"),aim:t("aim"),reload:t("reload"),inspect:t("inspect"),slot:this.slot};return this.tap={},n}};var{min:ng,max:yS,random:Bs,sin:Zf,cos:gu,hypot:vS}=Math,ig=["equipment","footsteps","ambience","music","interface"],sg={metal:[3020,628],glass:[6460,1810],wood:[1410,213],dirt:[835,88],tiles:[2460,364],concrete:[1920,124]},xu=class{constructor(t){this.s=t,this.play=!1,this.voices=0,this.timer=0,this.limit=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}if(!window.AudioContext)return;let t=this.ctx=new AudioContext({latencyHint:"interactive"});this.out=t.createGain();let e=this.compressor=t.createDynamicsCompressor();this.out.connect(e).connect(t.destination),this.bus={};for(let n of ig)this.bus[n]=this.gain(0,this.out);this.music=new Audio("assets/score.mp3"),this.music.loop=!0,t.createMediaElementSource(this.music).connect(this.bus.music),this.music.play().catch(()=>{}),this.noise=this.buffer(2.5,()=>2*Bs()-1),this.send=this.gain(.24),this.rooms=[1.9,.71,.34].map((n,i)=>{let r=t.createConvolver();r.buffer=this.buffer(n,(a,c)=>(2*Bs()-1)*Math.pow(1-c,3.7)*(a<.016*t.sampleRate?0:1),2);let o=this.gain(i?0:1,this.out);return this.send.connect(r).connect(o),o});for(let n=0;n<3;n++){let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=[.75,.38,1][n];let r=t.createBiquadFilter();r.type=n===2?"bandpass":"lowpass",r.frequency.value=[192,54,1400][n],r.Q.value=[.7,5,1][n];let o=t.createStereoPanner();o.pan.value=[-.52,.16,.72][n];let a=this.gain([.18,.2,.017][n],o),c=t.createOscillator();c.frequency.value=.058+n*.09,c.connect(this.gain(a.gain.value*.45,a.gain)),c.start(),i.connect(r).connect(a),o.connect(this.bus.ambience),i.start(0,n*.3)}this.sync()}gain(t,e){let n=this.ctx.createGain();return n.gain.value=t,e&&n.connect(e),n}sync(t=this.play){if(this.play=t,!this.ctx)return;let e=this.ctx.currentTime,n=this.s;this.out.gain.setTargetAtTime(document.hidden?0:n.master*.01,e,.04),this.compressor.threshold.setTargetAtTime(n.compression?-22:-5,e,.03),this.compressor.ratio.setTargetAtTime(n.compression?5:2,e,.03);for(let i of ig)this.bus[i].gain.setTargetAtTime(n[i]*.01*(i==="music"?t?0:.43:1),e,.12)}buffer(t,e,n=1){let i=this.ctx,r=i.createBuffer(n,Math.floor(i.sampleRate*t),i.sampleRate);for(let o=0;o<n;o++){let a=r.getChannelData(o);for(let c=0;c<a.length;c++)a[c]=e(c,c/a.length)}return r}listen(t,e){if(!this.ctx)return;let n=t.player,i=this.ctx.listener,r=n.x,o=n.y+n.eye,a=n.z;i.positionX?(i.positionX.value=r,i.positionY.value=o,i.positionZ.value=a,i.forwardX.value=-Zf(n.yaw)*gu(n.pitch),i.forwardY.value=Zf(n.pitch),i.forwardZ.value=-gu(n.yaw)*gu(n.pitch)):(i.setPosition(r,o,a),i.setOrientation(-Zf(n.yaw),0,-gu(n.yaw),0,1,0)),this.limit=0;let c=t.map.room(r,o,a),l=c==="Track Hall"||c==="North Gallery"?0:c==="South Arcade"||c==="Storage"?1:2;this.room!==l&&(this.room=l,this.rooms.forEach((h,d)=>h.gain.setTargetAtTime(d===l?1:0,this.ctx.currentTime,.19))),(this.timer-=e)<0&&(this.timer=5+Bs()*9,this.playEvent({type:"room",x:r+Bs()*18-9,y:3,z:a+Bs()*18-9},t))}click(){this.playEvent({type:"click"})}playEvent(t,e){let n=this.ctx;if(!n||n.state!=="running")return;let i=e?.player,r=t.type,o=!e||r==="end"||r==="target"||i===t.actor&&r!=="impact"||i===t.victim;if(r==="hit"&&!o||r==="kill"&&!o||!o&&r==="inspect"||!o&&(this.limit++>=9||this.voices>84))return;let a=r==="click"||r==="end"||r==="target"||r==="spawn"||r==="kill"||r==="hit",c=a?"interface":r==="step"||r==="jump"||r==="land"?"footsteps":r==="room"?"ambience":"equipment",l=this.bus[c],h=this.gain(1),d=n.currentTime,u=h;if(!o){let _=t.x-i.x,w=t.y-i.y-i.eye,E=t.z-i.z,y=vS(_,w,E)||.01;if(y>36||(r==="step"||r==="collision")&&y>18)return;let b=e.ray(i.x,i.y+i.eye,i.z,_/y,w/y,E/y,y)<y-.36,M=n.createBiquadFilter();M.frequency.value=b?640:yS(2300,15e3-y*350),M.Q.value=.6,h.gain.value=b?.29:.86;let T=n.createPanner();T.panningModel=this.s.hrtf?"HRTF":"equalpower",T.refDistance=2.7,T.rolloffFactor=1.18,T.setPosition(t.x,t.y,t.z),u=h.connect(M).connect(T)}u.connect(l),a||u.connect(this.gain(this.s[c]*.01,this.send));let f=.915+Bs()*.17,p=(_,w,E,y,b,M=0,T=.002)=>{let S=d+M,A,I;_?(A=I=n.createOscillator(),A.type=_):(A=n.createBufferSource(),A.buffer=this.noise,I=n.createBiquadFilter(),I.type="lowpass",I.Q.value=.8,A.connect(I)),I.frequency.setValueAtTime(w*f,S),I.frequency.exponentialRampToValueAtTime(E*f,S+y);let C=this.gain(1e-5,h);C.gain.setValueAtTime(1e-5,S),C.gain.linearRampToValueAtTime(b,S+T),C.gain.exponentialRampToValueAtTime(1e-5,S+y),I.connect(C),A.start(S,_?0:Bs()),A.stop(S+y+.01),this.voices++,A.onended=()=>{this.voices--,A.disconnect(),C.disconnect()}},x=(_=152,w=.17,E=0)=>p("sine",_,_*.45,.135,w,E),g=(_,w,E,y=0,b=.002)=>p(null,_,_*.31,w,E,y,b),[m,v]=sg[t.mat]||sg.concrete;switch(r){case"click":g(2680,.05,.11),x(570,.05);break;case"shot":{let _=[374,510,259,180][t.weapon];g(11400,.085,.58),g(2450,.38,.84,.005),p("triangle",_,43,.25,.44),p("sine",_*4.1,146,.092,.125),g(910,.68,.48,.038,.021),g(6500,.08,.155,.058);break}case"impact":case"collision":{let _=r==="collision"?ng(.35,.048*t.speed):.45;if(g(m*2,.14,_),p("sine",v,v*.88,t.mat==="metal"?.48:.155,.28*_),t.glass)for(let w=0;w<6;w++){let E=1780+Bs()*3300;p("sine",E,E*.88,.34,.095,.034*w),g(8200,.19,.24,.052*w)}break}case"step":case"land":case"jump":{let _=r==="land"?1.15:r==="jump"?.45:ng(.88,.15+t.speed*.105);x(v*.24+89,.18*_),g(m,.19,.45*_,0,.006),g(1120,.29,.31*_,.046,.014),t.mat==="metal"&&p("sine",350,318,.42,.073*_);break}case"reload":case"swap":case"inspect":g(1600,.37,.28,0,.04),g(5780,.092,.19,.105),x(340,.1,.12),r==="reload"&&(p("sine",172,610,.63,.051,.28,.29),g(4010,.16,.26,.8),x(310,.15,.85));break;case"hit":{let _=t.victim===i;g(_?610:3230,.14,.26),p("sine",_?215:1050,_?52:820,.11,_?.27:.088),t.broke&&p("triangle",1900,124,.24,.125);break}case"target":case"kill":case"spawn":case"end":{let _=r==="kill"&&t.victim===i||r==="end"&&!t.result.won,w=r==="target"?580+t.combo*92:_?280:680;p("sine",w,_?84:w*1.5,.28,.13),g(1880,.32,.11),r==="end"&&p("sine",_?138:840,_?66:910,.86,.12,.21);break}case"room":p("sine",367,282,1.12,.08,0,.12),g(2700,.5,.21)}}};var re=s=>document.getElementById(s),_S={arrow:"M3 12h17m-7-7 7 7-7 7",back:"M21 12H4m7 7-7-7 7-7",rules:"M5 5h14l3 7-3 7H5l-3-7 3-7Z M7 12h5m-2.5-2.5v5 M15 13h.5m1.5-2h.5",controls:"M2 5h20v14H2zM5 9h.5M9 9h.5M13 9h.5M17 9h.5M5 12h.5M9 12h.5M13 12h.5M17 12h.5M8 15.3h8",visual:"M2 4h20v13H2zM12 17v3m-5 0h10",audio:"M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",stats:"M4 19V9m6 10V4m6 15v-7m5 7H2",exit:"M10 5H4v14h6m-1-7h12m-5 5 5-5-5-5",benchmark:"M4 18a10 10 0 1 1 16 0M12 14l5-6M4 13h2m12 0h2M12 6v1M6 8l1 1",close:"M5 5 19 19M19 5 5 19",full:"M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"},Or=s=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+_S[s]+'"/></svg>',yu={rules:"Game modes",visual:"Graphics",controls:"Controls",audio:"Audio",benchmark:"Benchmark",stats:"Statistics"},Mc={ffa:"Free-for-all",team:"Team arena",target:"Target challenge"},bS={ffa:"Every player scores individually. Reach the score limit first or lead when time runs out.",team:"You are on the blue team. Your side has one more player. Tags score for the whole team.",target:"Hit moving orbs within 2.7 seconds of each other for up to 5\xD7 points. Gold orbs score double. Beat your goal before time runs out."},rg={size:"Display",texture:"Materials",lighting:"Light and shadows",particles:"Effects and simulation",grain:"Camera processing",xSens:"Input",fov:"Body camera",reduced:"Accessibility"},wS={shoot:"Fire",aim:"Focus",reload:"Recharge",inspect:"Inspect",score:"Scoreboard",slot1:"Vela 9",slot2:"Kestrel",slot3:"Axis C",slot4:"Meridian",prev:"Previous",next:"Next"},Wo=(s,t)=>'<button class="primary" data-do="'+s+'">'+t+Or("arrow")+"</button>",vu=(s,t)=>'<button class="quiet" data-do="'+s+'">'+t+"</button>",og=(s,t,e)=>'<div class="segment">'+Object.entries(t).map(([n,i])=>"<button data-"+s+'="'+n+'" class="'+(String(e)===n?"selected":"")+'">'+i+"</button>").join("")+"</div>",_u=s=>'<div class="data">'+Object.entries(s).map(([t,e])=>"<div><span>"+t+"</span><strong>"+e+"</strong></div>").join("")+"</div>",lg=s=>Math.floor(s/60)+"m "+Math.floor(s%60)+"s",$f=s=>s.shots?Math.round(100*s.hits/s.shots)+"%":"\u2014",wu=s=>[Math.floor(s/60),s%60].map(t=>String(t).padStart(2,"0")).join(":"),Sc=s=>s.preset===0?4:s.preset===1?8:12,bu=re("menu"),Vi=re("panel"),ag=re("hud");function MS(s,t){let[e,n,i]=ls.visual[s]||ls.rules[s]||ls.controls[s]||ls.audio[s],r=t[s],o;if(n===!0)o='<input type="checkbox" '+(r?"checked":"")+">";else if(Pu(n))o='<div class="slider"><input type="range" min="'+n[0]+'" max="'+n[1]+'" step="'+n[2]+'" value="'+r+'"><output>'+r+"</output></div>";else{let a=Iu(s,n);o="<select>"+n.map((c,l)=>{let h=a==null?c:l+a;return'<option value="'+h+'" '+(r===h?"selected":"")+(s==="bots"&&c>Sc(t)?" disabled":"")+">"+(s==="duration"?lg(c):c)+"</option>"}).join("")+"</select>"}return(rg[s]?"<h2>"+rg[s]+"</h2>":"")+'<label class="row"><div>'+e+(i?"<small>"+i+"</small>":"")+"</div>"+o.replace(/<(input|select) /,'<$1 data-setting="'+s+'" ').replace("<select>",'<select data-setting="'+s+'">')+"</label>"}function Kf(s){return"<table><tr><th>Player</th><th>Points</th><th>Outs</th><th>Accuracy</th></tr>"+[...s.actors].sort((t,e)=>e.score-t.score||t.deaths-e.deaths).map(t=>'<tr class="'+(t.id?"":"me")+'"><td>'+(s.team?t.team?"B / ":"A / ":"")+t.name+"</td><td>"+t.score+"</td><td>"+t.deaths+"</td><td>"+$f(t)+"</td></tr>").join("")+"</table>"}var cg;function Jf(s){re("toast").textContent=s,clearTimeout(cg),cg=setTimeout(()=>{re("toast").textContent=""},3300)}var Mu=class{constructor(t){this.app=t,this.s=t.s,document.addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;t.audio.unlock(),t.audio.click();let{do:i,mode:r,tier:o,bind:a}=n.dataset;if(a){t.keys.binding=a,n.textContent="Press a key",n.classList.add("wait");return}if(r){this.s.mode=r,this.draw("rules"),t.store();return}if(o){Object.assign(this.draft,Vs(+o)),this.draw("visual");return}i in yu?this.draw(i):i==="close"?t.escape():i==="apply"?(Object.assign(this.s,this.draft),this.discard(),t.apply(),this.home()):i==="play"?t.start():i==="leave"?t.main():i==="run"?t.measure():i==="reset"?(this.s.bind={...Ti},this.draw("controls"),t.store()):i==="recommend"?(Object.assign(this.s,Vs(this.s.bench.tier)),t.apply(),this.home()):i==="full"&&(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>Jf("Full screen unavailable"))}),Vi.addEventListener("input",e=>{let n=e.target,i=n.dataset.setting;if(!i)return;let r=this.page==="visual"?this.draft:this.s;if(r[i]=n.type==="checkbox"?n.checked:isNaN(+n.value)?n.value:+n.value,n.type==="range"&&(n.nextElementSibling.textContent=n.value),this.page==="visual"&&i in Vs(3)&&(r.preset=-1,Vi.querySelector(".selected")?.classList.remove("selected")),this.page==="visual"){this.info();return}this.page==="audio"&&t.audio.sync(),i==="scaleUI"&&this.scale(),t.store()}),this.scale()}info(){let t=this.draft,e=Math.min(innerHeight*devicePixelRatio,t.size==="Native"?2160:t.size),n=Math.round(e*innerWidth/innerHeight),i=Math.min(t.scale*.01,Math.sqrt(96e5/(n*e)));re("spec").innerHTML="WebGL 2 \xB7 "+(this.app.caps.hdr?"HDR pipeline":"Standard range")+" \xB7 Display sync<br>Output "+n+" \xD7 "+Math.round(e)+" \xB7 Internal "+Math.round(n*i)+" \xD7 "+Math.round(e*i)+(t.dynamic?" maximum":"")}discard(){this.draft=null}scale(){document.documentElement.style.setProperty("--scale",this.s.scaleUI*.01)}home(){this.page="",this.hide(),bu.hidden=!1;let t=this.s,e=this.app.game,n=Object.keys(yu).filter(r=>!e||r!=="rules"&&r!=="benchmark"),i=e?"Paused":"Standby";bu.innerHTML='<div class="top"><i class="lamp"></i>CAM 01 <b>/</b> '+i+'<time id="now"></time><button data-do="full" title="Full screen" aria-label="Full screen">'+Or("full")+'</button></div><div class="stack"><div class="kicker"><span class="mark"></span>Bodycam arena</div><div class="word">RAWFRAME</div><nav>'+Wo("play",e?"Resume":"Play")+n.map(r=>'<button data-do="'+r+'">'+Or(r)+yu[r]+"</button>").join("")+(e?'<button data-do="leave">'+Or("exit")+"End match</button>":"")+'</nav></div><div class="foot"><a href="https://ptggergh.github.io/Gamez/">'+Or("back")+' Exit to Gamez</a></div><div class="place"><div>The Foundry</div><small>'+Mc[t.mode]+" <em>/</em> "+(t.mode==="target"?t.limit+" pts":Math.min(t.bots,Sc(t))+" AI")+" <em>/</em> "+wu(t.duration)+"</small></div>",this.tick()}tick(){re("now")&&(re("now").textContent=new Date().toTimeString().slice(0,8))}hide(){bu.hidden=ag.hidden=Vi.hidden=!0,Vi.className="",this.page=""}draw(t){this.page=t,Vi.hidden=!1,Vi.className="",bu.hidden=!0,ag.hidden=!0;let e=this.app,n=e.game,i=t==="visual"?this.draft??(this.draft={...this.s}):this.s,r=yu[t],o="",a=vu("close",Or("back")+" Back"),c=Wo("close","Done");if(t in ls){let l=Object.keys(ls[t]).filter(h=>h!=="mode"&&(i.mode!=="target"||!["bots","reaction","accuracy","respawn"].includes(h)));t==="rules"?(i.bots=Math.min(Sc(i),i.bots),o=og("mode",Mc,i.mode)+"<p>"+bS[i.mode]+"</p>",c=Wo("play","Play")):t==="visual"&&(o=og("tier",Xo,i.preset)+'<div id="spec">'+e.details()+"</div>",c=Wo("apply","Apply")),o+=l.map(h=>MS(h,i)).join(""),t==="visual"&&(o+="<p>Display sync follows the browser. Volumetric lighting needs shadows. Potato supports up to four bots, Low up to eight.</p>"),t==="controls"&&(a=vu("reset","Reset bindings"),o+="<h2>Key bindings</h2><p>Select an action, then press a key, mouse button or scroll the wheel. Assigning a key already in use swaps the two actions. Escape cancels.</p>"+Object.entries(Ti).map(([h])=>'<div class="row"><div>'+(wS[h]||h[0].toUpperCase()+h.slice(1))+'</div><button class="key" data-bind="'+h+'">'+Ho(i.bind[h])+"</button></div>").join("")+"<h2>Controller</h2><p>Left stick moves, right stick looks. Use the triggers to focus and fire, bumpers to cycle, A to jump, B to crouch, X to recharge and Y to inspect. Press the left stick to sprint, View for scores and Menu to pause.</p>")}else if(t==="benchmark"){c=Wo("run","Run benchmark");let l=i.bench;o='<p>A 12-second sweep of The Foundry at your current resolution and graphics settings. Keep this tab in focus. Dynamic scaling and the FPS cap are suspended during the test.</p><div id="spec">'+e.details()+"</div>",l&&(o+="<h2>Last run</h2>"+_u({"Mean FPS":l.fps,"1% low":l.low,"95th percentile":l.p95+" ms",Resolution:l.width+"\xD7"+l.height,"Est. GPU use":l.mb+" MB",Suggested:Xo[l.tier]})+"<p>Approximate resource use includes mesh, texture and render buffers. Performance during matches can vary with bot count.</p>",a=vu("recommend","Use "+Xo[l.tier]))}else if(t==="stats"){let l=i.stats;o="<h2>Completed matches</h2>"+_u({Matches:l.matches,Wins:l.wins,Time:lg(l.seconds),Tags:l.kills,Outs:l.deaths,Accuracy:$f(l)})+"<h2>Best personal scores</h2>"+_u({"Free-for-all":l.ffa,"Team arena":l.team,"Target challenge":l.target}),c=""}else t==="result"&&(r=n.result.title,a=vu("leave","Main menu"),c=Wo("play","Play again"),o="<p>"+Mc[i.mode]+" &nbsp; / &nbsp; "+n.result.reason+"</p>"+_u({Points:n.player.score,Accuracy:$f(n.player),Time:wu(Math.floor(n.time))})+(n.challenge?"":Kf(n)));Vi.innerHTML='<div role="dialog" aria-label="'+r+'" class="sheet"><header><h1>'+r+'</h1><button class="back" data-do="'+(t==="result"?"leave":"close")+'" aria-label="Close">'+Or("close")+'</button></header><div class="body">'+o+"</div><footer>"+a+c+"</footer></div>",t==="visual"&&this.info()}measuring(){this.hide(),Vi.hidden=!1,Vi.className="running",Vi.innerHTML='<div class="bench"><h1>Benchmark</h1><div class="line"><i></i></div><div class="meta">Keep this window active \xB7 Esc cancels</div></div>'}};function hg(s){let t=s.r,e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info");return{gpu:n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTexture:t.capabilities.maxTextureSize,aniso:t.capabilities.getMaxAnisotropy(),hdr:s.lens.hdr,parallel:!!e.getExtension("KHR_parallel_shader_compile")}}function SS({scene:s,r:t,lens:e,sun:n,probe:i}){let r=new Set,o=new Set;s.traverse(c=>{if(c.geometry&&r.add(c.geometry),c.material)for(let l of Array.isArray(c.material)?c.material:[c.material])for(let h of Object.values(l))h?.isTexture&&o.add(h)});let a=0;for(let c of r)for(let l of[...Object.values(c.attributes),c.index])a+=l?.array?.byteLength||0;for(let c of o)a+=(c.image?.width||0)*(c.image?.height||0)*4*(c.generateMipmaps?4/3:1);return a+=e.width*e.height*((e.hdr?8:4)*3.12+8),a+=e.width*e.height*e.main.samples*(e.hdr?24:16)+5400*108*4,a+=t.domElement.width*t.domElement.height*8,a+=n.shadow.map?.width**2*8||0,i&&(a+=i.width*i.height*16),Math.round(a/1048576)}var Qf=s=>Math.round(s*10)/10;function tp(s){let t=[...s].sort((i,r)=>i-r),e=i=>i.reduce((r,o)=>r+o,0)/i.length,n=1e3/e(t.slice(-Math.ceil(t.length*.01)));return{fps:Qf(1e3/e(t)),low:Qf(n),p95:Qf(t[Math.floor((t.length-1)*.95)])}}function ug(s,t){let e=tp(t),{width:n,height:i}=s.lens,r=s.s,o=SS(s),a=r.preset>=0?r.preset:r.geometry<2?1:r.geometry===2?3:4,c=Math.min(120,r.target),l=Math.min(e.fps/c,1350/(e.p95*c)),h=l<.35?-3:l<.62?-2:l<.83?-1:l>1.45&&e.low>c&&o<700?1:0,d=Math.min(5,Math.max(0,a+h-(o>1200?1:0)));return{...e,width:n,height:i,mb:o,tier:d,time:Date.now()}}var Us=(s,t)=>{let e=re(s);e.innerHTML!==t&&(e.innerHTML=t)},TS={shot:"Discharge",step:"Footsteps",land:"Landing",reload:"Recharging",swap:"Equipment change",hit:"Shield hit",kill:"Player out",spawn:"Respawn",target:"Orb collected"},Su=class{reset(){this.bearing=this.confirm=this.notice=this.caption=this.next=0,re("hud").hidden=!1,re("death").textContent="",re("board").hidden=!0,this.tip=5.8}event(t,e,n){let i=e.player,r=t.type,o=e.time;if(r==="hit"&&t.victim===i){let d=Math.atan2(t.actor.x-i.x,i.z-t.actor.z);this.angle=d,this.bearing=o+.72}if(t.actor===i&&((r==="hit"||r==="target")&&(this.confirm=o+.175,re("confirm").style.borderColor=t.shield?"#86eaff":"#fff"),(r==="kill"||r==="target"||t.broke)&&(this.notice=o+1.02,Us("notice",r==="kill"?"+1 &nbsp; "+t.victim.name:r==="target"?"+"+t.points+" &nbsp; "+(t.bonus?"Bonus":"Orb"):"Shield down"))),!n.subtitles)return;let a=t.actor===i||t.victim===i,c=Math.hypot(t.x-i.x,t.z-i.z);if(!a&&(c>14||this.caption>o+.5))return;let l=t.glass?"Glass break":r==="hit"&&!t.shield?"Hit":TS[r];if(!l||a&&r==="step")return;let h=Math.cos(i.yaw)*(t.x-i.x)-Math.sin(i.yaw)*(t.z-i.z);this.caption=o+.95,re("caption").textContent=l+(a?"":Math.abs(h)<1?" \xB7 nearby":h>0?" \xB7 right":" \xB7 left")}update(t,e,n){let i=t.player,r=t.time,o=wu(Math.ceil(Math.max(t.options.duration-r,0)));if(re("hud").classList.toggle("alt",e.teamColors),re("bearing").style.opacity=Math.max(0,Math.min(1,(this.bearing-r)*2)),re("bearing").style.transform="rotate("+((this.angle||0)+i.yaw)+"rad)",re("injury").style.opacity=i.hurt*(e.safe?.16:.75),re("confirm").style.opacity=+(r<this.confirm),re("notice").hidden=r>this.notice,re("caption").hidden=!e.subtitles||r>this.caption,re("aim").hidden=i.dead,re("dot").hidden=!e.cross,re("board").hidden=!n.held("score"),r<this.next)return;this.next=r+.067,re("board").hidden||Us("board","<div><h1>"+Mc[t.options.mode]+"</h1>"+Kf(t)+"</div>"),Us("where",t.map.room(i.x,i.y,i.z));let a=t.options.limit,c=t.team?"<b>A "+t.scores[0]+"</b> &nbsp; "+o+" &nbsp; <em>"+t.scores[1]+" B</em><span>First to "+a+"</span>":o+"<span>"+i.score+" / "+a+(t.challenge?" &nbsp; \xD7"+t.combo:" &nbsp; Lead "+t.leader.score)+"</span>";Us("score",c),Us("health",t.challenge?"<small>Best</small><strong>"+Math.max(i.score,e.stats.target)+"</strong>":"<strong><u>+</u>"+Math.ceil(i.hp)+" &nbsp;<span>\u25C7 "+Math.ceil(i.shield)+"</span></strong><small>"+(i.protection>0?"Protected":t.team?"Team A":"Health / Shield")+"</small>"),Us("kit","<strong>"+String(i.ammo).padStart(2,"0")+"</strong><span> / "+Uo[i.weapon].capacity+"</span><small>"+(i.reload?"Recharging "+Math.floor(i.reload*100)+"%":Uo[i.weapon].name)+"</small>"),Us("death",i.dead?"Reconnecting &nbsp; "+i.respawn.toFixed(1)+" s":"");let l=e.bind;Us("hint",n.fallback?"Click to capture mouse \xB7 Esc to pause":r<this.tip?(t.challenge?"Chain orbs \xB7 Amber scores double":t.team?"Team A \xB7 Tag the warm-colored team":Ho(l.inspect)+" Inspect \xB7 "+Ho(l.reload)+" Recharge \xB7 "+Ho(l.score)+" Scores")+" \xB7 Esc Pause":"")}};var cs=(s,t)=>{re("status").textContent=s,document.querySelector("#load i").style.width=t+"%"},Tu=()=>new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),ep=1/120,Tc=re("screen"),np=class{constructor(){this.s=hp(),this.hud=new Su,this.audio=new xu(this.s),this.ui=new Mu(this),this.keys=new mu(Tc,this.s,this),this.muzzle=new V,this.playing=!1,this.game=null,this.bench=null,this.instant=!0,this.frames=[],this.accum=0,this.pan=0,this.last=0,this.lastClock=0,this.next=0,this.frame=this.frame.bind(this)}async launch(){let t=this.studio=new Eh(Tc,this.s);this.caps=hg(t);let e=!1;try{e=!!localStorage.getItem("gamez.rawframe.1")}catch{}!e&&(!this.caps.hdr||/swiftshader|llvmpipe/i.test(this.caps.gpu))&&Object.assign(this.s,Vs(0),{size:540}),cs("Loading surfaces",8),await t.load(Um,r=>cs("Loading surfaces",8+50*r)),cs("Preparing the Foundry",67),await Tu(),this.actors=new uu(t.scene,t.cam),this.fx=new pu(t.scene),cs("Calibrating camera",81),await Tu();let n=new dc(t.map,{...this.s,bots:2});t.follow(n.player,.01,!0),this.actors.update(n,.016,this.s,t.motion),await t.warm(this.actors.view);let i=n.actors[1];Object.assign(i,{x:11,y:0,z:5.8,aim:.5,yaw:2.1});for(let r of[0,1,3,2]){n.player.weapon=i.weapon=r,n.player.kick=r===0?1:0,n.time+=.12,this.actors.update(n,.1,this.s,t.motion);for(let o of this.fx.all)o.mesh.visible=!0,o.mesh.count=1;t.render(.016,!0)}this.fx.reset(),this.actors.update(null,.016,this.s,t.motion),n.dispose(),t.hero(0),t.render(.02,!1),cs("Ready",100),await Promise.all([Tu(),document.fonts.ready]),re("load").hidden=!0,this.ui.home(),window.addEventListener("resize",()=>t.resize()),Tc.addEventListener("webglcontextlost",()=>{this.pause(),re("load").hidden=!1,cs("Graphics interrupted \xB7 Reload to reconnect",0)}),requestAnimationFrame(this.frame)}details(){let t=this.studio,e=this.caps;return"WebGL 2 \xB7 "+(e.hdr?"HDR pipeline":"Standard range")+" \xB7 "+e.aniso+"\xD7 max filtering<br>Output "+Tc.width+" \xD7 "+Tc.height+" \xB7 Internal "+t.lens.width+" \xD7 "+t.lens.height+" \xB7 Display sync"}store(){up(this.s)||Jf("Local saving unavailable")}async apply(){this.store(),this.compiling=!0,re("load").hidden=!1,cs("Applying graphics",53),await Tu();try{this.studio.apply(),cs("Preparing shaders",84),await this.studio.warm()}finally{this.compiling=!1,re("load").hidden=!0}this.game&&(this.game.options.physics=this.s.physics),this.last=0,this.frames=[]}bound(){this.store();let t=document.querySelector("#panel .body"),e=t.scrollTop;this.ui.draw("controls"),document.querySelector("#panel .body").scrollTop=e}start(){if(this.compiling||this.playing||this.bench)return;let t=this.s,e=this.studio;if(this.audio.unlock(),this.keys.lock(),this.ui.hide(),!this.game||this.game.ended){this.clearGame();let n=this.game=new dc(e.map,{...t,bots:Math.min(t.bots,Sc(t))},i=>this.event(i));this.hud.reset(),this.keys.sync(n.player),this.audio.listen(n,0),this.instant=!0,this.store()}this.last=0,this.next=0,this.playing=!0,this.accum=0,re("hud").hidden=!1,this.audio.sync(!0)}clearGame(){this.fx.reset(),this.actors.update(null,.01,this.s,this.studio.motion),this.game?.dispose(),this.game=null}main(){this.playing=!1,this.audio.sync(!1),this.keys.release(),this.clearGame(),this.ui.home()}pause(){if(this.bench){this.stopBench(!1);return}this.playing&&(this.playing=!1,this.keys.release(),this.audio.sync(!1),this.studio.motion.turnX=this.studio.motion.turnY=0,this.ui.home())}escape(){if(this.bench)return this.stopBench(!1);if(this.ui.page==="result")return this.main();this.ui.page?(this.ui.page==="visual"&&this.ui.discard(),this.store(),this.ui.home()):this.game&&!this.game.ended&&this.start()}event(t){let e=this.game,n=e.player;t.type==="spawn"&&t.actor===n&&(this.keys.sync(n),this.instant=!0);let i;t.type==="shot"&&(i=this.actors.muzzle(t.actor,this.muzzle),t.actor===n&&this.studio.pulse(i)),this.fx.event(t,e,this.s,i),this.audio.playEvent(t,e),this.hud.event(t,e,this.s)}finish(){let t=this.game,e=this.s.stats;this.playing=!1,this.keys.release(),this.audio.sync(!1),e.matches++,e.wins+=+t.result.won,e.seconds+=Math.floor(t.time);for(let n of["kills","deaths","shots","hits"])e[n]+=t.player[n];e[t.options.mode]=Math.max(e[t.options.mode],t.player.score),this.store(),this.ui.draw("result")}measure(){this.studio.apply(),this.bench={times:[],elapsed:0},this.ui.measuring(),this.last=this.next=0}stopBench(t){t&&(this.s.bench=ug(this.studio,this.bench.times),this.store()),this.bench=null,this.ui.draw("benchmark")}frame(t){if(requestAnimationFrame(this.frame),this.compiling||document.hidden){this.last=this.next=0;return}let e=this.s,n=this.studio,i=this.game,r=this.bench,o=r?0:typeof e.limitFPS=="number"?e.limitFPS:0,a=r?0:this.playing?o?1e3/o:0:1e3/Math.min(o||60,60);if(this.next>t+.75&&a)return;this.next=a?Math.max(this.next+a,t):0,a&&this.next===t&&(this.next+=a);let c=this.last?t-this.last:16.66;this.last=t;let l=Math.min(c*.001,.125);if(r)r.elapsed+=c,r.elapsed>1500&&r.times.push(c),n.hero(r.elapsed*.001,!0),document.querySelector(".bench i").style.width=Math.min(100,r.elapsed/135)+"%",r.elapsed>=13500&&r.times.length>1&&this.stopBench(!0);else if(this.playing){if(this.keys.pad(l),!this.playing)return;for(this.accum+=l;this.accum>=ep&&!i.ended;)i.step(ep,this.keys.input()),this.accum-=ep;n.follow(i.player,l,this.instant,this.accum,i.player.dead?i.player:this.keys),this.instant=!1,this.actors.update(i,l,e,n.motion),this.fx.update(i,l,e,n.cam),this.audio.listen(i,l),this.hud.update(i,e,this.keys),i.ended&&this.finish()}else i||(this.pan+=l,n.hero(this.pan));if(t-this.lastClock>480){this.lastClock=t,this.ui.tick();let h=tp(this.frames.length?this.frames:[c]);re("fps").textContent=e.overlay?Math.round(h.fps)+" FPS  /  "+(1e3/h.fps).toFixed(1)+" MS":"",this.frames=[]}this.frames.push(c),!r&&this.playing&&n.adapt(c),n.render(l,!!i&&!i.player.dead)}},ES=new np;ES.launch().catch(s=>{console.error(s),cs("Unable to start \xB7 Check WebGL 2 and reload",0);let t=document.createElement("a");t.href="../../",t.textContent="Exit to Gamez",re("status").after(t)});})();
