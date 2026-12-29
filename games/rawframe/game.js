(()=>{var Zo=["Potato","Low","Medium","High","Ultra","Cinematic"],In=["Off","Low","High","Ultra"],Ug={size:["Display height",["Native",540,720,900,1080,1440,2160],"Canvas height, capped to the display. Lower values save fill rate."],scale:["Internal resolution scale",[50,150,5],"Percent of output resolution. Strong impact on GPU time."],dynamic:["Dynamic resolution",!0,"Vary internal scale to keep the selected frame rate."],target:["Target FPS",[30,45,60,90,120,144],"Higher targets trade detail for speed when adaptive options are on."],limitFPS:["FPS limit",["Display",30,45,60,90,120,144],"Browser display sync is always active. A lower cap saves power."],upsample:["Upscaling",["Linear","Bicubic"],"Bicubic reconstruction takes more texture samples."],aa:["Anti-aliasing",!0,"Edge-aware smoothing. Moderate cost at high resolutions."],sharp:["Sharpening",[0,100,5],"Recover fine detail after resampling. Low cost."],texture:["Texture size",[256,512,1024],"Maximum scanned surface resolution. Affects GPU memory."],aniso:["Anisotropy",[1,2,4,8,16],"Cleaner surfaces at grazing angles. Increases texture bandwidth."],geometry:["Geometry quality",In,"Distant mesh complexity."],relief:["Parallax occlusion",In,"Depth on brick, plaster, gravel, wood, tiles and metal. High and Ultra trace shadows across the surface."],detail:["Environmental detail",In,"Distance and density of small set dressing. Affects draw calls."],tracing:["Ray-traced lighting",In,"Trace rays against static arena surfaces for diffuse bounce and contact shadows. High GPU cost."],lighting:["Lighting",In,"Local lights, flashes and sky illumination. Affects shading cost."],shadows:["Shadow quality",In,"Filter softness and refresh frequency. High cost."],sizeShadow:["Shadow resolution",[512,1024,2048,4096],"Larger shadow maps sharpen edges and increase memory use."],shadowDistance:["Shadow distance",[14,42,2],"Shadow coverage in metres. Short distances give sharper nearby detail."],autoShadow:["Adaptive shadows",!0,"Lower shadow resolution under sustained GPU load."],ao:["Ambient occlusion",In,"Depth-based contact shading. Higher levels take more samples."],reflections:["Reflections",In,"Room capture probes, then screen-space floor rays on High and Ultra."],volume:["Volumetric lighting",In,"Light scattering sampled from sun visibility. High GPU cost."],particles:["Particles",In,"Dust, sparks and fragments per hit. CPU and GPU cost."],decals:["Impact marks",In,"Bounds the number of persistent marks. Small GPU cost."],debris:["Debris limit",[0,240,10],"Maximum moving chips and fragments. CPU cost."],physics:["Physics quality",In.slice(1),"Solver quality for loose props. High settings cost CPU time."],animation:["Animation quality",In.slice(1),"Distant animation frequency. Higher values cost CPU time."],grain:["Film grain",[0,100,5],"Time-varying sensor noise. Low cost."],chroma:["Color fringing",[0,100,5],"RGB separation near the border. Low cost."],distortion:["Lens distortion",[0,100,5],"Wide-angle barrel curve. Low cost."],vignette:["Lens shading",[0,100,5],"Darken the edges of the lens. Low cost."],blur:["Motion blur",[0,100,5],"Optional edge blur during turns. Stops with the mouse. Moderate GPU cost."],dof:["Depth of field",[0,100,5],"Focus on the center distance. Moderate GPU cost."],bloom:["Bloom",[0,100,5],"Glow from bright windows and lamps. Moderate GPU cost."],adaptation:["Exposure adaptation",!0,"Meter the scene and adjust gradually. Low GPU cost."],exposure:["Exposure",[50,165,5],"Sensor brightness. No performance cost."],grade:["Color grading",[0,100,5],"Restrained contrast and cooler shadows. Low cost."],tone:["Tone curve",["Neutral","Filmic","ACES"],"Highlight roll-off. Low cost."],simpleGear:["Weapon compatibility mode",!0,"Draw the gun and gloves directly on screen with simpler lighting. Use this if they disappear."],overlay:["FPS and frame time",!0,"Show a small rolling performance readout."]},Og={xSens:["Horizontal sensitivity",[10,250,5]],ySens:["Vertical sensitivity",[10,250,5]],padDead:["Gamepad dead zone",[0,40,1]],invert:["Invert Y",!0],runToggle:["Toggle sprint",!0],duckToggle:["Toggle crouch",!0],fov:["Vertical field of view",[54,94,1]],bob:["Walking motion",[0,100,5]],sway:["Equipment sway",[0,100,5]],roll:["Camera rotation",[0,100,5]],stabilizer:["Stabilization",[0,100,5]],reduced:["Reduce camera motion",!0,"Damp bob, sway, roll, lens distortion and motion blur without changing your sliders."],safe:["Reduce flashes",!0],teamColors:["High-contrast teams",!0],subtitles:["Sound captions",!0],scaleUI:["HUD scale",[75,145,5]],cross:["Center dot",!0]},Nu=Object.fromEntries(["master","equipment","footsteps","ambience","music","interface"].map(s=>[s,[s[0].toUpperCase()+s.slice(1),[0,100,5]]]));Nu.compression=["Headphone compression",!0,"Tame loud peaks and bring out quiet sounds."];Nu.hrtf=["HRTF spatialization",!0,"Use a headphone spatial model for positional sounds."];var kg={mode:["Mode",["ffa","team","target"]],bots:["AI players",[2,4,6,8,12]],difficulty:["Difficulty",["Beginner","Casual","Normal","Advanced","Expert"]],duration:["Time limit",[60,120,180,300,480,600]],limit:["Score limit",[5,150,5]],respawn:["Respawn delay",[1,8,1]],reaction:["Bot reaction time",[50,150,5]],accuracy:["Bot accuracy",[50,150,5]]},hs={rules:kg,visual:Ug,controls:Og,audio:Nu},Ai={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",crouch:"KeyC",shoot:"Mouse0",aim:"Mouse2",reload:"KeyR",inspect:"KeyF",next:"WheelDown",prev:"WheelUp",slot1:"Digit1",slot2:"Digit2",slot3:"Digit3",slot4:"Digit4",score:"Tab",pause:"KeyP"},zu=(s,t)=>["difficulty","physics","animation"].includes(s)?1:t===In?0:null,Bu=s=>Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&s[2]<s[1],Nc={scale:[65,75,85,100,110,125],texture:[256,512,512,1024,1024,1024],aniso:[1,2,4,8,12,16],relief:[0,0,1,2,3,3],tracing:[0,0,0,1,2,3],geometry:[0,1,2,2,3,3],detail:[0,1,2,3,3,3],lighting:[0,1,2,3,3,3],shadows:[0,1,1,2,3,3],sizeShadow:[512,1024,2048,2048,4096,4096],shadowDistance:[18,22,28,34,36,40],ao:[0,0,1,2,3,3],reflections:[0,1,1,2,3,3],volume:[0,0,0,1,2,3],particles:[1,1,2,2,3,3],decals:[1,1,2,2,3,3],debris:[10,20,50,90,150,240],physics:[1,1,2,2,3,3],animation:[1,1,2,3,3,3],aa:[!1,!0,!0,!0,!0,!0],blur:[0,0,0,0,0,0],dof:[0,0,0,0,10,15],bloom:[0,0,15,25,30,35],sharp:[40,35,30,20,15,15],upsample:["Linear","Linear","Bicubic","Bicubic","Bicubic","Bicubic"]};Nc.aniso[4]=16;function Hs(s){let t={preset:s,dynamic:s<4,autoShadow:s<4};for(let e in Nc)t[e]=Nc[e][s];return t}var Vg={...Hs(3),size:"Native",target:60,limitFPS:"Display",overlay:!1,simpleGear:!1,adaptation:!0,exposure:100,grade:45,tone:"Filmic",grain:15,chroma:40,distortion:60,vignette:70,xSens:90,ySens:85,padDead:15,runToggle:!1,duckToggle:!1,invert:!1,reduced:!1,safe:!1,teamColors:!1,subtitles:!1,fov:74,bob:50,sway:65,roll:50,stabilizer:45,scaleUI:100,cross:!0,master:72,equipment:78,footsteps:80,ambience:55,music:50,interface:61,compression:!0,hrtf:!0,mode:"ffa",bots:6,difficulty:3,duration:180,limit:20,respawn:3,reaction:100,accuracy:100},xp="gamez.rawframe.1";function yp(){let s={...Vg,bind:{...Ai},stats:{matches:0,wins:0,kills:0,deaths:0,shots:0,hits:0,ffa:0,team:0,target:0,seconds:0},bench:null};try{let t=JSON.parse(localStorage.getItem(xp));if(t?.version!==1)return s;for(let n of Object.values(hs))for(let[i,[,r]]of Object.entries(n)){let o=t[i],a=zu(i,r);(r===!0?typeof o=="boolean":Bu(r)?Number.isFinite(o)&&o>=r[0]&&o<=r[1]:a!=null?Number.isInteger(o)&&o>=a&&o<a+r.length:r.includes(o))&&(s[i]=o)}Number.isInteger(t.preset)&&t.preset>=-1&&t.preset<6&&(s.preset=t.preset);let e=s.preset<0?[0,1,3,4][s.geometry]:s.preset;for(let n of["relief","tracing"])Number.isInteger(t[n])||(s[n]=Nc[n][e]);t.lensRev!==2&&[10,15,20].includes(s.blur)&&(s.blur=0),t.bind&&Object.keys(t.bind).length===Object.keys(Ai).length&&Object.keys(Ai).every(n=>typeof t.bind[n]=="string"&&t.bind[n]!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(t.bind[n]))&&new Set(Object.values(t.bind)).size===Object.keys(Ai).length&&(s.bind=t.bind);for(let n of Object.keys(s.stats))Number.isFinite(t.stats?.[n])&&t.stats[n]>=0&&(s.stats[n]=t.stats[n]);t.bench&&["fps","low","p95","mb","width","height","tier","time"].every(n=>Number.isFinite(t.bench[n]))&&Zo[t.bench.tier]&&(s.bench=t.bench)}catch{}return s}function vp(s){try{return localStorage.setItem(xp,JSON.stringify({...s,version:1,lensRev:2})),!0}catch{return!1}}var Qp=0,Sd=1,t0=2;var Td=0,Ha=1,Ga=2,Pi=3,Ki=0,_n=1,ln=2,Qi=0,js=1,Wa=2,Ad=3,Ed=4,e0=5,vs=100,n0=101,i0=102,s0=103,r0=104,o0=200,a0=201,c0=202,l0=203,ol=204,al=205,h0=206,u0=207,d0=208,f0=209,p0=210,m0=211,g0=212,x0=213,y0=214,Pl=0,Ll=1,Fl=2,Zs=3,Dl=4,Nl=5,zl=6,Bl=7,Ul=0,v0=1,_0=2,ts=0,b0=1,w0=2,M0=3,S0=4,T0=5,A0=6,E0=7,dd="attached",C0="detached",Cd=300,or=301,ar=302,Ol=303,kl=304,qa=306,Ci=1e3,ys=1001,cl=1002,Pn=1003,R0=1004;var Xa=1005;var xn=1006,Vl=1007;var ti=1008;var bn=1009,Rd=1010,Id=1011,vo=1012,Hl=1013,pi=1014,hn=1015,Li=1016,Gl=1017,Wl=1018,_o=1020,Pd=35902,Ld=35899,Fd=1021,Dd=1022,qe=1023,io=1026,bo=1027,ql=1028,Xl=1029,Nd=1030,Yl=1031;var jl=1033,Ya=33776,ja=33777,Za=33778,$a=33779,Zl=35840,$l=35841,Kl=35842,Jl=35843,Ql=36196,th=37492,eh=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,xh=36494,yh=36495,vh=36283,_h=36284,bh=36285,wh=36286;var ca=2300,ll=2301,rl=2302,fd=2400,pd=2401,md=2402;var I0=3200,P0=3201;var Ka=0,L0=1,mi="",xe="srgb",$s="srgb-linear",la="linear",pe="srgb";var Ys=7680;var gd=519,F0=512,D0=513,N0=514,zd=515,z0=516,B0=517,U0=518,O0=519,xd=35044,Ja=35048;var Bd="300 es",hi=2e3,ha=2001;var Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,sa=Math.PI/180,so=180/Math.PI;function Ss(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Ud(s,t){return(s%t+t)%t}function Hg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Gg(s,t,e){return s!==t?(e-s)/(t-s):0}function ra(s,t,e){return(1-e)*s+e*t}function Wg(s,t,e,n){return ra(s,t,1-Math.exp(-e*n))}function qg(s,t=1){return t-Math.abs(Ud(s,t*2)-t)}function Xg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Yg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function jg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Zg(s,t){return s+Math.random()*(t-s)}function $g(s){return s*(.5-Math.random())}function Kg(s){s!==void 0&&(_p=s);let t=_p+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(s){return s*sa}function Qg(s){return s*so}function tx(s){return(s&s-1)===0&&s!==0}function ex(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function nx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ix(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function eo(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Qa={DEG2RAD:sa,RAD2DEG:so,generateUUID:Ss,clamp:ne,euclideanModulo:Ud,mapLinear:Hg,inverseLerp:Gg,lerp:ra,damp:Wg,pingpong:qg,smoothstep:Xg,smootherstep:Yg,randInt:jg,randFloat:Zg,randFloatSpread:$g,seededRandom:Kg,degToRad:Jg,radToDeg:Qg,isPowerOfTwo:tx,ceilPowerOfTwo:ex,floorPowerOfTwo:nx,setQuaternionFromProperEuler:ix,normalize:gn,denormalize:eo},yt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==p){let g=1-a,m=c*u+l*f+h*p+d*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),y=Math.atan2(A,m*v);g=Math.sin(g*y)/A,a=Math.sin(a*y)/A}let w=a*v;if(c=c*g+u*w,l=l*g+f*w,h=h*g+p*w,d=d*g+x*w,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uu.copy(this).projectOnVector(t),this.sub(Uu)}reflect(t){return this.sub(Uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uu=new V,bp=new cn,Jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],_=i[4],w=i[7],A=i[2],y=i[5],b=i[8];return r[0]=o*x+a*v+c*A,r[3]=o*g+a*_+c*y,r[6]=o*m+a*w+c*b,r[1]=l*x+h*v+d*A,r[4]=l*g+h*_+d*y,r[7]=l*m+h*w+d*b,r[2]=u*x+f*v+p*A,r[5]=u*g+f*_+p*y,r[8]=u*m+f*w+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ou.makeScale(t,e)),this}rotate(t){return this.premultiply(Ou.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new Jt;function Od(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ua(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function k0(){let s=ua("canvas");return s.style.display="block",s}var wp={};function ro(s){s in wp||(wp[s]=!0,console.warn(s))}function V0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mp=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sx(){let s={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=no(i.r),i.g=no(i.g),i.b=no(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?la:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$s]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),s}var oe=sx();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function no(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hr,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=ua("canvas")),Hr.width=t.width,Hr.height=t.height;let i=Hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rx=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ku(i[o].image)):r.push(ku(i[o]))}else r=ku(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ox=0,Vu=new V,Ge=class s extends Ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ys,i=ys,r=xn,o=ti,a=qe,c=bn,l=s.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ss(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Cd;Ge.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,w=(f+1)/2,A=(m+1)/2,y=(h+u)/4,b=(d+x)/4,M=(p+g)/4;return _>w&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=y/n,r=b/n):w>A?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=y/i,r=M/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=b/r,i=M/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Ge(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(t.matrixWorld),this.union(zc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($o),Bc.subVectors(this.max,$o),Gr.subVectors(t.a,$o),Wr.subVectors(t.b,$o),qr.subVectors(t.c,$o),us.subVectors(Wr,Gr),ds.subVectors(qr,Wr),Gs.subVectors(Gr,qr);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Gs.z,Gs.y,us.z,0,-us.x,ds.z,0,-ds.x,Gs.z,0,-Gs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Gs.y,Gs.x,0];return!Hu(e,Gr,Wr,qr,Bc)||(e=[1,0,0,0,1,0,0,0,1],!Hu(e,Gr,Wr,qr,Bc))?!1:(Uc.crossVectors(us,ds),e=[Uc.x,Uc.y,Uc.z],Hu(e,Gr,Wr,qr,Bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new V,new V,new V,new V,new V,new V,new V,new V],ai=new V,zc=new ui,Gr=new V,Wr=new V,qr=new V,us=new V,ds=new V,Gs=new V,$o=new V,Bc=new V,Uc=new V,Ws=new V;function Hu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ws.fromArray(s,r);let a=i.x*Math.abs(Ws.x)+i.y*Math.abs(Ws.y)+i.z*Math.abs(Ws.z),c=t.dot(Ws),l=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ax=new ui,Ko=new V,Gu=new V,Qn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ax.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);let e=Ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ko,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(Gu)),this.expandByPoint(Ko.copy(t.center).sub(Gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new V,Wu=new V,Oc=new V,fs=new V,qu=new V,kc=new V,Xu=new V,fa=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wu.copy(t).add(e).multiplyScalar(.5),Oc.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(Wu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oc),a=fs.dot(this.direction),c=-fs.dot(Oc),l=fs.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Wu).addScaledVector(Oc,u),f}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,r){qu.subVectors(e,t),kc.subVectors(n,t),Xu.crossVectors(qu,kc);let o=this.direction.dot(Xu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);let c=a*this.direction.dot(kc.crossVectors(fs,kc));if(c<0)return null;let l=a*this.direction.dot(qu.cross(fs));if(l<0||c+l>o)return null;let h=-a*fs.dot(Xu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,lx)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ps.crossVectors(n,Bn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ps.crossVectors(n,Bn)),ps.normalize(),Vc.crossVectors(Bn,ps),i[0]=ps.x,i[4]=Vc.x,i[8]=Bn.x,i[1]=ps.y,i[5]=Vc.y,i[9]=Bn.y,i[2]=ps.z,i[6]=Vc.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],w=n[11],A=n[15],y=i[0],b=i[4],M=i[8],T=i[12],S=i[1],E=i[5],I=i[9],C=i[13],z=i[2],N=i[6],L=i[10],G=i[14],F=i[3],k=i[7],X=i[11],j=i[15];return r[0]=o*y+a*S+c*z+l*F,r[4]=o*b+a*E+c*N+l*k,r[8]=o*M+a*I+c*L+l*X,r[12]=o*T+a*C+c*G+l*j,r[1]=h*y+d*S+u*z+f*F,r[5]=h*b+d*E+u*N+f*k,r[9]=h*M+d*I+u*L+f*X,r[13]=h*T+d*C+u*G+f*j,r[2]=p*y+x*S+g*z+m*F,r[6]=p*b+x*E+g*N+m*k,r[10]=p*M+x*I+g*L+m*X,r[14]=p*T+x*C+g*G+m*j,r[3]=v*y+_*S+w*z+A*F,r[7]=v*b+_*E+w*N+A*k,r[11]=v*M+_*I+w*L+A*X,r[15]=v*T+_*C+w*G+A*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=d*g*l-x*u*l+x*c*f-a*g*f-d*c*m+a*u*m,_=p*u*l-h*g*l-p*c*f+o*g*f+h*c*m-o*u*m,w=h*x*l-p*d*l+p*a*f-o*x*f-h*a*m+o*d*m,A=p*d*c-h*x*c-p*a*u+o*x*u+h*a*g-o*d*g,y=e*v+n*_+i*w+r*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=v*b,t[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*m-n*u*m)*b,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*b,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*b,t[4]=_*b,t[5]=(h*g*r-p*u*r+p*i*f-e*g*f-h*i*m+e*u*m)*b,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*b,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*b,t[8]=w*b,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*b,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*b,t[12]=A*b,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*g+e*d*g)*b,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*b,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,v=c*l,_=c*h,w=c*d,A=n.x,y=n.y,b=n.z;return i[0]=(1-(x+m))*A,i[1]=(f+w)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(f-w)*y,i[5]=(1-(u+m))*y,i[6]=(g+v)*y,i[7]=0,i[8]=(p+_)*b,i[9]=(g-v)*b,i[10]=(1-(u+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Xr.set(i[0],i[1],i[2]).length(),o=Xr.set(i[4],i[5],i[6]).length(),a=Xr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ci.copy(this);let l=1/r,h=1/o,d=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=hi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=hi,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===hi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ha)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xr=new V,ci=new ie,cx=new V(0,0,0),lx=new V(1,1,1),ps=new V,Vc=new V,Bn=new V,Tp=new ie,Ap=new cn,Je=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,Ep=new V,Yr=new cn,Yi=new ie,Hc=new V,Jo=new V,ux=new V,dx=new cn,Cp=new V(1,0,0),Rp=new V(0,1,0),Ip=new V(0,0,1),Pp={type:"added"},fx={type:"removed"},jr={type:"childadded",child:null},Yu={type:"childremoved",child:null},We=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new Je,n=new cn,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Jt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(Cp,t)}rotateY(t){return this.rotateOnAxis(Rp,t)}rotateZ(t){return this.rotateOnAxis(Ip,t)}translateOnAxis(t,e){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cp,t)}translateY(t){return this.translateOnAxis(Rp,t)}translateZ(t){return this.translateOnAxis(Ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hc.copy(t):Hc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Jo,Hc,this.up):Yi.lookAt(Hc,Jo,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),Yr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pp),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),Yu.child=t,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pp),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new V(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new V,ji=new V,ju=new V,Zi=new V,Zr=new V,$r=new V,Lp=new V,Zu=new V,$u=new V,Ku=new V,Ju=new ce,Qu=new ce,td=new ce,xs=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),li.subVectors(t,e),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){li.subVectors(i,e),ji.subVectors(n,e),ju.subVectors(t,e);let o=li.dot(li),a=li.dot(ji),c=li.dot(ju),l=ji.dot(ji),h=ji.dot(ju),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ju.setScalar(0),Qu.setScalar(0),td.setScalar(0),Ju.fromBufferAttribute(t,e),Qu.fromBufferAttribute(t,n),td.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector(Qu,r.y),o.addScaledVector(td,r.z),o}static isFrontFacing(t,e,n,i){return li.subVectors(n,e),ji.subVectors(t,e),li.cross(ji).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),li.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Zr.subVectors(i,n),$r.subVectors(r,n),Zu.subVectors(t,n);let c=Zr.dot(Zu),l=$r.dot(Zu);if(c<=0&&l<=0)return e.copy(n);$u.subVectors(t,i);let h=Zr.dot($u),d=$r.dot($u);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zr,o);Ku.subVectors(t,r);let f=Zr.dot(Ku),p=$r.dot(Ku);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector($r,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Lp.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Lp,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Zr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function ed(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Ud(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ed(o,r,t+1/3),this.g=ed(o,r,t),this.b=ed(o,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=H0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return oe.workingToColorSpace(an.copy(this),t),Math.round(ne(an.r*255,0,255))*65536+Math.round(ne(an.g*255,0,255))*256+Math.round(ne(an.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(an.copy(this),e);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=xe){oe.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,i=an.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(Gc);let n=ra(ms.h,Gc.h,e),i=ra(ms.s,Gc.s,e),r=ra(ms.l,Gc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Xt;Xt.NAMES=H0;var px=0,Ri=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=js,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},On=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new V,Wc=new yt,mx=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=eo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=eo(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=eo(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=eo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=eo(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xd&&(t.usage=this.usage),t}};var ma=class extends nn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Ks=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ga=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},gx=0,$n=new ie,nd=new We,Kr=new V,Un=new ui,Qo=new ui,Ke=new V,Ae=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?ga:Ks)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return nd.lookAt(t),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Un.min,Qo.min),Un.expandByPoint(Ke),Ke.addVectors(Un.max,Qo.max),Un.expandByPoint(Ke)):(Un.expandByPoint(Qo.min),Un.expandByPoint(Qo.max))}Un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(Kr.fromBufferAttribute(t,l),Ke.add(Kr)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new V,c[M]=new V;let l=new V,h=new V,d=new V,u=new yt,f=new yt,p=new yt,x=new V,g=new V;function m(M,T,S){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,M),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),p.sub(u);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[M].add(x),a[T].add(x),a[S].add(x),c[M].add(g),c[T].add(g),c[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,T=v.length;M<T;++M){let S=v[M],E=S.start,I=S.count;for(let C=E,z=E+I;C<z;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new V,w=new V,A=new V,y=new V;function b(M){A.fromBufferAttribute(i,M),y.copy(A);let T=a[M];_.copy(T),_.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(y,T);let E=w.dot(c[M])<0?-1:1;o.setXYZW(M,_.x,_.y,_.z,E)}for(let M=0,T=v.length;M<T;++M){let S=v[M],E=S.start,I=S.count;for(let C=E,z=E+I;C<z;C+=3)b(t.getX(C+0)),b(t.getX(C+1)),b(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,d=new V;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new ie,qs=new fa,qc=new Qn,Dp=new V,Xc=new V,Yc=new V,jc=new V,id=new V,Zc=new V,Np=new V,$c=new V,Fe=class extends We{constructor(t=new Ae,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Zc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(id.fromBufferAttribute(d,t),o?Zc.addScaledVector(id,h):Zc.addScaledVector(id.sub(e),h))}e.add(Zc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(qc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(qc,Dp)===null||qs.origin.distanceToSquared(Dp)>(t.far-t.near)**2))&&(Fp.copy(r).invert(),qs.copy(t.ray).applyMatrix4(Fp),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,A=_;w<A;w+=3){let y=a.getX(w),b=a.getX(w+1),M=a.getX(w+2);i=Kc(this,m,t,n,l,h,d,y,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),w=a.getX(g+2);i=Kc(this,o,t,n,l,h,d,v,_,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,A=_;w<A;w+=3){let y=w,b=w+1,M=w+2;i=Kc(this,m,t,n,l,h,d,y,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,w=g+2;i=Kc(this,o,t,n,l,h,d,v,_,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function xx(s,t,e,n,i,r,o,a){let c;if(t.side===_n?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ki,a),c===null)return null;$c.copy(a),$c.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo($c);return l<e.near||l>e.far?null:{distance:l,point:$c.clone(),object:s}}function Kc(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Xc),s.getVertexPosition(c,Yc),s.getVertexPosition(l,jc);let h=xx(s,t,e,n,Xc,Yc,jc,Np);if(h){let d=new V;xs.getBarycoord(Np,Xc,Yc,jc,d),i&&(h.uv=xs.getInterpolatedAttribute(i,a,c,l,d,new yt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,c,l,d,new yt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};xs.getNormal(Xc,Yc,jc,u.normal),h.face=u,h.barycoord=d}return h}var Ii=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function p(x,g,m,v,_,w,A,y,b,M,T){let S=w/b,E=A/M,I=w/2,C=A/2,z=y/2,N=b+1,L=M+1,G=0,F=0,k=new V;for(let X=0;X<L;X++){let j=X*E-C;for(let Z=0;Z<N;Z++){let Q=Z*S-I;k[x]=Q*v,k[g]=j*_,k[m]=z,l.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=y>0?1:-1,h.push(k.x,k.y,k.z),d.push(Z/b),d.push(1-X/M),G+=1}}for(let X=0;X<M;X++)for(let j=0;j<b;j++){let Z=u+j+N*X,Q=u+j+N*(X+1),ut=u+(j+1)+N*(X+1),W=u+(j+1)+N*X;c.push(Z,Q,W),c.push(Q,ut,W),F+=6}a.addGroup(f,F,T),f+=F,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function un(s){let t={};for(let e=0;e<s.length;e++){let n=cr(s[e]);for(let i in n)t[i]=n[i]}return t}function yx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var G0={clone:cr,merge:un},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xa=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new V,zp=new yt,Bp=new yt,en=class extends xa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,zp,Bp),e.subVectors(Bp,zp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jr=-90,Qr=1,co=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Jr,Qr,t,e);i.layers=this.layers,this.add(i);let r=new en(Jr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new en(Jr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new en(Jr,Qr,t,e);a.layers=this.layers,this.add(a);let c=new en(Jr,Qr,t,e);c.layers=this.layers,this.add(c);let l=new en(Jr,Qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ya=class extends Ge{constructor(t=[],e=or,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ya(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Qi});r.uniforms.tEquirect.value=e;let o=new Fe(i,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=xn),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ue=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},va=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _a=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Up=new V,Op=new ce,kp=new ce,wx=new V,Vp=new ie,Jc=new V,sd=new Qn,Hp=new ie,rd=new fa,ba=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dd,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jc),this.boundingBox.expandByPoint(Jc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Jc),this.boundingSphere.expandByPoint(Jc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(i),t.ray.intersectsSphere(sd)!==!1&&(Hp.copy(i).invert(),rd.copy(t.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Op.fromBufferAttribute(i.attributes.skinIndex,t),kp.fromBufferAttribute(i.attributes.skinWeight,t),Up.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=kp.getComponent(r);if(o!==0){let a=Op.getComponent(r);Vp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(wx.copy(Up).applyMatrix4(Vp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},uo=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Ge{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Pn,h=Pn,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new ie,Mx=new ie,wa=class s{constructor(t=[],e=[]){this.uuid=Ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Mx;Gp.multiplyMatrices(a,e[r]),Gp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new di(e,t,t,qe,hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Js=class extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},to=new ie,Wp=new ie,Qc=[],qp=new ui,Sx=new ie,ta=new Fe,ea=new Qn,Ma=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),qp.copy(t.boundingBox).applyMatrix4(to),this.boundingBox.union(qp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),ea.copy(t.boundingSphere).applyMatrix4(to),this.boundingSphere.union(ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),t.ray.intersectsSphere(ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,to),Wp.multiplyMatrices(n,to),ta.matrixWorld=Wp,ta.raycast(t,Qc);for(let o=0,a=Qc.length;o<a;o++){let c=Qc[o];c.instanceId=r,c.object=this,e.push(c)}Qc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(i*this.count),i,this.count,ql,hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},od=new V,Tx=new V,Ax=new Jt,Ei=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=od.subVectors(n,e).cross(Tx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(od),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ax.getNormalMatrix(t),i=this.coplanarPoint(od).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Qn,Ex=new yt(.5,.5),tl=new V,fo=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],w=r[14],A=r[15];if(i[0].setComponents(l-o,f-h,m-p,A-v).normalize(),i[1].setComponents(l+o,f+h,m+p,A+v).normalize(),i[2].setComponents(l+a,f+d,m+x,A+_).normalize(),i[3].setComponents(l-a,f-d,m-x,A-_).normalize(),n)i[4].setComponents(c,u,g,w).normalize(),i[5].setComponents(l-c,f-u,m-g,A-w).normalize();else if(i[4].setComponents(l-c,f-u,m-g,A-w).normalize(),e===hi)i[5].setComponents(l+c,f+u,m+g,A+w).normalize();else if(e===ha)i[5].setComponents(c,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Ex.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(tl.x=i.normal.x>0?t.max.x:t.min.x,tl.y=i.normal.y>0?t.max.y:t.min.y,tl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends Ge{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends Ge{constructor(t,e,n=pi,i,r,o,a=Pn,c=Pn,l,h=io,d=1){if(h!==io&&h!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sa=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ta=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function v(){let w=new V,A=new V,y=0,b=(e-t)/n;for(let M=0;M<=r;M++){let T=[],S=M/r,E=S*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,z=C*c+a,N=Math.sin(z),L=Math.cos(z);A.x=E*N,A.y=-S*n+g,A.z=E*L,d.push(A.x,A.y,A.z),w.set(N,b,L).normalize(),u.push(w.x,w.y,w.z),f.push(C,1-S),T.push(p++)}x.push(T)}for(let M=0;M<i;M++)for(let T=0;T<r;T++){let S=x[T][M],E=x[T+1][M],I=x[T+1][M+1],C=x[T][M+1];(t>0||T!==0)&&(h.push(S,E,C),y+=3),(e>0||T!==r-1)&&(h.push(E,I,C),y+=3)}l.addGroup(m,y,0),m+=y}function _(w){let A=p,y=new yt,b=new V,M=0,T=w===!0?t:e,S=w===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),p++;let E=p;for(let I=0;I<=i;I++){let z=I/i*c+a,N=Math.cos(z),L=Math.sin(z);b.x=T*L,b.y=g*S,b.z=T*N,d.push(b.x,b.y,b.z),u.push(0,S,0),y.x=N*.5+.5,y.y=L*.5*S+.5,f.push(y.x,y.y),p++}for(let I=0;I<i;I++){let C=A+I,z=E+I;w===!0?h.push(z,z+1,C):h.push(z+1,z,C),M+=3}l.addGroup(m,M,w===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dl=class s extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new V,w=new V,A=new V;for(let y=0;y<e.length;y+=3)f(e[y+0],_),f(e[y+1],w),f(e[y+2],A),c(_,w,A,v)}function c(v,_,w,A){let y=A+1,b=[];for(let M=0;M<=y;M++){b[M]=[];let T=v.clone().lerp(w,M/y),S=_.clone().lerp(w,M/y),E=y-M;for(let I=0;I<=E;I++)I===0&&M===y?b[M][I]=T:b[M][I]=T.clone().lerp(S,I/E)}for(let M=0;M<y;M++)for(let T=0;T<2*(y-M)-1;T++){let S=Math.floor(T/2);T%2===0?(u(b[M][S+1]),u(b[M+1][S]),u(b[M][S])):(u(b[M][S+1]),u(b[M+1][S+1]),u(b[M+1][S]))}}function l(v){let _=new V;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(v),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function h(){let v=new V;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let w=g(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(w,1-A)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],w=o[v+2],A=o[v+4],y=Math.max(_,w,A),b=Math.min(_,w,A);y>.9&&b<.1&&(_<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let w=v*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function p(){let v=new V,_=new V,w=new V,A=new V,y=new yt,b=new yt,M=new yt;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),y.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),M.set(o[S+4],o[S+5]),A.copy(v).add(_).add(w).divideScalar(3);let E=g(A);x(y,S+0,v,E),x(b,S+2,_,E),x(M,S+4,w,E)}}function x(v,_,w,A){A<0&&v.x===1&&(o[_]=v.x-1),w.x===0&&w.z===0&&(o[_]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new yt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],o=[],a=new V,c=new ie;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},po=class extends kn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends po{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var el=new V,ad=new Vd,cd=new Vd,ld=new Vd,bs=class extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(el.subVectors(i[0],i[1]).add(i[0]),l=el);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(el.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ad.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,x,g),cd.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,x,g),ld.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),cd.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),ld.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ad.calc(c),cd.calc(c),ld.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xp(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Cx(s,t){let e=1-s;return e*e*t}function Rx(s,t){return 2*(1-s)*s*t}function Ix(s,t){return s*s*t}function oa(s,t,e,n){return Cx(s,t)+Rx(s,e)+Ix(s,n)}function Px(s,t){let e=1-s;return e*e*e*t}function Lx(s,t){let e=1-s;return 3*e*e*s*t}function Fx(s,t){return 3*(1-s)*s*s*t}function Dx(s,t){return s*s*s*t}function aa(s,t,e,n,i){return Px(s,t)+Lx(s,e)+Fx(s,n)+Dx(s,i)}var Aa=class extends kn{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(t,i.x,r.x,o.x,a.x),aa(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends kn{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(t,i.x,r.x,o.x,a.x),aa(t,i.y,r.y,o.y,a.y),aa(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends kn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends kn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends kn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(oa(t,i.x,r.x,o.x),oa(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends kn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(oa(t,i.x,r.x,o.x),oa(t,i.y,r.y,o.y),oa(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Xp(a,c.x,l.x,h.x,d.x),Xp(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:bs,CubicBezierCurve:Aa,CubicBezierCurve3:pl,EllipseCurve:po,LineCurve:Ea,LineCurve3:ml,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ra,SplineCurve:Ia}),xl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new gl[i.type]().fromJSON(i))}return this}},Qs=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ca(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Aa(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new po(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mo=class extends Qs{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qs().fromJSON(i))}return this}};function Nx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=W0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=kx(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){let f=s[u],p=s[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Pa(r,o,e,a,c,l,0),o}function W0(s,t,e,n,i){let r;if(i===Kx(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Yp(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Yp(o/n|0,s[o],s[o+1],r);return r&&go(r,r.next)&&(Fa(r),r=r.next),r}function tr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(go(e,e.next)||Le(e.prev,e,e.next)===0)){if(Fa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pa(s,t,e,n,i,r,o){if(!s)return;!o&&r&&qx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Bx(s,n,i,r):zx(s)){t.push(c.i,s.i,l.i),Fa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Ux(tr(s),t),Pa(s,t,e,n,i,r,2)):o===2&&Ox(s,t,e,n,i,r):Pa(tr(s),t,e,n,i,r,1);break}}}function zx(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),d=Math.min(a,c,l),u=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ia(i,a,r,c,o,l,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Le(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),m=yd(f,p,t,e,n),v=yd(x,g,t,e,n),_=s.prevZ,w=s.nextZ;for(;_&&_.z>=m&&w&&w.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&ia(a,h,c,d,l,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&ia(a,h,c,d,l,u,w.x,w.y)&&Le(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&ia(a,h,c,d,l,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&ia(a,h,c,d,l,u,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ux(s,t){let e=s;do{let n=e.prev,i=e.next.next;!go(n,i)&&X0(n,e,e.next,i)&&La(n,i)&&La(i,n)&&(t.push(n.i,e.i,i.i),Fa(e),Fa(e.next),e=s=i),e=e.next}while(e!==s);return tr(e)}function Ox(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jx(o,a)){let c=Y0(o,a);o=tr(o,o.next),c=tr(c,c.next),Pa(o,t,e,n,i,r,0),Pa(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function kx(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=W0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Yx(l))}i.sort(Vx);for(let r=0;r<i.length;r++)e=Hx(i[r],e);return e}function Vx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Hx(s,t){let e=Gx(s,t);if(!e)return t;let n=Y0(e,s);return tr(n,n.next),tr(e,e.next)}function Gx(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(go(s,e))return e;do{if(go(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&q0(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);La(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Wx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Wx(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function qx(s,t,e,n){let i=s;do i.z===0&&(i.z=yd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Xx(i)}function Xx(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function yd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Yx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function q0(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ia(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&q0(s,t,e,n,i,r,o,a)}function jx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zx(s,t)&&(La(s,t)&&La(t,s)&&$x(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||go(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function go(s,t){return s.x===t.x&&s.y===t.y}function X0(s,t,e,n){let i=il(Le(s,t,e)),r=il(Le(s,t,n)),o=il(Le(e,n,s)),a=il(Le(e,n,t));return!!(i!==r&&o!==a||i===0&&nl(s,e,t)||r===0&&nl(s,n,t)||o===0&&nl(e,s,n)||a===0&&nl(e,t,n))}function nl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function il(s){return s>0?1:s<0?-1:0}function Zx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&X0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function La(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function $x(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Y0(s,t){let e=vd(s.i,s.x,s.y),n=vd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yp(s,t,e,n){let i=vd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var _d=class{static triangulate(t,e,n=2){return Nx(t,e,n)}},Kn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];jp(t),Zp(n,t);let o=t.length;e.forEach(jp);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Zp(n,e[c]);let a=_d.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function jp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Zp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Da=class s extends Ae{constructor(t=new mo([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Jx,_,w=!1,A,y,b,M;m&&(_=m.getSpacedPoints(h),w=!0,u=!1,A=m.computeFrenetFrames(h,!1),y=new V,b=new V,M=new V),u||(g=0,f=0,p=0,x=0);let T=a.extractPoints(l),S=T.shape,E=T.holes;if(!Kn.isClockWise(S)){S=S.reverse();for(let ot=0,et=E.length;ot<et;ot++){let tt=E[ot];Kn.isClockWise(tt)&&(E[ot]=tt.reverse())}}function C(ot){let tt=10000000000000001e-36,lt=ot[0];for(let xt=1;xt<=ot.length;xt++){let dt=xt%ot.length,gt=ot[dt],Dt=gt.x-lt.x,Ft=gt.y-lt.y,B=Dt*Dt+Ft*Ft,R=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(lt.x),Math.abs(lt.y)),$=tt*R*R;if(B<=$){ot.splice(dt,1),xt--;continue}lt=gt}}C(S),E.forEach(C);let z=E.length,N=S;for(let ot=0;ot<z;ot++){let et=E[ot];S=S.concat(et)}function L(ot,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(et,tt)}let G=S.length;function F(ot,et,tt){let lt,xt,dt,gt=ot.x-et.x,Dt=ot.y-et.y,Ft=tt.x-ot.x,B=tt.y-ot.y,R=gt*gt+Dt*Dt,$=gt*B-Dt*Ft;if(Math.abs($)>Number.EPSILON){let st=Math.sqrt(R),ht=Math.sqrt(Ft*Ft+B*B),rt=et.x-Dt/st,Rt=et.y+gt/st,_t=tt.x-B/ht,Lt=tt.y+Ft/ht,zt=((_t-rt)*B-(Lt-Rt)*Ft)/(gt*B-Dt*Ft);lt=rt+gt*zt-ot.x,xt=Rt+Dt*zt-ot.y;let pt=lt*lt+xt*xt;if(pt<=2)return new yt(lt,xt);dt=Math.sqrt(pt/2)}else{let st=!1;gt>Number.EPSILON?Ft>Number.EPSILON&&(st=!0):gt<-Number.EPSILON?Ft<-Number.EPSILON&&(st=!0):Math.sign(Dt)===Math.sign(B)&&(st=!0),st?(lt=-Dt,xt=gt,dt=Math.sqrt(R)):(lt=gt,xt=Dt,dt=Math.sqrt(R/2))}return new yt(lt/dt,xt/dt)}let k=[];for(let ot=0,et=N.length,tt=et-1,lt=ot+1;ot<et;ot++,tt++,lt++)tt===et&&(tt=0),lt===et&&(lt=0),k[ot]=F(N[ot],N[tt],N[lt]);let X=[],j,Z=k.concat();for(let ot=0,et=z;ot<et;ot++){let tt=E[ot];j=[];for(let lt=0,xt=tt.length,dt=xt-1,gt=lt+1;lt<xt;lt++,dt++,gt++)dt===xt&&(dt=0),gt===xt&&(gt=0),j[lt]=F(tt[lt],tt[dt],tt[gt]);X.push(j),Z=Z.concat(j)}let Q;if(g===0)Q=Kn.triangulateShape(N,E);else{let ot=[],et=[];for(let tt=0;tt<g;tt++){let lt=tt/g,xt=f*Math.cos(lt*Math.PI/2),dt=p*Math.sin(lt*Math.PI/2)+x;for(let gt=0,Dt=N.length;gt<Dt;gt++){let Ft=L(N[gt],k[gt],dt);nt(Ft.x,Ft.y,-xt),lt===0&&ot.push(Ft)}for(let gt=0,Dt=z;gt<Dt;gt++){let Ft=E[gt];j=X[gt];let B=[];for(let R=0,$=Ft.length;R<$;R++){let st=L(Ft[R],j[R],dt);nt(st.x,st.y,-xt),lt===0&&B.push(st)}lt===0&&et.push(B)}}Q=Kn.triangulateShape(ot,et)}let ut=Q.length,W=p+x;for(let ot=0;ot<G;ot++){let et=u?L(S[ot],Z[ot],W):S[ot];w?(b.copy(A.normals[0]).multiplyScalar(et.x),y.copy(A.binormals[0]).multiplyScalar(et.y),M.copy(_[0]).add(b).add(y),nt(M.x,M.y,M.z)):nt(et.x,et.y,0)}for(let ot=1;ot<=h;ot++)for(let et=0;et<G;et++){let tt=u?L(S[et],Z[et],W):S[et];w?(b.copy(A.normals[ot]).multiplyScalar(tt.x),y.copy(A.binormals[ot]).multiplyScalar(tt.y),M.copy(_[ot]).add(b).add(y),nt(M.x,M.y,M.z)):nt(tt.x,tt.y,d/h*ot)}for(let ot=g-1;ot>=0;ot--){let et=ot/g,tt=f*Math.cos(et*Math.PI/2),lt=p*Math.sin(et*Math.PI/2)+x;for(let xt=0,dt=N.length;xt<dt;xt++){let gt=L(N[xt],k[xt],lt);nt(gt.x,gt.y,d+tt)}for(let xt=0,dt=E.length;xt<dt;xt++){let gt=E[xt];j=X[xt];for(let Dt=0,Ft=gt.length;Dt<Ft;Dt++){let B=L(gt[Dt],j[Dt],lt);w?nt(B.x,B.y+_[h-1].y,_[h-1].x+tt):nt(B.x,B.y,d+tt)}}}O(),H();function O(){let ot=i.length/3;if(u){let et=0,tt=G*et;for(let lt=0;lt<ut;lt++){let xt=Q[lt];it(xt[2]+tt,xt[1]+tt,xt[0]+tt)}et=h+g*2,tt=G*et;for(let lt=0;lt<ut;lt++){let xt=Q[lt];it(xt[0]+tt,xt[1]+tt,xt[2]+tt)}}else{for(let et=0;et<ut;et++){let tt=Q[et];it(tt[2],tt[1],tt[0])}for(let et=0;et<ut;et++){let tt=Q[et];it(tt[0]+G*h,tt[1]+G*h,tt[2]+G*h)}}n.addGroup(ot,i.length/3-ot,0)}function H(){let ot=i.length/3,et=0;q(N,et),et+=N.length;for(let tt=0,lt=E.length;tt<lt;tt++){let xt=E[tt];q(xt,et),et+=xt.length}n.addGroup(ot,i.length/3-ot,1)}function q(ot,et){let tt=ot.length;for(;--tt>=0;){let lt=tt,xt=tt-1;xt<0&&(xt=ot.length-1);for(let dt=0,gt=h+g*2;dt<gt;dt++){let Dt=G*dt,Ft=G*(dt+1),B=et+lt+Dt,R=et+xt+Dt,$=et+xt+Ft,st=et+lt+Ft;mt(B,R,$,st)}}}function nt(ot,et,tt){c.push(ot),c.push(et),c.push(tt)}function it(ot,et,tt){bt(ot),bt(et),bt(tt);let lt=i.length/3,xt=v.generateTopUV(n,i,lt-3,lt-2,lt-1);U(xt[0]),U(xt[1]),U(xt[2])}function mt(ot,et,tt,lt){bt(ot),bt(et),bt(lt),bt(et),bt(tt),bt(lt);let xt=i.length/3,dt=v.generateSideWallUV(n,i,xt-6,xt-3,xt-2,xt-1);U(dt[0]),U(dt[1]),U(dt[3]),U(dt[1]),U(dt[2]),U(dt[3])}function bt(ot){i.push(c[ot*3+0]),i.push(c[ot*3+1]),i.push(c[ot*3+2])}function U(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gl[i.type]().fromJSON(i)),new s(n,t.options)}},Jx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new yt(r,o),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-d),new yt(u,1-p),new yt(x,1-m)]:[new yt(a,1-c),new yt(h,1-d),new yt(f,1-p),new yt(g,1-m)]}};function Qx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Na=class s extends Ae{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new V,u=new yt,f=new V,p=new V,x=new V,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let _=n+v*h*i,w=Math.sin(_),A=Math.cos(_);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*w,d.y=t[y].y,d.z=t[y].x*A,o.push(d.x,d.y,d.z),u.x=v/e,u.y=y/(t.length-1),a.push(u.x,u.y);let b=c[3*y+0]*w,M=c[3*y+1],T=c[3*y+0]*A;l.push(b,M,T)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let w=_+v*t.length,A=w,y=w+t.length,b=w+t.length+1,M=w+1;r.push(A,y,M),r.push(b,M,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},er=class s extends dl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vn=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let _=0;_<l;_++){let w=_*d-r;p.push(w,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,w=v+l*(m+1),A=v+1+l*(m+1),y=v+1+l*m;f.push(_,w,y),f.push(w,A,y)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new V,u=new V,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,w=0;m===0&&o===0?w=.5/e:m===n&&c===Math.PI&&(w=-.5/e);for(let A=0;A<=e;A++){let y=A/e;d.x=-t*Math.cos(i+y*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(i+y*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(y+w,1-_),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],w=h[m][v],A=h[m+1][v],y=h[m+1][v+1];(m!==0||o>0)&&f.push(_,w,y),(m!==n-1||c<Math.PI)&&f.push(w,A,y)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var za=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new V,d=new V,u=new V;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ba=class s extends Ae{constructor(t=new Ra(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new yt,h=new V,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let w=o.normals[_],A=o.binormals[_];for(let y=0;y<=i;y++){let b=y/i*Math.PI*2,M=Math.sin(b),T=-Math.cos(b);c.x=T*w.x+M*A.x,c.y=T*w.y+M*A.y,c.z=T*w.z+M*A.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let w=1;w<=i;w++){let A=(i+1)*(_-1)+(w-1),y=(i+1)*_+(w-1),b=(i+1)*_+w,M=(i+1)*(_-1)+w;p.push(A,y,M),p.push(y,b,M)}}function v(){for(let _=0;_<=e;_++)for(let w=0;w<=i;w++)l.x=_/e,l.y=w/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vn=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ua=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Oa=class extends Ri{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Xt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sl(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ty(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ir=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends ir{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pd:r=t,a=2*e-n;break;case md:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pd:o=t,c=2*n-e;break;case md:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,w=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[l+A]+_*o[c+A]+w*o[d+A];return r}},bl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},wl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sl(e,this.TimeBufferType),this.values=sl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sl(t.times,Array),values:sl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ty(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ll;var ws=class extends Hn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ca;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Ml.prototype.ValueTypeName="color";var Sl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Sl.prototype.ValueTypeName="number";var Tl=class extends ir{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ka=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ca;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Al.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},j0=new El,Cl=class{constructor(t){this.manager=t!==void 0?t:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Va=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hd=new ie,$p=new V,Kp=new V,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$p.setFromMatrixPosition(t.matrixWorld),e.position.copy($p),Kp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kp),e.updateMatrixWorld(),hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jp=new ie,na=new V,ud=new V,bd=class extends Rl{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),na.setFromMatrixPosition(t.matrixWorld),n.position.copy(na),ud.copy(n.position),ud.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ud),n.updateMatrixWorld(),i.makeTranslation(-na.x,-na.y,-na.z),Jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jp,n.coordinateSystem,n.reversedDepth)}},sr=class extends xo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rr=class extends xa{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wd=class extends Rl{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new wd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Il=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hd="\\[\\]\\.:\\/",ey=new RegExp("["+Hd+"]","g"),Gd="[^"+Hd+"]",ny="[^"+Hd.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",Gd),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),ay=new RegExp("^"+iy+sy+ry+oy+"$"),cy=["material","materials","bones","map"],Md=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ey,"")}static parseTrackName(t){let e=ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Md;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JS=new Float32Array(1);function Wd(s,t,e,n){let i=ly(n);switch(e){case Fd:return s*t;case ql:return s*t/i.components*i.byteLength;case Xl:return s*t/i.components*i.byteLength;case Nd:return s*t*2/i.components*i.byteLength;case Yl:return s*t*2/i.components*i.byteLength;case Dd:return s*t*3/i.components*i.byteLength;case qe:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case Ya:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $l:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(s,8)*Math.max(t,8)/2;case Ql:case th:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case eh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gh:case xh:case yh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vh:case _h:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bh:case wh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ly(s){switch(s){case bn:case Rd:return{byteLength:1,components:1};case vo:case Id:case Li:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case pi:case Hl:case hn:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ym(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function uy(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,my=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yy=`#ifdef USE_AOMAP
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
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,Ay=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ny=`#define PI 3.141592653589793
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
} // validated`,zy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,By=`vec3 transformedNormal = objectNormal;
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
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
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
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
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
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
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
#endif`,hv=`struct PhysicalMaterial {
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
}`,uv=`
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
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
#endif`,Nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t2=`#ifdef USE_SKINNING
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
#endif`,e2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`#include <common>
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
}`,y2=`#if DEPTH_PACKING == 3200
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
}`,v2=`#define DISTANCE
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
}`,_2=`#define DISTANCE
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M2=`uniform float scale;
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
}`,S2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,A2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,C2=`#define LAMBERT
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
}`,R2=`#define MATCAP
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
}`,I2=`#define MATCAP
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
}`,P2=`#define NORMAL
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
}`,L2=`#define NORMAL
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
}`,F2=`#define PHONG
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
}`,D2=`#define PHONG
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
}`,N2=`#define STANDARD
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
}`,z2=`#define STANDARD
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
}`,B2=`#define TOON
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
}`,U2=`#define TOON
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
}`,O2=`uniform float size;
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
}`,k2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,H2=`uniform vec3 color;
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
}`,G2=`uniform float rotation;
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
}`,W2=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:dy,alphahash_pars_fragment:fy,alphamap_fragment:py,alphamap_pars_fragment:my,alphatest_fragment:gy,alphatest_pars_fragment:xy,aomap_fragment:yy,aomap_pars_fragment:vy,batching_pars_vertex:_y,batching_vertex:by,begin_vertex:wy,beginnormal_vertex:My,bsdfs:Sy,iridescence_fragment:Ty,bumpmap_pars_fragment:Ay,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Ry,clipping_planes_vertex:Iy,color_fragment:Py,color_pars_fragment:Ly,color_pars_vertex:Fy,color_vertex:Dy,common:Ny,cube_uv_reflection_fragment:zy,defaultnormal_vertex:By,displacementmap_pars_vertex:Uy,displacementmap_vertex:Oy,emissivemap_fragment:ky,emissivemap_pars_fragment:Vy,colorspace_fragment:Hy,colorspace_pars_fragment:Gy,envmap_fragment:Wy,envmap_common_pars_fragment:qy,envmap_pars_fragment:Xy,envmap_pars_vertex:Yy,envmap_physical_pars_fragment:sv,envmap_vertex:jy,fog_vertex:Zy,fog_pars_vertex:$y,fog_fragment:Ky,fog_pars_fragment:Jy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:tv,lights_lambert_fragment:ev,lights_lambert_pars_fragment:nv,lights_pars_begin:iv,lights_toon_fragment:rv,lights_toon_pars_fragment:ov,lights_phong_fragment:av,lights_phong_pars_fragment:cv,lights_physical_fragment:lv,lights_physical_pars_fragment:hv,lights_fragment_begin:uv,lights_fragment_maps:dv,lights_fragment_end:fv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:yv,map_pars_fragment:vv,map_particle_fragment:_v,map_particle_pars_fragment:bv,metalnessmap_fragment:wv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:Sv,morphcolor_vertex:Tv,morphnormal_vertex:Av,morphtarget_pars_vertex:Ev,morphtarget_vertex:Cv,normal_fragment_begin:Rv,normal_fragment_maps:Iv,normal_pars_fragment:Pv,normal_pars_vertex:Lv,normal_vertex:Fv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Nv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:Bv,iridescence_pars_fragment:Uv,opaque_fragment:Ov,packing:kv,premultiplied_alpha_fragment:Vv,project_vertex:Hv,dithering_fragment:Gv,dithering_pars_fragment:Wv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:jv,shadowmap_vertex:Zv,shadowmask_pars_fragment:$v,skinbase_vertex:Kv,skinning_pars_vertex:Jv,skinning_vertex:Qv,skinnormal_vertex:t2,specularmap_fragment:e2,specularmap_pars_fragment:n2,tonemapping_fragment:i2,tonemapping_pars_fragment:s2,transmission_fragment:r2,transmission_pars_fragment:o2,uv_pars_fragment:a2,uv_pars_vertex:c2,uv_vertex:l2,worldpos_vertex:h2,background_vert:u2,background_frag:d2,backgroundCube_vert:f2,backgroundCube_frag:p2,cube_vert:m2,cube_frag:g2,depth_vert:x2,depth_frag:y2,distanceRGBA_vert:v2,distanceRGBA_frag:_2,equirect_vert:b2,equirect_frag:w2,linedashed_vert:M2,linedashed_frag:S2,meshbasic_vert:T2,meshbasic_frag:A2,meshlambert_vert:E2,meshlambert_frag:C2,meshmatcap_vert:R2,meshmatcap_frag:I2,meshnormal_vert:P2,meshnormal_frag:L2,meshphong_vert:F2,meshphong_frag:D2,meshphysical_vert:N2,meshphysical_frag:z2,meshtoon_vert:B2,meshtoon_frag:U2,points_vert:O2,points_frag:k2,shadow_vert:V2,shadow_frag:H2,sprite_vert:G2,sprite_frag:W2},Et={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Fi={basic:{uniforms:un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:un([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:un([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:un([Et.points,Et.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:un([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:un([Et.common,Et.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:un([Et.sprite,Et.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:un([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:un([Et.lights,Et.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Fi.physical={uniforms:un([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Mh={r:0,b:0,g:0},lr=new Je,q2=new ie;function X2(s,t,e,n,i,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function p(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function x(_){let w=!1,A=p(_);A===null?m(a,c):A&&A.isColor&&(m(A,1),w=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,w){let A=p(w);A&&(A.isCubeTexture||A.mapping===qa)?(h===void 0&&(h=new Fe(new Ii(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:cr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),lr.copy(w.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(lr)),h.material.toneMapped=oe.getTransfer(A.colorSpace)!==pe,(d!==A||u!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Fe(new Vn(2,2),new yn({name:"BackgroundMaterial",uniforms:cr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(A.colorSpace)!==pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(Mh,kd(s)),n.buffers.color.setClear(Mh.r,Mh.g,Mh.b,w,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g,dispose:v}}function Y2(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(S,E,I,C,z){let N=!1,L=d(C,I,E);r!==L&&(r=L,l(r.object)),N=f(S,C,I,z),N&&p(S,C,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(S,E,I,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,E,I){let C=I.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let N=z[E.id];N===void 0&&(N={},z[E.id]=N);let L=N[C];return L===void 0&&(L=u(c()),N[C]=L),L}function u(S){let E=[],I=[],C=[];for(let z=0;z<e;z++)E[z]=0,I[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:C,object:S,attributes:{},index:null}}function f(S,E,I,C){let z=r.attributes,N=E.attributes,L=0,G=I.getAttributes();for(let F in G)if(G[F].location>=0){let X=z[F],j=N[F];if(j===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function p(S,E,I,C){let z={},N=E.attributes,L=0,G=I.getAttributes();for(let F in G)if(G[F].location>=0){let X=N[F];X===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));let j={};j.attribute=X,X&&X.data&&(j.data=X.data),z[F]=j,L++}r.attributes=z,r.attributesNum=L,r.index=C}function x(){let S=r.newAttributes;for(let E=0,I=S.length;E<I;E++)S[E]=0}function g(S){m(S,0)}function m(S,E){let I=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,C[S]===0&&(s.enableVertexAttribArray(S),C[S]=1),z[S]!==E&&(s.vertexAttribDivisor(S,E),z[S]=E)}function v(){let S=r.newAttributes,E=r.enabledAttributes;for(let I=0,C=E.length;I<C;I++)E[I]!==S[I]&&(s.disableVertexAttribArray(I),E[I]=0)}function _(S,E,I,C,z,N,L){L===!0?s.vertexAttribIPointer(S,E,I,z,N):s.vertexAttribPointer(S,E,I,C,z,N)}function w(S,E,I,C){x();let z=C.attributes,N=I.getAttributes(),L=E.defaultAttributeValues;for(let G in N){let F=N[G];if(F.location>=0){let k=z[G];if(k===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let X=k.normalized,j=k.itemSize,Z=t.get(k);if(Z===void 0)continue;let Q=Z.buffer,ut=Z.type,W=Z.bytesPerElement,O=ut===s.INT||ut===s.UNSIGNED_INT||k.gpuType===Hl;if(k.isInterleavedBufferAttribute){let H=k.data,q=H.stride,nt=k.offset;if(H.isInstancedInterleavedBuffer){for(let it=0;it<F.locationSize;it++)m(F.location+it,H.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<F.locationSize;it++)g(F.location+it);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let it=0;it<F.locationSize;it++)_(F.location+it,j/F.locationSize,ut,X,q*W,(nt+j/F.locationSize*it)*W,O)}else{if(k.isInstancedBufferAttribute){for(let H=0;H<F.locationSize;H++)m(F.location+H,k.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let H=0;H<F.locationSize;H++)g(F.location+H);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let H=0;H<F.locationSize;H++)_(F.location+H,j/F.locationSize,ut,X,j*W,j/F.locationSize*H*W,O)}}else if(L!==void 0){let X=L[G];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(F.location,X);break;case 3:s.vertexAttrib3fv(F.location,X);break;case 4:s.vertexAttrib4fv(F.location,X);break;default:s.vertexAttrib1fv(F.location,X)}}}}v()}function A(){M();for(let S in n){let E=n[S];for(let I in E){let C=E[I];for(let z in C)h(C[z].object),delete C[z];delete E[I]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let I in E){let C=E[I];for(let z in C)h(C[z].object),delete C[z];delete E[I]}delete n[S.id]}function b(S){for(let E in n){let I=n[E];if(I[S.id]===void 0)continue;let C=I[S.id];for(let z in C)h(C[z].object),delete C[z];delete I[S.id]}}function M(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function j2(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z2(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==qe&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let M=b===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==bn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==hn&&!M)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:A,maxSamples:y}}function $2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ei,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,_=v*4,w=m.clippingState||null;c.value=w,w=h(p,u,_,f);for(let A=0;A!==_;++A)w[A]=e[A];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,w=f;_!==x;++_,w+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function K2(s){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=or:a===kl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===kl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new lo(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mo=4,Z0=[.125,.215,.35,.446,.526,.582],dr=20,qd=new rr,$0=new Xt,Xd=null,Yd=0,jd=0,Zd=!1,ur=(1+Math.sqrt(5))/2,wo=1/ur,K0=[new V(-ur,wo,0),new V(ur,wo,0),new V(-wo,0,ur),new V(wo,0,ur),new V(0,ur,-wo),new V(0,ur,wo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],J2=new V,To=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=J2}=r;Xd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xd,Yd,jd),this._renderer.xr.enabled=Zd,t.scissorTest=!1,Sh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Li,format:qe,colorSpace:$s,depthBuffer:!1},i=J0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q2(r)),this._blurMaterial=t_(r,t,e)}return i}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,qd)}_sceneToCubeUV(t,e,n,i,r){let c=new en(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor($0),d.toneMapping=ts,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new On({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Fe(new Ii,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy($0),m=!0);for(let _=0;_<6;_++){let w=_%3;w===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):w===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Sh(i,w*A,_>2?A:0,A,A),d.setRenderTarget(i),m&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===or||t.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Q0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Sh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=K0[(i-r-1)%K0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Fe(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],v=0;for(let b=0;b<dr;++b){let M=b/x,T=Math.exp(-M*M/2);m.push(T),b===0?v+=T:b<g&&(v+=2*T)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let w=this._sizeLods[i],A=3*w*(i>_-Mo?i-_+Mo:0),y=4*(this._cubeSize-w);Sh(e,A,y,3*w,2*w),c.setRenderTarget(e),c.render(d,qd)}};function Q2(s){let t=[],e=[],n=[],i=s,r=s-Mo+1+Z0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Mo?c=Z0[o-s+Mo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*f),_=new Float32Array(g*p*f),w=new Float32Array(m*p*f);for(let y=0;y<f;y++){let b=y%3*2/3-1,M=y>2?0:-1,T=[b,M,0,b+2/3,M,0,b+2/3,M+1,0,b,M,0,b+2/3,M+1,0,b,M+1,0];v.set(T,x*p*y),_.set(u,g*p*y);let S=[y,y,y,y,y,y];w.set(S,m*p*y)}let A=new Ae;A.setAttribute("position",new nn(v,x)),A.setAttribute("uv",new nn(_,g)),A.setAttribute("faceIndex",new nn(w,m)),t.push(A),i>Mo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function J0(s,t,e){let n=new Jn(s,t,e);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sh(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function t_(s,t,e){let n=new Float32Array(dr),i=new V(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:of(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Q0(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function tm(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function e_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===kl,h=c===or||c===ar;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new To(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new To(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i_(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,w=v.length;_<w;_+=3){let A=v[_+0],y=v[_+1],b=v[_+2];u.push(A,y,y,b,b,A)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,w=v.length/3-1;_<w;_+=3){let A=_+0,y=_+1,b=_+2;u.push(A,y,y,b,b,A)}}else return;let g=new(Od(u)?ga:Ks)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function s_(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function r_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,t,e){let n=new WeakMap,i=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let T=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let w=a.attributes.position.count*_,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*A*4*d),b=new da(y,w,A,d);b.type=hn,b.needsUpdate=!0;let M=_*4;for(let S=0;S<d;S++){let E=g[S],I=m[S],C=v[S],z=w*A*4*S;for(let N=0;N<E.count;N++){let L=N*M;f===!0&&(i.fromBufferAttribute(E,N),y[z+L+0]=i.x,y[z+L+1]=i.y,y[z+L+2]=i.z,y[z+L+3]=0),p===!0&&(i.fromBufferAttribute(I,N),y[z+L+4]=i.x,y[z+L+5]=i.y,y[z+L+6]=i.z,y[z+L+7]=0),x===!0&&(i.fromBufferAttribute(C,N),y[z+L+8]=i.x,y[z+L+9]=i.y,y[z+L+10]=i.z,y[z+L+11]=C.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new yt(w,A)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function a_(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var vm=new Ge,em=new _s(1,1),_m=new da,bm=new ao,wm=new ya,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),om=new Float32Array(4);function Ao(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=nm[i];if(r===void 0&&(r=new Float32Array(i),nm[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Eh(s,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function c_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function u_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function d_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;om.set(n),s.uniformMatrix2fv(this.addr,!1,om),Ye(e,n)}}function f_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;rm.set(n),s.uniformMatrix3fv(this.addr,!1,rm),Ye(e,n)}}function p_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;sm.set(n),s.uniformMatrix4fv(this.addr,!1,sm),Ye(e,n)}}function m_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function x_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function v_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function __(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function b_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function w_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function M_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(em.compareFunction=zd,r=em):r=vm,e.setTexture2D(t||r,i)}function S_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bm,i)}function T_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wm,i)}function A_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_m,i)}function E_(s){switch(s){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return __;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(s,t){s.uniform1fv(this.addr,t)}function R_(s,t){let e=Ao(t,this.size,2);s.uniform2fv(this.addr,e)}function I_(s,t){let e=Ao(t,this.size,3);s.uniform3fv(this.addr,e)}function P_(s,t){let e=Ao(t,this.size,4);s.uniform4fv(this.addr,e)}function L_(s,t){let e=Ao(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function F_(s,t){let e=Ao(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function D_(s,t){let e=Ao(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function N_(s,t){s.uniform1iv(this.addr,t)}function z_(s,t){s.uniform2iv(this.addr,t)}function B_(s,t){s.uniform3iv(this.addr,t)}function U_(s,t){s.uniform4iv(this.addr,t)}function O_(s,t){s.uniform1uiv(this.addr,t)}function k_(s,t){s.uniform2uiv(this.addr,t)}function V_(s,t){s.uniform3uiv(this.addr,t)}function H_(s,t){s.uniform4uiv(this.addr,t)}function G_(s,t,e){let n=this.cache,i=t.length,r=Eh(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||vm,r[o])}function W_(s,t,e){let n=this.cache,i=t.length,r=Eh(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||bm,r[o])}function q_(s,t,e){let n=this.cache,i=t.length,r=Eh(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wm,r[o])}function X_(s,t,e){let n=this.cache,i=t.length,r=Eh(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_m,r[o])}function Y_(s){switch(s){case 5126:return C_;case 35664:return R_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return F_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return z_;case 35668:case 35672:return B_;case 35669:case 35673:return U_;case 5125:return O_;case 36294:return k_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return X_}}var Kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E_(e.type)}},Jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},Qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},$d=/(\w+)(\])?(\[|\.)?/g;function am(s,t){s.seq.push(t),s.map[t.id]=t}function j_(s,t,e){let n=s.name,i=n.length;for($d.lastIndex=0;;){let r=$d.exec(n),o=$d.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){am(e,l===void 0?new Kd(a,s,t):new Jd(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Qd(a),am(e,d)),e=d}}}var So=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);j_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function cm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Z_=37297,$_=0;function K_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lm=new Jt;function J_(s){oe._getMatrix(lm,oe.workingColorSpace,s);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case la:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K_(s.getShaderSource(t),a)}else return r}function Q_(s,t){let e=J_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tb(s,t){let e;switch(t){case b0:e="Linear";break;case w0:e="Reinhard";break;case M0:e="Cineon";break;case S0:e="ACESFilmic";break;case A0:e="AgX";break;case E0:e="Neutral";break;case T0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Th=new V;function eb(){oe.getLuminanceCoefficients(Th);let s=Th.x.toFixed(4),t=Th.y.toFixed(4),e=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function ib(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function tc(s){return s!==""}function um(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(s){return s.replace(rb,ab)}var ob=new Map;function ab(s,t){let e=Qt[t];if(e===void 0){let n=ob.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tf(e)}var cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(s){return s.replace(cb,lb)}function lb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function hb(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ga?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function ub(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function db(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function fb(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case v0:t="ENVMAP_BLENDING_MIX";break;case _0:t="ENVMAP_BLENDING_ADD";break}return t}function pb(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mb(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hb(e),l=ub(e),h=db(e),d=fb(e),u=pb(e),f=nb(e),p=ib(r),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(tc).join(`
`),m.length>0&&(m+=`
`)):(g=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),m=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ts?tb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),eb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tc).join(`
`)),o=tf(o),o=um(o,e),o=dm(o,e),a=tf(a),a=um(a,e),a=dm(a,e),o=fm(o),a=fm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,w=v+m+a,A=cm(i,i.VERTEX_SHADER,_),y=cm(i,i.FRAGMENT_SHADER,w);i.attachShader(x,A),i.attachShader(x,y),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(A)||"",z=i.getShaderInfoLog(y)||"",N=I.trim(),L=C.trim(),G=z.trim(),F=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,y);else{let X=hm(i,A,"vertex"),j=hm(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+X+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||G==="")&&(k=!1);k&&(E.diagnostics={runnable:F,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(A),i.deleteShader(y),M=new So(i,x),T=sb(i,x)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Z_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}var gb=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=gb++,this.code=t,this.usedTimes=0}};function xb(s,t,e,n,i,r,o){let a=new pa,c=new ef,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,S,E,I,C){let z=I.fog,N=C.geometry,L=T.isMeshStandardMaterial?I.environment:null,G=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),F=G&&G.mapping===qa?G.image.height:null,k=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=X!==void 0?X.length:0,Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let Q,ut,W,O;if(k){let ue=Fi[k];Q=ue.vertexShader,ut=ue.fragmentShader}else Q=T.vertexShader,ut=T.fragmentShader,c.update(T),W=c.getVertexShaderID(T),O=c.getFragmentShaderID(T);let H=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),nt=C.isInstancedMesh===!0,it=C.isBatchedMesh===!0,mt=!!T.map,bt=!!T.matcap,U=!!G,ot=!!T.aoMap,et=!!T.lightMap,tt=!!T.bumpMap,lt=!!T.normalMap,xt=!!T.displacementMap,dt=!!T.emissiveMap,gt=!!T.metalnessMap,Dt=!!T.roughnessMap,Ft=T.anisotropy>0,B=T.clearcoat>0,R=T.dispersion>0,$=T.iridescence>0,st=T.sheen>0,ht=T.transmission>0,rt=Ft&&!!T.anisotropyMap,Rt=B&&!!T.clearcoatMap,_t=B&&!!T.clearcoatNormalMap,Lt=B&&!!T.clearcoatRoughnessMap,zt=$&&!!T.iridescenceMap,pt=$&&!!T.iridescenceThicknessMap,Tt=st&&!!T.sheenColorMap,Gt=st&&!!T.sheenRoughnessMap,kt=!!T.specularMap,It=!!T.specularColorMap,te=!!T.specularIntensityMap,Y=ht&&!!T.transmissionMap,St=ht&&!!T.thicknessMap,At=!!T.gradientMap,Bt=!!T.alphaMap,wt=T.alphaTest>0,ft=!!T.alphaHash,Vt=!!T.extensions,Kt=ts;T.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Kt=s.toneMapping);let be={shaderID:k,shaderType:T.type,shaderName:T.name,vertexShader:Q,fragmentShader:ut,defines:T.defines,customVertexShaderID:W,customFragmentShaderID:O,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:it,batchingColor:it&&C._colorsTexture!==null,instancing:nt,instancingColor:nt&&C.instanceColor!==null,instancingMorph:nt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?s.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:$s,alphaToCoverage:!!T.alphaToCoverage,map:mt,matcap:bt,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:F,aoMap:ot,lightMap:et,bumpMap:tt,normalMap:lt,displacementMap:u&&xt,emissiveMap:dt,normalMapObjectSpace:lt&&T.normalMapType===L0,normalMapTangentSpace:lt&&T.normalMapType===Ka,metalnessMap:gt,roughnessMap:Dt,anisotropy:Ft,anisotropyMap:rt,clearcoat:B,clearcoatMap:Rt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Lt,dispersion:R,iridescence:$,iridescenceMap:zt,iridescenceThicknessMap:pt,sheen:st,sheenColorMap:Tt,sheenRoughnessMap:Gt,specularMap:kt,specularColorMap:It,specularIntensityMap:te,transmission:ht,transmissionMap:Y,thicknessMap:St,gradientMap:At,opaque:T.transparent===!1&&T.blending===js&&T.alphaToCoverage===!1,alphaMap:Bt,alphaTest:wt,alphaHash:ft,combine:T.combine,mapUv:mt&&x(T.map.channel),aoMapUv:ot&&x(T.aoMap.channel),lightMapUv:et&&x(T.lightMap.channel),bumpMapUv:tt&&x(T.bumpMap.channel),normalMapUv:lt&&x(T.normalMap.channel),displacementMapUv:xt&&x(T.displacementMap.channel),emissiveMapUv:dt&&x(T.emissiveMap.channel),metalnessMapUv:gt&&x(T.metalnessMap.channel),roughnessMapUv:Dt&&x(T.roughnessMap.channel),anisotropyMapUv:rt&&x(T.anisotropyMap.channel),clearcoatMapUv:Rt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(T.sheenRoughnessMap.channel),specularMapUv:kt&&x(T.specularMap.channel),specularColorMapUv:It&&x(T.specularColorMap.channel),specularIntensityMapUv:te&&x(T.specularIntensityMap.channel),transmissionMapUv:Y&&x(T.transmissionMap.channel),thicknessMapUv:St&&x(T.thicknessMap.channel),alphaMapUv:Bt&&x(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||Ft),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(mt||Bt),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Kt,decodeVideoTexture:mt&&T.map.isVideoTexture===!0&&oe.getTransfer(T.map.colorSpace)===pe,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&oe.getTransfer(T.emissiveMap.colorSpace)===pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ln,flipSided:T.side===_n,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Vt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&T.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)S.push(E),S.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(v(S,T),_(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function w(T){let S=p[T.type],E;if(S){let I=Fi[S];E=G0.clone(I.uniforms)}else E=T.uniforms;return E}function A(T,S){let E;for(let I=0,C=h.length;I<C;I++){let z=h[I];if(z.cacheKey===S){E=z,++E.usedTimes;break}}return E===void 0&&(E=new mb(s,S,T,r),h.push(E)),E}function y(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function b(T){c.remove(T)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:A,releaseProgram:y,releaseShaderCache:b,programs:h,dispose:M}}function yb(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function vb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,p,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||vb),n.length>1&&n.sort(u||mm),i.length>1&&i.sort(u||mm)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function _b(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new gm,s.set(n,[o])):i>=r.length?(o=new gm,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function bb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function wb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Mb=0;function Sb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tb(s){let t=new bb,e=wb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,r=new ie,o=new ie;function a(l){let h=0,d=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,v=0,_=0,w=0,A=0,y=0,b=0;l.sort(Sb);for(let T=0,S=l.length;T<S;T++){let E=l[T],I=E.color,C=E.intensity,z=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*C,d+=I.g*C,u+=I.b*C;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],C);b++}else if(E.isDirectionalLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,F=e.get(E);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=L,f++}else if(E.isSpotLight){let L=t.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(I).multiplyScalar(C),L.distance=z,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[x]=L;let G=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,G.updateMatrices(E),E.castShadow&&y++),n.spotLightMatrix[x]=G.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=N,w++}x++}else if(E.isRectAreaLight){let L=t.get(E);L.color.copy(I).multiplyScalar(C),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=L,g++}else if(E.isPointLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let G=E.shadow,F=e.get(E);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=L,p++}else if(E.isHemisphereLight){let L=t.get(E);L.skyColor.copy(E.color).multiplyScalar(C),L.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[m]=L,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==f||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==_||M.numSpotShadows!==w||M.numSpotMaps!==A||M.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+A-y,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,M.directionalLength=f,M.pointLength=p,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=_,M.numSpotShadows=w,M.numSpotMaps=A,M.numLightProbes=b,n.version=Mb++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let w=n.rectArea[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function xm(s){let t=new Tb(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ab(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new xm(s),t.set(i,[a])):r>=o.length?(a=new xm(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`;function Rb(s,t,e){let n=new fo,i=new yt,r=new yt,o=new ce,a=new yl({depthPacking:P0}),c=new vl,l={},h=e.maxTextureSize,d={[Ki]:_n,[_n]:Ki,[ln]:ln},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Eb,fragmentShader:Cb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(y,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let T=s.getRenderTarget(),S=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Qi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==Pi&&this.type===Pi,z=m===Pi&&this.type!==Pi;for(let N=0,L=y.length;N<L;N++){let G=y[N],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let k=F.getFrameExtents();if(i.multiply(k),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||C===!0||z===!0){let j=this.type!==Pi?{minFilter:Pn,magFilter:Pn}:{};F.map!==null&&F.map.dispose(),F.map=new Jn(i.x,i.y,j),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let X=F.getViewportCount();for(let j=0;j<X;j++){let Z=F.getViewport(j);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o),F.updateMatrices(G,j),n=F.getFrustum(),w(b,M,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===Pi&&v(F,M),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,S,E)};function v(y,b){let M=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Jn(i.x,i.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(b,null,M,u,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(b,null,M,f,x,null)}function _(y,b,M,T){let S=null,E=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)S=E;else if(S=M.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=S.uuid,C=b.uuid,z=l[I];z===void 0&&(z={},l[I]=z);let N=z[C];N===void 0&&(N=S.clone(),z[C]=N,b.addEventListener("dispose",A)),S=N}if(S.visible=b.visible,S.wireframe=b.wireframe,T===Pi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:d[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=M}return S}function w(y,b,M,T,S){if(y.visible===!1)return;if(y.layers.test(b.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Pi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let C=t.update(y),z=y.material;if(Array.isArray(z)){let N=C.groups;for(let L=0,G=N.length;L<G;L++){let F=N[L],k=z[F.materialIndex];if(k&&k.visible){let X=_(y,k,T,S);y.onBeforeShadow(s,y,b,M,C,X,F),s.renderBufferDirect(M,null,C,X,y,F),y.onAfterShadow(s,y,b,M,C,X,F)}}}else if(z.visible){let N=_(y,z,T,S);y.onBeforeShadow(s,y,b,M,C,N,null),s.renderBufferDirect(M,null,C,N,y,null),y.onAfterShadow(s,y,b,M,C,N,null)}}let I=y.children;for(let C=0,z=I.length;C<z;C++)w(I[C],b,M,T,S)}function A(y){y.target.removeEventListener("dispose",A);for(let M in l){let T=l[M],S=y.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Ib={[Pl]:Ll,[Fl]:zl,[Dl]:Bl,[Zs]:Nl,[Ll]:Pl,[zl]:Fl,[Bl]:Dl,[Nl]:Zs};function Pb(s,t){function e(){let Y=!1,St=new ce,At=null,Bt=new ce(0,0,0,0);return{setMask:function(wt){At!==wt&&!Y&&(s.colorMask(wt,wt,wt,wt),At=wt)},setLocked:function(wt){Y=wt},setClear:function(wt,ft,Vt,Kt,be){be===!0&&(wt*=Kt,ft*=Kt,Vt*=Kt),St.set(wt,ft,Vt,Kt),Bt.equals(St)===!1&&(s.clearColor(wt,ft,Vt,Kt),Bt.copy(St))},reset:function(){Y=!1,At=null,Bt.set(-1,0,0,0)}}}function n(){let Y=!1,St=!1,At=null,Bt=null,wt=null;return{setReversed:function(ft){if(St!==ft){let Vt=t.get("EXT_clip_control");ft?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),St=ft;let Kt=wt;wt=null,this.setClear(Kt)}},getReversed:function(){return St},setTest:function(ft){ft?H(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(ft){At!==ft&&!Y&&(s.depthMask(ft),At=ft)},setFunc:function(ft){if(St&&(ft=Ib[ft]),Bt!==ft){switch(ft){case Pl:s.depthFunc(s.NEVER);break;case Ll:s.depthFunc(s.ALWAYS);break;case Fl:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case Dl:s.depthFunc(s.EQUAL);break;case Nl:s.depthFunc(s.GEQUAL);break;case zl:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Bt=ft}},setLocked:function(ft){Y=ft},setClear:function(ft){wt!==ft&&(St&&(ft=1-ft),s.clearDepth(ft),wt=ft)},reset:function(){Y=!1,At=null,Bt=null,wt=null,St=!1}}}function i(){let Y=!1,St=null,At=null,Bt=null,wt=null,ft=null,Vt=null,Kt=null,be=null;return{setTest:function(ue){Y||(ue?H(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(ue){St!==ue&&!Y&&(s.stencilMask(ue),St=ue)},setFunc:function(ue,Wi,Ti){(At!==ue||Bt!==Wi||wt!==Ti)&&(s.stencilFunc(ue,Wi,Ti),At=ue,Bt=Wi,wt=Ti)},setOp:function(ue,Wi,Ti){(ft!==ue||Vt!==Wi||Kt!==Ti)&&(s.stencilOp(ue,Wi,Ti),ft=ue,Vt=Wi,Kt=Ti)},setLocked:function(ue){Y=ue},setClear:function(ue){be!==ue&&(s.clearStencil(ue),be=ue)},reset:function(){Y=!1,St=null,At=null,Bt=null,wt=null,ft=null,Vt=null,Kt=null,be=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,_=null,w=null,A=null,y=null,b=new Xt(0,0,0),M=0,T=!1,S=null,E=null,I=null,C=null,z=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=G>=2);let k=null,X={},j=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),Q=new ce().fromArray(j),ut=new ce().fromArray(Z);function W(Y,St,At,Bt){let wt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(Y,ft),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<At;Vt++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,Bt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(St+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return ft}let O={};O[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(s.DEPTH_TEST),o.setFunc(Zs),tt(!1),lt(Sd),H(s.CULL_FACE),ot(Qi);function H(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function q(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function nt(Y,St){return d[Y]!==St?(s.bindFramebuffer(Y,St),d[Y]=St,Y===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=St),Y===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=St),!0):!1}function it(Y,St){let At=f,Bt=!1;if(Y){At=u.get(St),At===void 0&&(At=[],u.set(St,At));let wt=Y.textures;if(At.length!==wt.length||At[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Vt=wt.length;ft<Vt;ft++)At[ft]=s.COLOR_ATTACHMENT0+ft;At.length=wt.length,Bt=!0}}else At[0]!==s.BACK&&(At[0]=s.BACK,Bt=!0);Bt&&s.drawBuffers(At)}function mt(Y){return p!==Y?(s.useProgram(Y),p=Y,!0):!1}let bt={[vs]:s.FUNC_ADD,[n0]:s.FUNC_SUBTRACT,[i0]:s.FUNC_REVERSE_SUBTRACT};bt[s0]=s.MIN,bt[r0]=s.MAX;let U={[o0]:s.ZERO,[a0]:s.ONE,[c0]:s.SRC_COLOR,[ol]:s.SRC_ALPHA,[p0]:s.SRC_ALPHA_SATURATE,[d0]:s.DST_COLOR,[h0]:s.DST_ALPHA,[l0]:s.ONE_MINUS_SRC_COLOR,[al]:s.ONE_MINUS_SRC_ALPHA,[f0]:s.ONE_MINUS_DST_COLOR,[u0]:s.ONE_MINUS_DST_ALPHA,[m0]:s.CONSTANT_COLOR,[g0]:s.ONE_MINUS_CONSTANT_COLOR,[x0]:s.CONSTANT_ALPHA,[y0]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(Y,St,At,Bt,wt,ft,Vt,Kt,be,ue){if(Y===Qi){x===!0&&(q(s.BLEND),x=!1);return}if(x===!1&&(H(s.BLEND),x=!0),Y!==e0){if(Y!==g||ue!==T){if((m!==vs||w!==vs)&&(s.blendEquation(s.FUNC_ADD),m=vs,w=vs),ue)switch(Y){case js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case Ad:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ed:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ad:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,_=null,A=null,y=null,b.set(0,0,0),M=0,g=Y,T=ue}return}wt=wt||St,ft=ft||At,Vt=Vt||Bt,(St!==m||wt!==w)&&(s.blendEquationSeparate(bt[St],bt[wt]),m=St,w=wt),(At!==v||Bt!==_||ft!==A||Vt!==y)&&(s.blendFuncSeparate(U[At],U[Bt],U[ft],U[Vt]),v=At,_=Bt,A=ft,y=Vt),(Kt.equals(b)===!1||be!==M)&&(s.blendColor(Kt.r,Kt.g,Kt.b,be),b.copy(Kt),M=be),g=Y,T=!1}function et(Y,St){Y.side===ln?q(s.CULL_FACE):H(s.CULL_FACE);let At=Y.side===_n;St&&(At=!At),tt(At),Y.blending===js&&Y.transparent===!1?ot(Qi):ot(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Bt=Y.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),dt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(Y){S!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),S=Y)}function lt(Y){Y!==Qp?(H(s.CULL_FACE),Y!==E&&(Y===Sd?s.cullFace(s.BACK):Y===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),E=Y}function xt(Y){Y!==I&&(L&&s.lineWidth(Y),I=Y)}function dt(Y,St,At){Y?(H(s.POLYGON_OFFSET_FILL),(C!==St||z!==At)&&(s.polygonOffset(St,At),C=St,z=At)):q(s.POLYGON_OFFSET_FILL)}function gt(Y){Y?H(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function Dt(Y){Y===void 0&&(Y=s.TEXTURE0+N-1),k!==Y&&(s.activeTexture(Y),k=Y)}function Ft(Y,St,At){At===void 0&&(k===null?At=s.TEXTURE0+N-1:At=k);let Bt=X[At];Bt===void 0&&(Bt={type:void 0,texture:void 0},X[At]=Bt),(Bt.type!==Y||Bt.texture!==St)&&(k!==At&&(s.activeTexture(At),k=At),s.bindTexture(Y,St||O[Y]),Bt.type=Y,Bt.texture=St)}function B(){let Y=X[k];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function zt(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(Y){Q.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function Gt(Y){ut.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ut.copy(Y))}function kt(Y,St){let At=l.get(St);At===void 0&&(At=new WeakMap,l.set(St,At));let Bt=At.get(Y);Bt===void 0&&(Bt=s.getUniformBlockIndex(St,Y.name),At.set(Y,Bt))}function It(Y,St){let Bt=l.get(St).get(Y);c.get(St)!==Bt&&(s.uniformBlockBinding(St,Bt,Y.__bindingPointIndex),c.set(St,Bt))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,X={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,v=null,_=null,w=null,A=null,y=null,b=new Xt(0,0,0),M=0,T=!1,S=null,E=null,I=null,C=null,z=null,Q.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:q,bindFramebuffer:nt,drawBuffers:it,useProgram:mt,setBlending:ot,setMaterial:et,setFlipSided:tt,setCullFace:lt,setLineWidth:xt,setPolygonOffset:dt,setScissorTest:gt,activeTexture:Dt,bindTexture:Ft,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:zt,texImage3D:pt,updateUBOMapping:kt,uniformBlockBinding:It,texStorage2D:_t,texStorage3D:Lt,texSubImage2D:st,texSubImage3D:ht,compressedTexSubImage2D:rt,compressedTexSubImage3D:Rt,scissor:Tt,viewport:Gt,reset:te}}function Lb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,R){return f?new OffscreenCanvas(B,R):ua("canvas")}function x(B,R,$){let st=1,ht=Ft(B);if((ht.width>$||ht.height>$)&&(st=$/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let rt=Math.floor(st*ht.width),Rt=Math.floor(st*ht.height);d===void 0&&(d=p(rt,Rt));let _t=R?p(rt,Rt):d;return _t.width=rt,_t.height=Rt,_t.getContext("2d").drawImage(B,0,0,rt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+rt+"x"+Rt+")."),_t}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),B;return B}function g(B){return B.generateMipmaps}function m(B){s.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(B,R,$,st,ht=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let rt=R;if(R===s.RED&&($===s.FLOAT&&(rt=s.R32F),$===s.HALF_FLOAT&&(rt=s.R16F),$===s.UNSIGNED_BYTE&&(rt=s.R8)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.R8UI),$===s.UNSIGNED_SHORT&&(rt=s.R16UI),$===s.UNSIGNED_INT&&(rt=s.R32UI),$===s.BYTE&&(rt=s.R8I),$===s.SHORT&&(rt=s.R16I),$===s.INT&&(rt=s.R32I)),R===s.RG&&($===s.FLOAT&&(rt=s.RG32F),$===s.HALF_FLOAT&&(rt=s.RG16F),$===s.UNSIGNED_BYTE&&(rt=s.RG8)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RG8UI),$===s.UNSIGNED_SHORT&&(rt=s.RG16UI),$===s.UNSIGNED_INT&&(rt=s.RG32UI),$===s.BYTE&&(rt=s.RG8I),$===s.SHORT&&(rt=s.RG16I),$===s.INT&&(rt=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),$===s.UNSIGNED_INT&&(rt=s.RGB32UI),$===s.BYTE&&(rt=s.RGB8I),$===s.SHORT&&(rt=s.RGB16I),$===s.INT&&(rt=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),$===s.UNSIGNED_INT&&(rt=s.RGBA32UI),$===s.BYTE&&(rt=s.RGBA8I),$===s.SHORT&&(rt=s.RGBA16I),$===s.INT&&(rt=s.RGBA32I)),R===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),R===s.RGBA){let Rt=ht?la:oe.getTransfer(st);$===s.FLOAT&&(rt=s.RGBA32F),$===s.HALF_FLOAT&&(rt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(rt=Rt===pe?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(B,R){let $;return B?R===null||R===pi||R===_o?$=s.DEPTH24_STENCIL8:R===hn?$=s.DEPTH32F_STENCIL8:R===vo&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===pi||R===_o?$=s.DEPTH_COMPONENT24:R===hn?$=s.DEPTH_COMPONENT32F:R===vo&&($=s.DEPTH_COMPONENT16),$}function A(B,R){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Pn&&B.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function y(B){let R=B.target;R.removeEventListener("dispose",y),M(R),R.isVideoTexture&&h.delete(R)}function b(B){let R=B.target;R.removeEventListener("dispose",b),S(R)}function M(B){let R=n.get(B);if(R.__webglInit===void 0)return;let $=B.source,st=u.get($);if(st){let ht=st[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&T(B),Object.keys(st).length===0&&u.delete($)}n.remove(B)}function T(B){let R=n.get(B);s.deleteTexture(R.__webglTexture);let $=B.source,st=u.get($);delete st[R.__cacheKey],o.memory.textures--}function S(B){let R=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(R.__webglFramebuffer[st]))for(let ht=0;ht<R.__webglFramebuffer[st].length;ht++)s.deleteFramebuffer(R.__webglFramebuffer[st][ht]);else s.deleteFramebuffer(R.__webglFramebuffer[st]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[st])}else{if(Array.isArray(R.__webglFramebuffer))for(let st=0;st<R.__webglFramebuffer.length;st++)s.deleteFramebuffer(R.__webglFramebuffer[st]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let st=0;st<R.__webglColorRenderbuffer.length;st++)R.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[st]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=B.textures;for(let st=0,ht=$.length;st<ht;st++){let rt=n.get($[st]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove($[st])}n.remove(B)}let E=0;function I(){E=0}function C(){let B=E;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),E+=1,B}function z(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function N(B,R){let $=n.get(B);if(B.isVideoTexture&&gt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let st=B.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O($,B,R);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function L(B,R){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){O($,B,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function G(B,R){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){O($,B,R);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function F(B,R){let $=n.get(B);if(B.version>0&&$.__version!==B.version){H($,B,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}let k={[Ci]:s.REPEAT,[ys]:s.CLAMP_TO_EDGE,[cl]:s.MIRRORED_REPEAT},X={[Pn]:s.NEAREST,[R0]:s.NEAREST_MIPMAP_NEAREST,[Xa]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Vl]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},j={[F0]:s.NEVER,[O0]:s.ALWAYS,[D0]:s.LESS,[zd]:s.LEQUAL,[N0]:s.EQUAL,[U0]:s.GEQUAL,[z0]:s.GREATER,[B0]:s.NOTEQUAL};function Z(B,R){if(R.type===hn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===xn||R.magFilter===Vl||R.magFilter===Xa||R.magFilter===ti||R.minFilter===xn||R.minFilter===Vl||R.minFilter===Xa||R.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,k[R.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,k[R.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,k[R.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,X[R.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,X[R.minFilter]),R.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,j[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pn||R.minFilter!==Xa&&R.minFilter!==ti||R.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Q(B,R){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",y));let st=R.source,ht=u.get(st);ht===void 0&&(ht={},u.set(st,ht));let rt=z(R);if(rt!==B.__cacheKey){ht[rt]===void 0&&(ht[rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ht[rt].usedTimes++;let Rt=ht[B.__cacheKey];Rt!==void 0&&(ht[B.__cacheKey].usedTimes--,Rt.usedTimes===0&&T(R)),B.__cacheKey=rt,B.__webglTexture=ht[rt].texture}return $}function ut(B,R,$){return Math.floor(Math.floor(B/$)/R)}function W(B,R,$,st){let rt=B.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,$,st,R.data);else{rt.sort((pt,Tt)=>pt.start-Tt.start);let Rt=0;for(let pt=1;pt<rt.length;pt++){let Tt=rt[Rt],Gt=rt[pt],kt=Tt.start+Tt.count,It=ut(Gt.start,R.width,4),te=ut(Tt.start,R.width,4);Gt.start<=kt+1&&It===te&&ut(Gt.start+Gt.count-1,R.width,4)===It?Tt.count=Math.max(Tt.count,Gt.start+Gt.count-Tt.start):(++Rt,rt[Rt]=Gt)}rt.length=Rt+1;let _t=s.getParameter(s.UNPACK_ROW_LENGTH),Lt=s.getParameter(s.UNPACK_SKIP_PIXELS),zt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let pt=0,Tt=rt.length;pt<Tt;pt++){let Gt=rt[pt],kt=Math.floor(Gt.start/4),It=Math.ceil(Gt.count/4),te=kt%R.width,Y=Math.floor(kt/R.width),St=It,At=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(s.TEXTURE_2D,0,te,Y,St,At,$,st,R.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,_t),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,zt)}}function O(B,R,$){let st=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=s.TEXTURE_3D);let ht=Q(B,R),rt=R.source;e.bindTexture(st,B.__webglTexture,s.TEXTURE0+$);let Rt=n.get(rt);if(rt.version!==Rt.__version||ht===!0){e.activeTexture(s.TEXTURE0+$);let _t=oe.getPrimaries(oe.workingColorSpace),Lt=R.colorSpace===mi?null:oe.getPrimaries(R.colorSpace),zt=R.colorSpace===mi||_t===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let pt=x(R.image,!1,i.maxTextureSize);pt=Dt(R,pt);let Tt=r.convert(R.format,R.colorSpace),Gt=r.convert(R.type),kt=_(R.internalFormat,Tt,Gt,R.colorSpace,R.isVideoTexture);Z(st,R);let It,te=R.mipmaps,Y=R.isVideoTexture!==!0,St=Rt.__version===void 0||ht===!0,At=rt.dataReady,Bt=A(R,pt);if(R.isDepthTexture)kt=w(R.format===bo,R.type),St&&(Y?e.texStorage2D(s.TEXTURE_2D,1,kt,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,kt,pt.width,pt.height,0,Tt,Gt,null));else if(R.isDataTexture)if(te.length>0){Y&&St&&e.texStorage2D(s.TEXTURE_2D,Bt,kt,te[0].width,te[0].height);for(let wt=0,ft=te.length;wt<ft;wt++)It=te[wt],Y?At&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,It.width,It.height,Tt,Gt,It.data):e.texImage2D(s.TEXTURE_2D,wt,kt,It.width,It.height,0,Tt,Gt,It.data);R.generateMipmaps=!1}else Y?(St&&e.texStorage2D(s.TEXTURE_2D,Bt,kt,pt.width,pt.height),At&&W(R,pt,Tt,Gt)):e.texImage2D(s.TEXTURE_2D,0,kt,pt.width,pt.height,0,Tt,Gt,pt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,kt,te[0].width,te[0].height,pt.depth);for(let wt=0,ft=te.length;wt<ft;wt++)if(It=te[wt],R.format!==qe)if(Tt!==null)if(Y){if(At)if(R.layerUpdates.size>0){let Vt=Wd(It.width,It.height,R.format,R.type);for(let Kt of R.layerUpdates){let be=It.data.subarray(Kt*Vt/It.data.BYTES_PER_ELEMENT,(Kt+1)*Vt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,Kt,It.width,It.height,1,Tt,be)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,It.width,It.height,pt.depth,Tt,It.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,wt,kt,It.width,It.height,pt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,It.width,It.height,pt.depth,Tt,Gt,It.data):e.texImage3D(s.TEXTURE_2D_ARRAY,wt,kt,It.width,It.height,pt.depth,0,Tt,Gt,It.data)}else{Y&&St&&e.texStorage2D(s.TEXTURE_2D,Bt,kt,te[0].width,te[0].height);for(let wt=0,ft=te.length;wt<ft;wt++)It=te[wt],R.format!==qe?Tt!==null?Y?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,wt,0,0,It.width,It.height,Tt,It.data):e.compressedTexImage2D(s.TEXTURE_2D,wt,kt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?At&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,It.width,It.height,Tt,Gt,It.data):e.texImage2D(s.TEXTURE_2D,wt,kt,It.width,It.height,0,Tt,Gt,It.data)}else if(R.isDataArrayTexture)if(Y){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,kt,pt.width,pt.height,pt.depth),At)if(R.layerUpdates.size>0){let wt=Wd(pt.width,pt.height,R.format,R.type);for(let ft of R.layerUpdates){let Vt=pt.data.subarray(ft*wt/pt.data.BYTES_PER_ELEMENT,(ft+1)*wt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,pt.width,pt.height,1,Tt,Gt,Vt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Gt,pt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,pt.width,pt.height,pt.depth,0,Tt,Gt,pt.data);else if(R.isData3DTexture)Y?(St&&e.texStorage3D(s.TEXTURE_3D,Bt,kt,pt.width,pt.height,pt.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Gt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,kt,pt.width,pt.height,pt.depth,0,Tt,Gt,pt.data);else if(R.isFramebufferTexture){if(St)if(Y)e.texStorage2D(s.TEXTURE_2D,Bt,kt,pt.width,pt.height);else{let wt=pt.width,ft=pt.height;for(let Vt=0;Vt<Bt;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,kt,wt,ft,0,Tt,Gt,null),wt>>=1,ft>>=1}}else if(te.length>0){if(Y&&St){let wt=Ft(te[0]);e.texStorage2D(s.TEXTURE_2D,Bt,kt,wt.width,wt.height)}for(let wt=0,ft=te.length;wt<ft;wt++)It=te[wt],Y?At&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,Tt,Gt,It):e.texImage2D(s.TEXTURE_2D,wt,kt,Tt,Gt,It);R.generateMipmaps=!1}else if(Y){if(St){let wt=Ft(pt);e.texStorage2D(s.TEXTURE_2D,Bt,kt,wt.width,wt.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Gt,pt)}else e.texImage2D(s.TEXTURE_2D,0,kt,Tt,Gt,pt);g(R)&&m(st),Rt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function H(B,R,$){if(R.image.length!==6)return;let st=Q(B,R),ht=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+$);let rt=n.get(ht);if(ht.version!==rt.__version||st===!0){e.activeTexture(s.TEXTURE0+$);let Rt=oe.getPrimaries(oe.workingColorSpace),_t=R.colorSpace===mi?null:oe.getPrimaries(R.colorSpace),Lt=R.colorSpace===mi||Rt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let zt=R.isCompressedTexture||R.image[0].isCompressedTexture,pt=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let ft=0;ft<6;ft++)!zt&&!pt?Tt[ft]=x(R.image[ft],!0,i.maxCubemapSize):Tt[ft]=pt?R.image[ft].image:R.image[ft],Tt[ft]=Dt(R,Tt[ft]);let Gt=Tt[0],kt=r.convert(R.format,R.colorSpace),It=r.convert(R.type),te=_(R.internalFormat,kt,It,R.colorSpace),Y=R.isVideoTexture!==!0,St=rt.__version===void 0||st===!0,At=ht.dataReady,Bt=A(R,Gt);Z(s.TEXTURE_CUBE_MAP,R);let wt;if(zt){Y&&St&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,te,Gt.width,Gt.height);for(let ft=0;ft<6;ft++){wt=Tt[ft].mipmaps;for(let Vt=0;Vt<wt.length;Vt++){let Kt=wt[Vt];R.format!==qe?kt!==null?Y?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Kt.width,Kt.height,kt,Kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,te,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Kt.width,Kt.height,kt,It,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,te,Kt.width,Kt.height,0,kt,It,Kt.data)}}}else{if(wt=R.mipmaps,Y&&St){wt.length>0&&Bt++;let ft=Ft(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,te,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(pt){Y?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Tt[ft].width,Tt[ft].height,kt,It,Tt[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,Tt[ft].width,Tt[ft].height,0,kt,It,Tt[ft].data);for(let Vt=0;Vt<wt.length;Vt++){let be=wt[Vt].image[ft].image;Y?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,be.width,be.height,kt,It,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,te,be.width,be.height,0,kt,It,be.data)}}else{Y?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,kt,It,Tt[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,te,kt,It,Tt[ft]);for(let Vt=0;Vt<wt.length;Vt++){let Kt=wt[Vt];Y?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,kt,It,Kt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,te,kt,It,Kt.image[ft])}}}g(R)&&m(s.TEXTURE_CUBE_MAP),rt.__version=ht.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function q(B,R,$,st,ht,rt){let Rt=r.convert($.format,$.colorSpace),_t=r.convert($.type),Lt=_($.internalFormat,Rt,_t,$.colorSpace),zt=n.get(R),pt=n.get($);if(pt.__renderTarget=R,!zt.__hasExternalTextures){let Tt=Math.max(1,R.width>>rt),Gt=Math.max(1,R.height>>rt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,rt,Lt,Tt,Gt,R.depth,0,Rt,_t,null):e.texImage2D(ht,rt,Lt,Tt,Gt,0,Rt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,B),dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ht,pt.__webglTexture,0,xt(R)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ht,pt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(B,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,B),R.depthBuffer){let st=R.depthTexture,ht=st&&st.isDepthTexture?st.type:null,rt=w(R.stencilBuffer,ht),Rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=xt(R);dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,rt,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,rt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,rt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,B)}else{let st=R.textures;for(let ht=0;ht<st.length;ht++){let rt=st[ht],Rt=r.convert(rt.format,rt.colorSpace),_t=r.convert(rt.type),Lt=_(rt.internalFormat,Rt,_t,rt.colorSpace),zt=xt(R);$&&dt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Lt,R.width,R.height):dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,Lt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(R.depthTexture);st.__renderTarget=R,(!st.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let ht=st.__webglTexture,rt=xt(R);if(R.depthTexture.format===io)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0);else if(R.depthTexture.format===bo)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function mt(B){let R=n.get(B),$=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let st=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){let ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=st}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let st=B.texture.mipmaps;st&&st.length>0?it(R.__webglFramebuffer[0],B):it(R.__webglFramebuffer,B)}else if($){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=s.createRenderbuffer(),nt(R.__webglDepthbuffer[st],B,!1);else{let ht=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,rt)}}else{let st=B.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),nt(R.__webglDepthbuffer,B,!1);else{let ht=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,rt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(B,R,$){let st=n.get(B);R!==void 0&&q(st.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&mt(B)}function U(B){let R=B.texture,$=n.get(B),st=n.get(R);B.addEventListener("dispose",b);let ht=B.textures,rt=B.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=R.version,o.memory.textures++),rt){$.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[_t]=[];for(let Lt=0;Lt<R.mipmaps.length;Lt++)$.__webglFramebuffer[_t][Lt]=s.createFramebuffer()}else $.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let _t=0;_t<R.mipmaps.length;_t++)$.__webglFramebuffer[_t]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let _t=0,Lt=ht.length;_t<Lt;_t++){let zt=n.get(ht[_t]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&dt(B)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _t=0;_t<ht.length;_t++){let Lt=ht[_t];$.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[_t]);let zt=r.convert(Lt.format,Lt.colorSpace),pt=r.convert(Lt.type),Tt=_(Lt.internalFormat,zt,pt,Lt.colorSpace,B.isXRRenderTarget===!0),Gt=xt(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Tt,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,$.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),nt($.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Z(s.TEXTURE_CUBE_MAP,R);for(let _t=0;_t<6;_t++)if(R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)q($.__webglFramebuffer[_t][Lt],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt);else q($.__webglFramebuffer[_t],B,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let _t=0,Lt=ht.length;_t<Lt;_t++){let zt=ht[_t],pt=n.get(zt),Tt=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),Z(Tt,zt),q($.__webglFramebuffer,B,zt,s.COLOR_ATTACHMENT0+_t,Tt,0),g(zt)&&m(Tt)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_t=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,st.__webglTexture),Z(_t,R),R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)q($.__webglFramebuffer[Lt],B,R,s.COLOR_ATTACHMENT0,_t,Lt);else q($.__webglFramebuffer,B,R,s.COLOR_ATTACHMENT0,_t,0);g(R)&&m(_t),e.unbindTexture()}B.depthBuffer&&mt(B)}function ot(B){let R=B.textures;for(let $=0,st=R.length;$<st;$++){let ht=R[$];if(g(ht)){let rt=v(B),Rt=n.get(ht).__webglTexture;e.bindTexture(rt,Rt),m(rt),e.unbindTexture()}}}let et=[],tt=[];function lt(B){if(B.samples>0){if(dt(B)===!1){let R=B.textures,$=B.width,st=B.height,ht=s.COLOR_BUFFER_BIT,rt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(B),_t=R.length>1;if(_t)for(let zt=0;zt<R.length;zt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Lt=B.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<R.length;zt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let pt=n.get(R[zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pt,0)}s.blitFramebuffer(0,0,$,st,0,0,$,st,ht,s.NEAREST),c===!0&&(et.length=0,tt.length=0,et.push(s.COLOR_ATTACHMENT0+zt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(et.push(rt),tt.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let zt=0;zt<R.length;zt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let pt=n.get(R[zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function xt(B){return Math.min(i.maxSamples,B.samples)}function dt(B){let R=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(B){let R=o.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function Dt(B,R){let $=B.colorSpace,st=B.format,ht=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==$s&&$!==mi&&(oe.getTransfer($)===pe?(st!==qe||ht!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Ft(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=bt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=dt}function Fb(s,t){function e(n,i=mi){let r,o=oe.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rd)return s.BYTE;if(n===Id)return s.SHORT;if(n===vo)return s.UNSIGNED_SHORT;if(n===Hl)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===Li)return s.HALF_FLOAT;if(n===Fd)return s.ALPHA;if(n===Dd)return s.RGB;if(n===qe)return s.RGBA;if(n===io)return s.DEPTH_COMPONENT;if(n===bo)return s.DEPTH_STENCIL;if(n===ql)return s.RED;if(n===Xl)return s.RED_INTEGER;if(n===Nd)return s.RG;if(n===Yl)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Ya||n===ja||n===Za||n===$a)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===$l||n===Kl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===th)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gh||n===xh||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gh)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===_h||n===bh||n===wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Db,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Ji{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new sf,m={},v=e.getContextAttributes(),_=null,w=null,A=[],y=[],b=new yt,M=null,T=new en;T.viewport=new ce;let S=new en;S.viewport=new ce;let E=[T,S],I=new Il,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let H=A[O];return H===void 0&&(H=new ho,A[O]=H),H.getTargetRaySpace()},this.getControllerGrip=function(O){let H=A[O];return H===void 0&&(H=new ho,A[O]=H),H.getGripSpace()},this.getHand=function(O){let H=A[O];return H===void 0&&(H=new ho,A[O]=H),H.getHandSpace()};function N(O){let H=y.indexOf(O.inputSource);if(H===-1)return;let q=A[H];q!==void 0&&(q.update(O.inputSource,O.frame,l||o),q.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",G);for(let O=0;O<A.length;O++){let H=y[O];H!==null&&(y[O]=null,A[O].disconnect(H))}C=null,z=null,g.reset();for(let O in m)delete m[O];t.setRenderTarget(_),f=null,u=null,d=null,i=null,w=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",L),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,nt=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=v.stencil?bo:io,nt=v.stencil?_o:pi);let mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Jn(u.textureWidth,u.textureHeight,{format:qe,type:bn,depthTexture:new _s(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Jn(f.framebufferWidth,f.framebufferHeight,{format:qe,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(O){for(let H=0;H<O.removed.length;H++){let q=O.removed[H],nt=y.indexOf(q);nt>=0&&(y[nt]=null,A[nt].disconnect(q))}for(let H=0;H<O.added.length;H++){let q=O.added[H],nt=y.indexOf(q);if(nt===-1){for(let mt=0;mt<A.length;mt++)if(mt>=y.length){y.push(q),nt=mt;break}else if(y[mt]===null){y[mt]=q,nt=mt;break}if(nt===-1)break}let it=A[nt];it&&it.connect(q)}}let F=new V,k=new V;function X(O,H,q){F.setFromMatrixPosition(H.matrixWorld),k.setFromMatrixPosition(q.matrixWorld);let nt=F.distanceTo(k),it=H.projectionMatrix.elements,mt=q.projectionMatrix.elements,bt=it[14]/(it[10]-1),U=it[14]/(it[10]+1),ot=(it[9]+1)/it[5],et=(it[9]-1)/it[5],tt=(it[8]-1)/it[0],lt=(mt[8]+1)/mt[0],xt=bt*tt,dt=bt*lt,gt=nt/(-tt+lt),Dt=gt*-tt;if(H.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Dt),O.translateZ(gt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),it[10]===-1)O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ft=bt+gt,B=U+gt,R=xt-Dt,$=dt+(nt-Dt),st=ot*U/B*Ft,ht=et*U/B*Ft;O.projectionMatrix.makePerspective(R,$,st,ht,Ft,B),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function j(O,H){H===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(H.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let H=O.near,q=O.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(q=g.depthFar)),I.near=S.near=T.near=H,I.far=S.far=T.far=q,(C!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,z=I.far),I.layers.mask=O.layers.mask|6,T.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let nt=O.parent,it=I.cameras;j(I,nt);for(let mt=0;mt<it.length;mt++)j(it[mt],nt);it.length===2?X(I,T,S):I.projectionMatrix.copy(T.projectionMatrix),Z(O,I,nt)};function Z(O,H,q){q===null?O.matrix.copy(H.matrixWorld):(O.matrix.copy(q.matrixWorld),O.matrix.invert(),O.matrix.multiply(H.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=so*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(O){return m[O]};let Q=null;function ut(O,H){if(h=H.getViewerPose(l||o),p=H,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let nt=!1;q.length!==I.cameras.length&&(I.cameras.length=0,nt=!0);for(let U=0;U<q.length;U++){let ot=q[U],et=null;if(f!==null)et=f.getViewport(ot);else{let lt=d.getViewSubImage(u,ot);et=lt.viewport,U===0&&(t.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(w))}let tt=E[U];tt===void 0&&(tt=new en,tt.layers.enable(U),tt.viewport=new ce,E[U]=tt),tt.matrix.fromArray(ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),U===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),nt===!0&&I.cameras.push(tt)}let it=i.enabledFeatures;if(it&&it.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(q[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<q.length;U++){let ot=q[U].camera;if(ot){let et=m[ot];et||(et=new Sa,m[ot]=et);let tt=d.getCameraImage(ot);et.sourceTexture=tt}}}}for(let q=0;q<A.length;q++){let nt=y[q],it=A[q];nt!==null&&it!==void 0&&it.update(nt,H,l||o)}Q&&Q(O,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let W=new ym;W.setAnimationLoop(ut),this.setAnimationLoop=function(O){Q=O},this.dispose=function(){}}},hr=new Je,zb=new ie;function Bb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,kd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,w=v.envMapRotation;_&&(g.envMap.value=_,hr.copy(w),hr.x*=-1,hr.y*=-1,hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(hr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ub(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let w=_.program;n.uniformBlockBinding(v,w)}function l(v,_){let w=i[v.id];w===void 0&&(p(v),w=h(v),i[v.id]=w,v.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(v,A);let y=t.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){let _=d();v.__bindingPointIndex=_;let w=s.createBuffer(),A=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,A,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,w),w}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=i[v.id],w=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let y=0,b=w.length;y<b;y++){let M=Array.isArray(w[y])?w[y]:[w[y]];for(let T=0,S=M.length;T<S;T++){let E=M[T];if(f(E,y,T,A)===!0){let I=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],z=0;for(let N=0;N<C.length;N++){let L=C[N],G=x(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,I+z,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,z),z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,w,A){let y=v.value,b=_+"_"+w;if(A[b]===void 0)return typeof y=="number"||typeof y=="boolean"?A[b]=y:A[b]=y.clone(),!0;{let M=A[b];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return A[b]=y,!0}else if(M.equals(y)===!1)return M.copy(y),!0}return!1}function p(v){let _=v.uniforms,w=0,A=16;for(let b=0,M=_.length;b<M;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,E=T.length;S<E;S++){let I=T[S],C=Array.isArray(I.value)?I.value:[I.value];for(let z=0,N=C.length;z<N;z++){let L=C[z],G=x(L),F=w%A,k=F%G.boundary,X=F+k;w+=k,X!==0&&A-X<G.storage&&(w+=A-X),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=G.storage}}}let y=w%A;return y>0&&(w+=A-y),v.__size=w,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Ah=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1;this._outputColorSpace=xe;let y=0,b=0,M=null,T=-1,S=null,E=new ce,I=new ce,C=null,z=new Xt(0),N=0,L=e.width,G=e.height,F=1,k=null,X=null,j=new ce(0,0,L,G),Z=new ce(0,0,L,G),Q=!1,ut=new fo,W=!1,O=!1,H=new ie,q=new V,nt=new ce,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function bt(){return M===null?F:1}let U=n;function ot(D,K){return e.getContext(D,K)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let K="webgl2";if(U=ot(K,D),U===null)throw ot(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let et,tt,lt,xt,dt,gt,Dt,Ft,B,R,$,st,ht,rt,Rt,_t,Lt,zt,pt,Tt,Gt,kt,It,te;function Y(){et=new n_(U),et.init(),kt=new Fb(U,et),tt=new Z2(U,et,t,kt),lt=new Pb(U,et),tt.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),xt=new r_(U),dt=new yb,gt=new Lb(U,et,lt,dt,tt,kt,xt),Dt=new K2(w),Ft=new e_(w),B=new uy(U),It=new Y2(U,B),R=new i_(U,B,xt,It),$=new a_(U,R,B,xt),pt=new o_(U,tt,gt),_t=new $2(dt),st=new xb(w,Dt,Ft,et,tt,It,_t),ht=new Bb(w,dt),rt=new _b,Rt=new Ab(et),zt=new X2(w,Dt,Ft,lt,$,f,c),Lt=new Rb(w,$,tt),te=new Ub(U,xt,tt,lt),Tt=new j2(U,et,xt),Gt=new s_(U,et,xt),xt.programs=st.programs,w.capabilities=tt,w.extensions=et,w.properties=dt,w.renderLists=rt,w.shadowMap=Lt,w.state=lt,w.info=xt}Y();let St=new rf(w,U);this.xr=St,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(L,G,!1))},this.getSize=function(D){return D.set(L,G)},this.setSize=function(D,K,at=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,G=K,e.width=Math.floor(D*F),e.height=Math.floor(K*F),at===!0&&(e.style.width=D+"px",e.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(L*F,G*F).floor()},this.setDrawingBufferSize=function(D,K,at){L=D,G=K,F=at,e.width=Math.floor(D*at),e.height=Math.floor(K*at),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(j)},this.setViewport=function(D,K,at,ct){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,K,at,ct),lt.viewport(E.copy(j).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(Z)},this.setScissor=function(D,K,at,ct){D.isVector4?Z.set(D.x,D.y,D.z,D.w):Z.set(D,K,at,ct),lt.scissor(I.copy(Z).multiplyScalar(F).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(D){lt.setScissorTest(Q=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,at=!0){let ct=0;if(D){let J=!1;if(M!==null){let Mt=M.texture.format;J=Mt===jl||Mt===Yl||Mt===Xl}if(J){let Mt=M.texture.type,Pt=Mt===bn||Mt===pi||Mt===vo||Mt===_o||Mt===Gl||Mt===Wl,Ot=zt.getClearColor(),Nt=zt.getClearAlpha(),qt=Ot.r,Yt=Ot.g,Ht=Ot.b;Pt?(p[0]=qt,p[1]=Yt,p[2]=Ht,p[3]=Nt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=qt,x[1]=Yt,x[2]=Ht,x[3]=Nt,U.clearBufferiv(U.COLOR,0,x))}else ct|=U.COLOR_BUFFER_BIT}K&&(ct|=U.DEPTH_BUFFER_BIT),at&&(ct|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),zt.dispose(),rt.dispose(),Rt.dispose(),dt.dispose(),Dt.dispose(),Ft.dispose(),$.dispose(),It.dispose(),te.dispose(),st.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ti),St.removeEventListener("sessionend",up),ks.stop()};function At(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=xt.autoReset,K=Lt.enabled,at=Lt.autoUpdate,ct=Lt.needsUpdate,J=Lt.type;Y(),xt.autoReset=D,Lt.enabled=K,Lt.autoUpdate=at,Lt.needsUpdate=ct,Lt.type=J}function wt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){let K=D.target;K.removeEventListener("dispose",ft),Vt(K)}function Vt(D){Kt(D),dt.remove(D)}function Kt(D){let K=dt.get(D).programs;K!==void 0&&(K.forEach(function(at){st.releaseProgram(at)}),D.isShaderMaterial&&st.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,at,ct,J,Mt){K===null&&(K=it);let Pt=J.isMesh&&J.matrixWorld.determinant()<0,Ot=Lg(D,K,at,ct,J);lt.setMaterial(ct,Pt);let Nt=at.index,qt=1;if(ct.wireframe===!0){if(Nt=R.getWireframeAttribute(at),Nt===void 0)return;qt=2}let Yt=at.drawRange,Ht=at.attributes.position,se=Yt.start*qt,me=(Yt.start+Yt.count)*qt;Mt!==null&&(se=Math.max(se,Mt.start*qt),me=Math.min(me,(Mt.start+Mt.count)*qt)),Nt!==null?(se=Math.max(se,0),me=Math.min(me,Nt.count)):Ht!=null&&(se=Math.max(se,0),me=Math.min(me,Ht.count));let Ne=me-se;if(Ne<0||Ne===1/0)return;It.setup(J,ct,Ot,at,Nt);let Me,ge=Tt;if(Nt!==null&&(Me=B.get(Nt),ge=Gt,ge.setIndex(Me)),J.isMesh)ct.wireframe===!0?(lt.setLineWidth(ct.wireframeLinewidth*bt()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(J.isLine){let Wt=ct.linewidth;Wt===void 0&&(Wt=1),lt.setLineWidth(Wt*bt()),J.isLineSegments?ge.setMode(U.LINES):J.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else J.isPoints?ge.setMode(U.POINTS):J.isSprite&&ge.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ge.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Wt=J._multiDrawStarts,Ie=J._multiDrawCounts,ae=J._multiDrawCount,Nn=Nt?B.get(Nt).bytesPerElement:1,Vr=dt.get(ct).currentProgram.getUniforms();for(let zn=0;zn<ae;zn++)Vr.setValue(U,"_gl_DrawID",zn),ge.render(Wt[zn]/Nn,Ie[zn])}else if(J.isInstancedMesh)ge.renderInstances(se,Ne,J.count);else if(at.isInstancedBufferGeometry){let Wt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ie=Math.min(at.instanceCount,Wt);ge.renderInstances(se,Ne,Ie)}else ge.render(se,Ne)};function be(D,K,at){D.transparent===!0&&D.side===ln&&D.forceSinglePass===!1?(D.side=_n,D.needsUpdate=!0,Dc(D,K,at),D.side=Ki,D.needsUpdate=!0,Dc(D,K,at),D.side=ln):Dc(D,K,at)}this.compile=function(D,K,at=null){at===null&&(at=D),m=Rt.get(at),m.init(K),_.push(m),at.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),D!==at&&D.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let ct=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){let Ot=Mt[Pt];be(Ot,at,J),ct.add(Ot)}else be(Mt,at,J),ct.add(Mt)}),m=_.pop(),ct},this.compileAsync=function(D,K,at=null){let ct=this.compile(D,K,at);return new Promise(J=>{function Mt(){if(ct.forEach(function(Pt){dt.get(Pt).currentProgram.isReady()&&ct.delete(Pt)}),ct.size===0){J(D);return}setTimeout(Mt,10)}et.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ue=null;function Wi(D){ue&&ue(D)}function Ti(){ks.stop()}function up(){ks.start()}let ks=new ym;ks.setAnimationLoop(Wi),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(D){ue=D,St.setAnimationLoop(D),D===null?ks.stop():ks.start()},St.addEventListener("sessionstart",Ti),St.addEventListener("sessionend",up),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(K),K=St.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,K,M),m=Rt.get(D,_.length),m.init(K),_.push(m),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ut.setFromProjectionMatrix(H,hi,K.reversedDepth),O=this.localClippingEnabled,W=_t.init(this.clippingPlanes,O),g=rt.get(D,v.length),g.init(),v.push(g),St.enabled===!0&&St.isPresenting===!0){let Mt=w.xr.getDepthSensingMesh();Mt!==null&&Fu(Mt,K,-1/0,w.sortObjects)}Fu(D,K,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(k,X),mt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,mt&&zt.addToRenderList(g,D),this.info.render.frame++,W===!0&&_t.beginShadows();let at=m.state.shadowsArray;Lt.render(at,D,K),W===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=g.opaque,J=g.transmissive;if(m.setupLights(),K.isArrayCamera){let Mt=K.cameras;if(J.length>0)for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++){let Nt=Mt[Pt];fp(ct,J,D,Nt)}mt&&zt.render(D);for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++){let Nt=Mt[Pt];dp(g,D,Nt,Nt.viewport)}}else J.length>0&&fp(ct,J,D,K),mt&&zt.render(D),dp(g,D,K);M!==null&&b===0&&(gt.updateMultisampleRenderTarget(M),gt.updateRenderTargetMipmap(M)),D.isScene===!0&&D.onAfterRender(w,D,K),It.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],W===!0&&_t.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Fu(D,K,at,ct){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)at=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ut.intersectsSprite(D)){ct&&nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(H);let Pt=$.update(D),Ot=D.material;Ot.visible&&g.push(D,Pt,Ot,at,nt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ut.intersectsObject(D))){let Pt=$.update(D),Ot=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),nt.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),nt.copy(Pt.boundingSphere.center)),nt.applyMatrix4(D.matrixWorld).applyMatrix4(H)),Array.isArray(Ot)){let Nt=Pt.groups;for(let qt=0,Yt=Nt.length;qt<Yt;qt++){let Ht=Nt[qt],se=Ot[Ht.materialIndex];se&&se.visible&&g.push(D,Pt,se,at,nt.z,Ht)}}else Ot.visible&&g.push(D,Pt,Ot,at,nt.z,null)}}let Mt=D.children;for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++)Fu(Mt[Pt],K,at,ct)}function dp(D,K,at,ct){let J=D.opaque,Mt=D.transmissive,Pt=D.transparent;m.setupLightsView(at),W===!0&&_t.setGlobalState(w.clippingPlanes,at),ct&&lt.viewport(E.copy(ct)),J.length>0&&Fc(J,K,at),Mt.length>0&&Fc(Mt,K,at),Pt.length>0&&Fc(Pt,K,at),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function fp(D,K,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ct.id]===void 0&&(m.state.transmissionRenderTarget[ct.id]=new Jn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Li:bn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let Mt=m.state.transmissionRenderTarget[ct.id],Pt=ct.viewport||E;Mt.setSize(Pt.z*w.transmissionResolutionScale,Pt.w*w.transmissionResolutionScale);let Ot=w.getRenderTarget(),Nt=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(Mt),w.getClearColor(z),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),mt&&zt.render(at);let Yt=w.toneMapping;w.toneMapping=ts;let Ht=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),m.setupLightsView(ct),W===!0&&_t.setGlobalState(w.clippingPlanes,ct),Fc(D,at,ct),gt.updateMultisampleRenderTarget(Mt),gt.updateRenderTargetMipmap(Mt),et.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let me=0,Ne=K.length;me<Ne;me++){let Me=K[me],ge=Me.object,Wt=Me.geometry,Ie=Me.material,ae=Me.group;if(Ie.side===ln&&ge.layers.test(ct.layers)){let Nn=Ie.side;Ie.side=_n,Ie.needsUpdate=!0,pp(ge,at,ct,Wt,Ie,ae),Ie.side=Nn,Ie.needsUpdate=!0,se=!0}}se===!0&&(gt.updateMultisampleRenderTarget(Mt),gt.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Ot,Nt,qt),w.setClearColor(z,N),Ht!==void 0&&(ct.viewport=Ht),w.toneMapping=Yt}function Fc(D,K,at){let ct=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Mt=D.length;J<Mt;J++){let Pt=D[J],Ot=Pt.object,Nt=Pt.geometry,qt=Pt.group,Yt=Pt.material;Yt.allowOverride===!0&&ct!==null&&(Yt=ct),Ot.layers.test(at.layers)&&pp(Ot,K,at,Nt,Yt,qt)}}function pp(D,K,at,ct,J,Mt){D.onBeforeRender(w,K,at,ct,J,Mt),D.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(w,K,at,ct,D,Mt),J.transparent===!0&&J.side===ln&&J.forceSinglePass===!1?(J.side=_n,J.needsUpdate=!0,w.renderBufferDirect(at,K,ct,J,D,Mt),J.side=Ki,J.needsUpdate=!0,w.renderBufferDirect(at,K,ct,J,D,Mt),J.side=ln):w.renderBufferDirect(at,K,ct,J,D,Mt),D.onAfterRender(w,K,at,ct,J,Mt)}function Dc(D,K,at){K.isScene!==!0&&(K=it);let ct=dt.get(D),J=m.state.lights,Mt=m.state.shadowsArray,Pt=J.state.version,Ot=st.getParameters(D,J.state,Mt,K,at),Nt=st.getProgramCacheKey(Ot),qt=ct.programs;ct.environment=D.isMeshStandardMaterial?K.environment:null,ct.fog=K.fog,ct.envMap=(D.isMeshStandardMaterial?Ft:Dt).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,qt===void 0&&(D.addEventListener("dispose",ft),qt=new Map,ct.programs=qt);let Yt=qt.get(Nt);if(Yt!==void 0){if(ct.currentProgram===Yt&&ct.lightsStateVersion===Pt)return gp(D,Ot),Yt}else Ot.uniforms=st.getUniforms(D),D.onBeforeCompile(Ot,w),Yt=st.acquireProgram(Ot,Nt),qt.set(Nt,Yt),ct.uniforms=Ot.uniforms;let Ht=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),gp(D,Ot),ct.needsLights=Dg(D),ct.lightsStateVersion=Pt,ct.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.lightProbe.value=J.state.probe,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.directionalShadowMap.value=J.state.directionalShadowMap,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotShadowMap.value=J.state.spotShadowMap,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMap.value=J.state.pointShadowMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),ct.currentProgram=Yt,ct.uniformsList=null,Yt}function mp(D){if(D.uniformsList===null){let K=D.currentProgram.getUniforms();D.uniformsList=So.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function gp(D,K){let at=dt.get(D);at.outputColorSpace=K.outputColorSpace,at.batching=K.batching,at.batchingColor=K.batchingColor,at.instancing=K.instancing,at.instancingColor=K.instancingColor,at.instancingMorph=K.instancingMorph,at.skinning=K.skinning,at.morphTargets=K.morphTargets,at.morphNormals=K.morphNormals,at.morphColors=K.morphColors,at.morphTargetsCount=K.morphTargetsCount,at.numClippingPlanes=K.numClippingPlanes,at.numIntersection=K.numClipIntersection,at.vertexAlphas=K.vertexAlphas,at.vertexTangents=K.vertexTangents,at.toneMapping=K.toneMapping}function Lg(D,K,at,ct,J){K.isScene!==!0&&(K=it),gt.resetTextureUnits();let Mt=K.fog,Pt=ct.isMeshStandardMaterial?K.environment:null,Ot=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:$s,Nt=(ct.isMeshStandardMaterial?Ft:Dt).get(ct.envMap||Pt),qt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Yt=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ht=!!at.morphAttributes.position,se=!!at.morphAttributes.normal,me=!!at.morphAttributes.color,Ne=ts;ct.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ne=w.toneMapping);let Me=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ge=Me!==void 0?Me.length:0,Wt=dt.get(ct),Ie=m.state.lights;if(W===!0&&(O===!0||D!==S)){let mn=D===S&&ct.id===T;_t.setState(ct,D,mn)}let ae=!1;ct.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ie.state.version||Wt.outputColorSpace!==Ot||J.isBatchedMesh&&Wt.batching===!1||!J.isBatchedMesh&&Wt.batching===!0||J.isBatchedMesh&&Wt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Wt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Wt.instancing===!1||!J.isInstancedMesh&&Wt.instancing===!0||J.isSkinnedMesh&&Wt.skinning===!1||!J.isSkinnedMesh&&Wt.skinning===!0||J.isInstancedMesh&&Wt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Wt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Wt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Wt.instancingMorph===!1&&J.morphTexture!==null||Wt.envMap!==Nt||ct.fog===!0&&Wt.fog!==Mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==_t.numPlanes||Wt.numIntersection!==_t.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==Yt||Wt.morphTargets!==Ht||Wt.morphNormals!==se||Wt.morphColors!==me||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==ge)&&(ae=!0):(ae=!0,Wt.__version=ct.version);let Nn=Wt.currentProgram;ae===!0&&(Nn=Dc(ct,K,J));let Vr=!1,zn=!1,jo=!1,Pe=Nn.getUniforms(),jn=Wt.uniforms;if(lt.useProgram(Nn.program)&&(Vr=!0,zn=!0,jo=!0),ct.id!==T&&(T=ct.id,zn=!0),Vr||S!==D){lt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Pe.setValue(U,"projectionMatrix",D.projectionMatrix),Pe.setValue(U,"viewMatrix",D.matrixWorldInverse);let Rn=Pe.map.cameraPosition;Rn!==void 0&&Rn.setValue(U,q.setFromMatrixPosition(D.matrixWorld)),tt.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,zn=!0,jo=!0)}if(J.isSkinnedMesh){Pe.setOptional(U,J,"bindMatrix"),Pe.setOptional(U,J,"bindMatrixInverse");let mn=J.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Pe.setValue(U,"boneTexture",mn.boneTexture,gt))}J.isBatchedMesh&&(Pe.setOptional(U,J,"batchingTexture"),Pe.setValue(U,"batchingTexture",J._matricesTexture,gt),Pe.setOptional(U,J,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",J._indirectTexture,gt),Pe.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",J._colorsTexture,gt));let Zn=at.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&pt.update(J,at,Nn),(zn||Wt.receiveShadow!==J.receiveShadow)&&(Wt.receiveShadow=J.receiveShadow,Pe.setValue(U,"receiveShadow",J.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(jn.envMap.value=Nt,jn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&K.environment!==null&&(jn.envMapIntensity.value=K.environmentIntensity),zn&&(Pe.setValue(U,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&Fg(jn,jo),Mt&&ct.fog===!0&&ht.refreshFogUniforms(jn,Mt),ht.refreshMaterialUniforms(jn,ct,F,G,m.state.transmissionRenderTarget[D.id]),So.upload(U,mp(Wt),jn,gt)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(So.upload(U,mp(Wt),jn,gt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Pe.setValue(U,"center",J.center),Pe.setValue(U,"modelViewMatrix",J.modelViewMatrix),Pe.setValue(U,"normalMatrix",J.normalMatrix),Pe.setValue(U,"modelMatrix",J.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let mn=ct.uniformsGroups;for(let Rn=0,Du=mn.length;Rn<Du;Rn++){let Vs=mn[Rn];te.update(Vs,Nn),te.bind(Vs,Nn)}}return Nn}function Fg(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Dg(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(D,K,at){let ct=dt.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),dt.get(D.texture).__webglTexture=K,dt.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:at,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){let at=dt.get(D);at.__webglFramebuffer=K,at.__useDefaultFramebuffer=K===void 0};let Ng=U.createFramebuffer();this.setRenderTarget=function(D,K=0,at=0){M=D,y=K,b=at;let ct=!0,J=null,Mt=!1,Pt=!1;if(D){let Nt=dt.get(D);if(Nt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(U.FRAMEBUFFER,null),ct=!1;else if(Nt.__webglFramebuffer===void 0)gt.setupRenderTarget(D);else if(Nt.__hasExternalTextures)gt.rebindTextures(D,dt.get(D.texture).__webglTexture,dt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ht=D.depthTexture;if(Nt.__boundDepthTexture!==Ht){if(Ht!==null&&dt.has(Ht)&&(D.width!==Ht.image.width||D.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(D)}}let qt=D.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Pt=!0);let Yt=dt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[K])?J=Yt[K][at]:J=Yt[K],Mt=!0):D.samples>0&&gt.useMultisampledRTT(D)===!1?J=dt.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?J=Yt[at]:J=Yt,E.copy(D.viewport),I.copy(D.scissor),C=D.scissorTest}else E.copy(j).multiplyScalar(F).floor(),I.copy(Z).multiplyScalar(F).floor(),C=Q;if(at!==0&&(J=Ng),lt.bindFramebuffer(U.FRAMEBUFFER,J)&&ct&&lt.drawBuffers(D,J),lt.viewport(E),lt.scissor(I),lt.setScissorTest(C),Mt){let Nt=dt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Nt.__webglTexture,at)}else if(Pt){let Nt=K;for(let qt=0;qt<D.textures.length;qt++){let Yt=dt.get(D.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,at,Nt)}}else if(D!==null&&at!==0){let Nt=dt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,at)}T=-1},this.readRenderTargetPixels=function(D,K,at,ct,J,Mt,Pt,Ot=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){lt.bindFramebuffer(U.FRAMEBUFFER,Nt);try{let qt=D.textures[Ot],Yt=qt.format,Ht=qt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ct&&at>=0&&at<=D.height-J&&(D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(K,at,ct,J,kt.convert(Yt),kt.convert(Ht),Mt))}finally{let qt=M!==null?dt.get(M).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,K,at,ct,J,Mt,Pt,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(K>=0&&K<=D.width-ct&&at>=0&&at<=D.height-J){lt.bindFramebuffer(U.FRAMEBUFFER,Nt);let qt=D.textures[Ot],Yt=qt.format,Ht=qt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(K,at,ct,J,kt.convert(Yt),kt.convert(Ht),0);let me=M!==null?dt.get(M).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,me);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await V0(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(se),U.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,at=0){let ct=Math.pow(2,-at),J=Math.floor(D.image.width*ct),Mt=Math.floor(D.image.height*ct),Pt=K!==null?K.x:0,Ot=K!==null?K.y:0;gt.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,at,0,0,Pt,Ot,J,Mt),lt.unbindTexture()};let zg=U.createFramebuffer(),Bg=U.createFramebuffer();this.copyTextureToTexture=function(D,K,at=null,ct=null,J=0,Mt=null){Mt===null&&(J!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=J,J=0):Mt=0);let Pt,Ot,Nt,qt,Yt,Ht,se,me,Ne,Me=D.isCompressedTexture?D.mipmaps[Mt]:D.image;if(at!==null)Pt=at.max.x-at.min.x,Ot=at.max.y-at.min.y,Nt=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,Yt=at.min.y,Ht=at.isBox3?at.min.z:0;else{let Zn=Math.pow(2,-J);Pt=Math.floor(Me.width*Zn),Ot=Math.floor(Me.height*Zn),D.isDataArrayTexture?Nt=Me.depth:D.isData3DTexture?Nt=Math.floor(Me.depth*Zn):Nt=1,qt=0,Yt=0,Ht=0}ct!==null?(se=ct.x,me=ct.y,Ne=ct.z):(se=0,me=0,Ne=0);let ge=kt.convert(K.format),Wt=kt.convert(K.type),Ie;K.isData3DTexture?(gt.setTexture3D(K,0),Ie=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(gt.setTexture2DArray(K,0),Ie=U.TEXTURE_2D_ARRAY):(gt.setTexture2D(K,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let ae=U.getParameter(U.UNPACK_ROW_LENGTH),Nn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Vr=U.getParameter(U.UNPACK_SKIP_PIXELS),zn=U.getParameter(U.UNPACK_SKIP_ROWS),jo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);let Pe=D.isDataArrayTexture||D.isData3DTexture,jn=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){let Zn=dt.get(D),mn=dt.get(K),Rn=dt.get(Zn.__renderTarget),Du=dt.get(mn.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let Vs=0;Vs<Nt;Vs++)Pe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(D).__webglTexture,J,Ht+Vs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(K).__webglTexture,Mt,Ne+Vs)),U.blitFramebuffer(qt,Yt,Pt,Ot,se,me,Pt,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||dt.has(D)){let Zn=dt.get(D),mn=dt.get(K);lt.bindFramebuffer(U.READ_FRAMEBUFFER,zg),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bg);for(let Rn=0;Rn<Nt;Rn++)Pe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zn.__webglTexture,J,Ht+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zn.__webglTexture,J),jn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,Mt,Ne+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,Mt),J!==0?U.blitFramebuffer(qt,Yt,Pt,Ot,se,me,Pt,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):jn?U.copyTexSubImage3D(Ie,Mt,se,me,Ne+Rn,qt,Yt,Pt,Ot):U.copyTexSubImage2D(Ie,Mt,se,me,qt,Yt,Pt,Ot);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else jn?D.isDataTexture||D.isData3DTexture?U.texSubImage3D(Ie,Mt,se,me,Ne,Pt,Ot,Nt,ge,Wt,Me.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,Mt,se,me,Ne,Pt,Ot,Nt,ge,Me.data):U.texSubImage3D(Ie,Mt,se,me,Ne,Pt,Ot,Nt,ge,Wt,Me):D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,se,me,Pt,Ot,ge,Wt,Me.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,se,me,Me.width,Me.height,ge,Me.data):U.texSubImage2D(U.TEXTURE_2D,Mt,se,me,Pt,Ot,ge,Wt,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vr),U.pixelStorei(U.UNPACK_SKIP_ROWS,zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jo),Mt===0&&K.generateMipmaps&&U.generateMipmap(Ie),lt.unbindTexture()},this.initRenderTarget=function(D){dt.get(D).__webglFramebuffer===void 0&&gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?gt.setTextureCube(D,0):D.isData3DTexture?gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?gt.setTexture2DArray(D,0):gt.setTexture2D(D,0),lt.unbindTexture()},this.resetState=function(){y=0,b=0,M=null,lt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var{floor:Ob,min:ec,max:Ch,abs:Mm}=Math,Gn=150,Ts=36,fr=108,Eo=Gn*Ts*fr,ic=Gn*Ts,nc=(s,t,e)=>s+Gn*t+ic*e;function Sm(s){let t=new Uint8Array(Eo*4),e=new Uint8Array(Eo),n=(h,d)=>ec(d-1,Ch(0,Ob(h*3)));for(let h of s.boxes){if(h.breakable||h.slope||h.hy<.021)continue;let d=n(h.x+25-h.hx,Gn),u=n(h.x+25+h.hx,Gn),f=n(h.z+18-h.hz,fr),p=n(h.z+18+h.hz,fr),x=n(h.y-h.hy,Ts),g=n(h.y+h.hy,Ts);for(let m=f;m<=p;m++)for(let v=x;v<=g;v++)e.fill(1,nc(d,v,m),nc(u,v,m)+1)}let i=new Float32Array(Eo),r=new Float32Array(Eo),o=new Uint8Array(Eo);for(let h=0;h<fr;h++)for(let d=0;d<Ts;d++)for(let u=0;u<Gn;u++){let f=nc(u,d,h),p=(u+.5)/3-25,x=(d+.5)/3,g=(h+.5)/3-18,m=x<3.48&&(Mm(p)>16.8||g>11.4||g<-8.56)||x<7&&g<-13&&Mm(p)<13.6;e[f]||(m?(i[f]=.45,r[f]=.01):(i[f]=ec(1.32,1.04+.032*x),r[f]=Ch(0,.65-x*.145),o[f]=1))}let a=(h,d,u,f,p)=>{for(let x=-2;x<=2;x++)for(let g=-1;g<=1;g++){let m=nc(n(h,Gn)+x,n(d,Ts),n(u,fr)+g);e[m]||(i[m]=p,r[m]=f,o[m]=1)}};for(let h of[-21,21])for(let d of[-5,1,7])a(h+25,2.83,d+18,d===1?-.75:1.1,3.5);for(let h=-20;h<=20;h+=5)a(h+25,2.92,14.7+18,-.75,3.25);for(let h=-20;h<=20;h+=6)a(h+25,2.4,-14.3+18,.1,2.35);for(let h=0;h<22;h++)for(let d=1;d<fr-1;d++)for(let u=1;u<Ts-1;u++)for(let f=1+(u+d+h&1);f<Gn-1;f+=2){let p=nc(f,u,d);o[p]||e[p]||(i[p]=(i[p-Gn]+i[p+Gn]+i[p-1]+i[p+1]+i[p-ic]+i[p+ic])*.163+.012,r[p]=(r[p-Gn]+r[p+Gn]+r[p-1]+r[p+1]+r[p-ic]+r[p+ic])*.161)}for(let h=0;h<Eo;h++){let d=i[h],u=r[h];t[h*4]=ec(255,Ch(0,(.22+d*.81+u*.159)*120)),t[h*4+1]=ec(255,(.23+d*.805)*120),t[h*4+2]=ec(255,Ch(0,(.28+d*.77-u*.195)*120)),t[h*4+3]=e[h]?0:255}let c=new ao(t,Gn,Ts,fr);c.minFilter=c.magFilter=xn,c.needsUpdate=!0;let l=new Set;return s.group.traverse(h=>{let d=h.material;if(!d||l.has(d)||!d.isMeshStandardMaterial&&!d.isMeshLambertMaterial)return;l.add(d);let u=d.onBeforeCompile,f=d.customProgramCacheKey();d.customProgramCacheKey=()=>f+"foundry_volume_2",d.onBeforeCompile=(p,x)=>{u.call(d,p,x),p.uniforms.rfBounce={value:c},p.fragmentShader=`uniform highp sampler3D rfBounce;
`+p.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    vec3 rfOrigin=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
    vec3 rfN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 rfVolume=(rfOrigin+vec3(25.,0.,18.)+rfN*.29)/vec3(50.,12.,36.);
    vec4 rfCell=texture(rfBounce,rfVolume);
    vec3 rfIndirect=mix(vec3(.68),rfCell.rgb*2.125,smoothstep(.1,.88,rfCell.a));
    reflectedLight.indirectDiffuse*=rfIndirect;
    reflectedLight.indirectSpecular*=sqrt(rfIndirect);
   `)}}),c}var Rh=class{constructor(t){this.r=t,this.gl=t.getContext(),this.query=null,this.misses=0,this.recovered=!1,this.checkAt=0,this.flat=new Oa({vertexColors:!0})}check(){let t=this.gl;if(!this.query||!t.getQueryParameter(this.query,t.QUERY_RESULT_AVAILABLE))return;let e=t.getQueryParameter(this.query,t.QUERY_RESULT);t.deleteQuery(this.query),this.query=null,this.misses=e?0:this.misses+1,this.misses>=2&&(this.recovered=!0),this.checkAt=e?performance.now()+500:0}draw(t,e,n,i,r){if(!i)return;let o=this.r,a=this.gl,c=t.background,l=t.fog,h=o.autoClear,d=o.shadowMap.autoUpdate,u=e.layers.mask,f=i.visible,p=t.overrideMaterial,x=null,g;try{o.shadowMap.autoUpdate=!1,o.autoClear=!1,t.background=null,t.fog=null,e.layers.set(1),o.setRenderTarget(n),o.clearDepth(),r?(i.visible=!0,g=[],i.traverseVisible(m=>{m.isMesh&&(m.layers.set(1),(m.material.transparent||m.material.alphaTest>0)&&(g.push(m),m.visible=!1))}),t.overrideMaterial=this.flat):!this.query&&performance.now()>=this.checkAt&&!i.userData.swapping&&!a.isContextLost()&&(x=a.createQuery(),x&&a.beginQuery(a.ANY_SAMPLES_PASSED,x)),o.render(t,e)}finally{if(x&&(a.endQuery(a.ANY_SAMPLES_PASSED),this.query=x),g)for(let m of g)m.visible=!0;t.overrideMaterial=p,i.visible=f,t.background=c,t.fog=l,e.layers.mask=u,o.autoClear=h,o.shadowMap.autoUpdate=d}}};var kb=`
 uniform highp sampler2D nodes;
 uniform int endNode;
 vec4 fetchNode(int i){return texelFetch(nodes,ivec2(i&1023,i>>10),0);}
 float closest(vec3 o,vec3 ray,float limit,out vec3 normalHit,out vec3 albedo){
  vec3 inv=1./mix(vec3(.0000001),ray,greaterThan(abs(ray),vec3(.0000001)));
  float nearest=limit;
  int cursor=0;
  normalHit=vec3(0.);albedo=vec3(0.);
  for(int steps=0;steps<256;steps++){
   if(cursor>=endNode)break;
   vec4 a=fetchNode(cursor),b=fetchNode(cursor+1);
   vec3 u=(a.xyz-o)*inv,v=(b.xyz-o)*inv;
   vec3 nearT=min(u,v),farT=max(u,v);
   float enter=max(0.,max(max(nearT.x,nearT.y),nearT.z));
   float leave=min(nearest,min(min(farT.x,farT.y),farT.z));
   if(enter>leave){cursor=int(b.w);continue;}
   cursor+=2;
   int count=int(a.w);
   for(int j=0;j<4;j++){
    if(j>=count)break;
    vec4 s=fetchNode(cursor),e=fetchNode(cursor+1),f=fetchNode(cursor+2);
    cursor+=3;
    // Two-sided Moller-Trumbore intersection in world units.
    vec3 h=cross(ray,f.xyz),t=o-s.xyz;
    float det=dot(h,e.xyz);
    if(abs(det)<.0000001)continue;
    float x=dot(h,t)/det;
    if(x<0.||x>1.)continue;
    vec3 q=cross(t,e.xyz);
    float y=dot(ray,q)/det;
    if(y<0.||x+y>1.)continue;
    float d=dot(q,f.xyz)/det;
    if(d>.002&&d<nearest){
     nearest=d;
     normalHit=normalize(cross(e.xyz,f.xyz))*sign(det);
     albedo=vec3(s.w,e.w,f.w);
    }
   }
  }
  return nearest;
 }
`,Tm=kb+`
 #include <packing>
 varying vec2 v;
 uniform sampler2D zbuf,shadowTex;
 uniform mat4 invProj,camWorld,shadowM;
 uniform vec2 pixel;
 uniform vec3 sun;
 uniform float level,hasShadow;
 vec3 viewAt(vec2 st){
  vec4 p=invProj*vec4(st*2.-1.,texture2D(zbuf,st).x*2.-1.,1.);
  return p.xyz/p.w;
 }
 vec3 tangent(vec3 p,vec2 d){
  vec3 a=p-viewAt(v-d),b=viewAt(v+d)-p;
  return abs(a.z)<abs(b.z)?a:b;
 }
 vec3 bounce(vec3 o,vec3 dir){
  vec3 n,rgb;
  float reach=2.6+level*.95;
  float t=closest(o,dir,reach,n,rgb);
  if(t>=reach)return vec3(1.);
  // Estimate outgoing radiance at the secondary hit. Account for the
  // current sun shadow even when the hit is completely behind the eye.
  float lambert=max(dot(n,sun),0.);
  if(lambert>0.&&hasShadow>0.){
   vec3 sp=(shadowM*vec4(o+dir*t+n*.024,1.)).xyz;
   if(all(lessThan(abs(sp-.5),vec3(.499))))
    lambert*=step(sp.z-.00008,unpackRGBAToDepth(texture2D(shadowTex,sp.xy)));
   else lambert*=.25;
  }
  vec3 radiant=rgb*(vec3(.68+.24*n.y)+lambert*vec3(2.38,2.09,1.82));
  float nearOcc=.52*exp(-t*1.45);
  vec3 transfer=vec3(.57-nearOcc)+min(radiant,vec3(1.75))*.88;
  return mix(transfer,vec3(1.),smoothstep(.46*reach,reach,t));
 }
 void main(){
  vec3 p=viewAt(v);
  if(-p.z>28.||p.z>-.06){gl_FragColor=vec4(.5,.5,.5,1.);return;}
  vec3 cr=cross(tangent(p,vec2(pixel.x,0.)),tangent(p,vec2(0.,pixel.y)));
  vec3 n=mat3(camWorld)*normalize(cr+vec3(0.,0.,1.e-13));
  vec3 bx=normalize(cross(abs(n.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.),n)),by=cross(n,bx);
  vec3 o=(camWorld*vec4(p,1.)).xyz+n*clamp(-p.z*.001,.008,.023);
  // Interleaved, cosine-weighted hemispheres. Spatial filtering keeps
  // sampling independent of frame rate and never reprojects old frames.
  vec2 cell=floor(gl_FragCoord.xy);
  float seed=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
  float offset=fract(dot(cell,vec2(.754877666,.569840296)));
  float count=level<1.5?2.:level<2.5?4.:6.;
  vec3 sum=vec3(0.);
  for(int i=0;i<6;i++){
   if(float(i)>=count)break;
   float r2=(float(i)+.08+.84*offset)/count;
   float theta=6.2831853*seed+2.39996323*float(i);
   vec3 dir=n*sqrt(1.-r2)+sqrt(r2)*(bx*cos(theta)+by*sin(theta));
   sum+=bounce(o,dir);
  }
  vec3 f=mix(sum/count,vec3(1.),smoothstep(15.,28.,-p.z));
  gl_FragColor=vec4(.5*f,clamp(-p.z/32.,0.,1.));
 }
`,Am=`
 varying vec2 v;
 uniform sampler2D rawRT;
 void main(){
  ivec2 coord=ivec2(gl_FragCoord.xy);
  ivec2 last=textureSize(rawRT,0)-1;
  vec4 center=texelFetch(rawRT,coord,0);
  float total=0.;
  vec3 light=vec3(0.);
  for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){
   vec4 val=texelFetch(rawRT,clamp(coord+ivec2(x,y),ivec2(0),last),0);
   float dz=abs(val.w-center.w)/(.0008+.047*center.w);
   float weight=1./(1.+dz*dz+.19*float(x*x+y*y));
   total+=weight;light+=val.rgb*weight;
  }
  gl_FragColor=vec4(light/total,center.w);
 }
`,Em=`
 if(traceLevel>.5&&p.z> -28.){
  float total=0.;
  vec3 irradiance=vec3(0.);
  vec2 dr=1./vec2(textureSize(rayTex,0));
  float z=-p.z/32.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   vec4 a=texture2D(rayTex,v+dr*vec2(i,j)*1.33);
   float d=abs(z-a.a)/(.0008+.044*z);
   float weight=1./(1.+d*d+.32*float(i*i+j*j));
   total+=weight;irradiance+=weight*a.rgb;
  }
  vec3 gi=(2.*irradiance+.06)/(total+.06);
  c*=mix(vec3(1.),clamp(gi,vec3(.44),vec3(1.64)),.77);
 }
`;var Vb={concrete:[.44,.42,.38],plaster:[.56,.45,.36],tiles:[.35,.38,.39],wood:[.4,.26,.16],metal:[.32,.27,.23],gravel:[.46,.32,.21]},af=1024;function Hb(s){let t=Math.ceil(s.length/(4*af)),e=new Float32Array(af*t*4);e.set(s);let n=new di(e,af,t,qe,hn);return n.needsUpdate=!0,n}var Co=()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0];function sc(s,t){for(let e=0;e<3;e++)s[e]=Math.min(s[e],t[e]),s[e+3]=Math.max(s[e+3],t[e+3])}function Cm(s){let t=s[3]-s[0],e=s[4]-s[1],n=s[5]-s[2];return t*e+e*n+t*n}var pr=10;function Gb(s,t,e){let n=Co();for(let c=t;c<e;c++)sc(n,s[c].center);let i=1/0,r=-1,o=0;for(let c=0;c<3;c++){let l=n[c+3]-n[c];if(l<1e-5)continue;let h=Array.from({length:pr},Co),d=new Int32Array(pr),u=pr/l;for(let v=t;v<e;v++){let _=Math.min(pr-1,Math.floor((s[v].center[c]-n[c])*u));d[_]++,sc(h[_],s[v].box)}let f=Co(),p=Co(),x=new Float64Array(pr),g=0,m=0;for(let v=0;v<pr-1;v++)g+=d[v],sc(f,h[v]),x[v]=g*Cm(f);for(let v=pr-1;v>0;v--){m+=d[v],sc(p,h[v]);let _=x[v-1]+m*Cm(p);_<i&&(i=_,r=c,o=n[c]+v/u)}}let a=t;if(r>=0)for(let c=t;c<e;c++){if(s[c].center[r]>=o)continue;let l=s[a];s[a++]=s[c],s[c]=l}return a>t&&a<e?a:t+e>>1}function Rm(s){let t=[],e=new V,n=new V,i=new V,r=new V;s.group.updateMatrixWorld(!0);for(let c of s.group.children){if(!c.isMesh||c.material.transparent||c.name.includes(" / details"))continue;let l=c.material,h=l.name,d=h==="tube"||h==="skylight",{position:u,color:f}=c.geometry.attributes,p=c.geometry.index.array,x=Vb[h]||[1,1,1];for(let g=0;g<p.length;g+=3){let m=p[g];if(e.fromBufferAttribute(u,m).applyMatrix4(c.matrixWorld),n.fromBufferAttribute(u,p[g+1]).applyMatrix4(c.matrixWorld),i.fromBufferAttribute(u,p[g+2]).applyMatrix4(c.matrixWorld),r.crossVectors(n.sub(e),i.sub(e)).length()<(d?.04:h==="trim"||h==="satin"?.45:.058))continue;let _=Co(),w=[];for(let b=0;b<3;b++){let M=e.getComponent(b),T=n.getComponent(b),S=i.getComponent(b);_[b]=M+Math.min(0,T,S),_[b+3]=M+Math.max(0,T,S),w[b]=w[b+3]=M+(T+S)/3}let A=(b,M)=>Math.min(d?3.5:.85,f.array[3*m+b]*x[b]*M),y=[e.x,e.y,e.z,A(0,l.color.r),n.x,n.y,n.z,A(1,l.color.g),i.x,i.y,i.z,A(2,l.color.b)];t.push({box:_,center:w,verts:y})}}let o=[];function a(c,l){let h=o.length,d=Co();for(let f=c;f<l;f++)sc(d,t[f].box);let u=l-c<=4?l-c:0;if(o.push(d[0]-2e-4,d[1]-2e-4,d[2]-2e-4,u,d[3]+2e-4,d[4]+2e-4,d[5]+2e-4,0),u)for(let f=c;f<l;f++)o.push(...t[f].verts);else{let f=Gb(t,c,l);a(c,f),a(f,l)}o[h+7]=o.length/4}if(!t.length)throw Error("No static surfaces to trace");return a(0,t.length),{texture:Hb(o),triangles:t.length,end:o.length/4}}var Wb=`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Ph=`
 float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`,qb=Ph+`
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
 }`,Xb=Ph+`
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
 }`,Yb=Ph+`
 uniform sampler2D mistTex,rayTex;
 uniform float traceLevel;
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
   c*=max(.48,1.-(traceLevel>0.?1.10:1.78)*occ/samples);
  }
  ${Em}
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
  // Reserve alpha for foreground coverage. RGB always contains the scene.
  gl_FragColor=vec4(c,0.);
 }`,jb=Ph+`
 varying vec2 v;
 uniform sampler2D beauty,gearZ,zbuf,expTex;
 uniform float cavity;
 uniform vec2 pixel,motion;
 uniform float time,hasGear,distor,chroma,grain,vignette,bloom,blur,dof,grading,tone,sharpen,aa,bicubic,exposure,flare;
 vec3 sampleC(vec2 p){return texture2D(beauty,p).rgb;}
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
  float coverage=hasGear>.5?texture2D(beauty,uv).a:0.;
  if(blur>0.&&r2>.05&&coverage<.99&&dot(motion,motion)>.00000001){
   vec2 stepUV=motion*blur*.16667;
   vec3 sum=c*4.;
   for(int i=1;i<=3;i++){
    vec2 ofs=float(i)*stepUV;
    vec4 lo=texture2D(beauty,uv-ofs),hi=texture2D(beauty,uv+ofs);
    sum+=(4.-float(i))*(mix(lo.rgb,c,lo.a)+mix(hi.rgb,c,hi.a));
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
 }`;function Ro(s,t){let e={};for(let r of t.split(" "))e[r]={value:0};let n=new yn({uniforms:e,vertexShader:Wb,fragmentShader:s,depthTest:!1,depthWrite:!1}),i=new Fe(new Vn(2,2),n);return i.frustumCulled=!1,{quad:i,set(r){for(let[o,a]of Object.entries(r))e[o].value=a}}}var Ih=class{constructor(t){this.r=t,this.weapon=new Rh(t),this.hdr=!!t.extensions.has("EXT_color_buffer_float");let e=(n=!1,i=!1)=>new Jn(i?1:2,i?1:2,{depthBuffer:n,type:this.hdr?Li:bn});this.main=e(!0),this.main.depthTexture=new _s(2,2,pi),this.beauty=e(!0),this.beauty.depthTexture=new _s(2,2,pi),this.m1=e(!1,!0),this.m2=e(!1,!0),this.cam=new rr(-1,1,1,-1,.01,1),this.measure=Ro(qb,"lit history adapt dt"),this.scatter=e(),this.mist=Ro(Xb,"zbuf shadowTex pixel volume shadowM camWorld invProj sun"),this.rawRT=e(),this.rayTex=e(),this.trace=Ro(Tm,"nodes endNode level pixel sun zbuf shadowTex shadowM hasShadow camWorld invProj"),this.resolve=Ro(Am,"rawRT"),this.shade=Ro(Yb,"rayTex traceLevel mistTex lit zbuf shadowTex pixel ao volume reflects shadowM camWorld proj invProj sun"),this.out=Ro(jb,"beauty gearZ cavity zbuf expTex pixel motion time hasGear distor chroma grain vignette bloom blur dof grading tone sharpen aa bicubic exposure flare"),this.pixel=new yt,this.motion=new yt,this.sun=new V(-.46,.82,-.32).normalize()}configureRays(t,e){this.rtLevel=t,t&&e&&!this.bvh&&(this.bvh=Rm(e)),!t&&this.bvh&&(this.bvh.texture.dispose(),this.bvh=null)}samples(t){let e=this.r.getContext(),n=this.ms??(this.ms=e.getInternalformatParameter(e.RENDERBUFFER,this.hdr?e.RGBA16F:e.RGBA8,e.SAMPLES)),i=t&&n.includes(4)?4:0;this.main.samples!==i&&(this.main.dispose(),this.main.samples=i)}size(t,e){this.width=t,this.height=e,this.scatter.setSize(Math.ceil(t/3),Math.ceil(e/3));let n=this.rtLevel||0,i=Math.min(1/[8,5,4,3][n],Math.sqrt([1,75e3,13e4,234e3][n]/(t*e)));for(let r of[this.rawRT,this.rayTex])r.setSize(n?Math.ceil(t*i):1,n?Math.ceil(e*i):1);this.pixel.set(1/t,1/e);for(let r of[this.main,this.beauty])r.setSize(t,e)}render(t,e,n,i,r,o,a,c,l){this.weapon.check();let h=i.simpleGear||this.weapon.recovered,d=a&&!h,u=this.r;e.layers.set(0),u.setRenderTarget(this.main),u.render(t,e);let f=n.shadow,p=(_,w,A)=>{_.set(A),u.setRenderTarget(w),u.render(_.quad,this.cam)};p(this.measure,this.m2,{lit:this.main.texture,history:this.m1.texture,adapt:+i.adaptation,dt:r});let x=this.bvh?i.tracing:0;x&&(p(this.trace,this.rawRT,{nodes:this.bvh.texture,endNode:this.bvh.end,level:x,pixel:this.pixel,zbuf:this.main.depthTexture,sun:this.sun,shadowTex:f.map?.texture||this.main.texture,shadowM:f.matrix,hasShadow:i.shadows&&f.map?1:0,camWorld:e.matrixWorld,invProj:e.projectionMatrixInverse}),p(this.resolve,this.rayTex,{rawRT:this.rawRT.texture}));let g=d||x||i.ao||i.reflections>=2||i.volume&&i.shadows;i.volume&&i.shadows&&f.map&&p(this.mist,this.scatter,{zbuf:this.main.depthTexture,shadowTex:f.map.texture,pixel:this.pixel,volume:i.volume,shadowM:f.matrix,camWorld:e.matrixWorld,invProj:e.projectionMatrixInverse,sun:this.sun}),g&&p(this.shade,this.beauty,{rayTex:this.rayTex.texture,traceLevel:x,mistTex:this.scatter.texture,lit:this.main.texture,zbuf:this.main.depthTexture,shadowTex:f.map?.texture||this.main.texture,pixel:this.pixel,ao:i.ao,volume:f.map&&i.shadows?i.volume:0,reflects:i.reflections,shadowM:f.matrix,camWorld:e.matrixWorld,proj:e.projectionMatrix,invProj:e.projectionMatrixInverse,sun:this.sun}),d&&this.weapon.draw(t,e,this.beauty,l,!1);let m=i.reduced?.12:1;if(this.motion.set(0,0),d&&i.blur&&!i.reduced){let _=this.height*.5*e.projectionMatrix.elements[5];this.motion.set(o.turnX||0,o.turnY||0).multiplyScalar(_),this.motion.clampLength(0,Math.min(16,this.height*.013)).multiply(this.pixel)}p(this.out,null,{beauty:g?this.beauty.texture:this.main.texture,gearZ:this.beauty.depthTexture,cavity:i.ao,zbuf:this.main.depthTexture,expTex:this.m2.texture,pixel:this.pixel,motion:this.motion,time:performance.now()*.001,hasGear:+d,distor:i.distortion*.01*m,chroma:i.chroma*.01,grain:i.grain*.01,vignette:i.vignette*.01,bloom:i.bloom*.01,blur:i.blur*.01*m,dof:i.dof*.01,grading:i.grade*.01,tone:["Neutral","Filmic","ACES"].indexOf(i.tone),sharpen:i.sharp*.01,aa:+i.aa,bicubic:+(i.upsample==="Bicubic"&&this.width<u.domElement.width),exposure:i.exposure*.01,flare:i.safe?0:c}),a&&h&&this.weapon.draw(t,e,null,l,!0);let v=this.m1;this.m1=this.m2,this.m2=v}};var Pm=new WeakMap,Im=(s,t,e)=>Math.max(0,Math.min(s,t,(s+t)*.5-Math.abs(e)));function Lm(s,t){let e=[],n=[];return{face(i,r,o,a,c,l,h,d,u){d>.2&&e.push({batch:i,start:r,x:o,y:a,z:c,nx:l,nz:h,w:d,h:u,layers:0})},add(i,r,o,a,c,l,h,d,u){n.push({x:i,y:r,z:o,nx:a,nz:c,w:l,h,tile:d,fallback:u})},project(){let i=new Float32Array(8*(n.length+1)),r=new Set;for(let[c,l]of n.entries()){let{x:h,y:d,z:u,nx:f,nz:p,w:x,h:g,tile:m}=l,v=[],_=0,w=0;for(let y of e){if(f*y.nx+p*y.nz<.999)continue;let b=h-y.x,M=u-y.z,T=f*b+p*M;if(T<-.002||T>.45)continue;let S=Im(x,y.w,p*b-f*M)*Im(g,y.h,d-y.y);if(S<.001)continue;v.push({f:y,d:T});let E=S*(y.batch.mat.name==="plaster"?2:1);E>_&&(w=T,_=E)}let A=v.filter(({d:y})=>Math.abs(y-w)<.004);if(!A.length||c>=255||A.some(({f:y})=>y.layers>=4)){l.fallback();continue}for(let{f:y}of A){let{batch:b,start:M}=y,T=y.layers++,S=b.inkIds??(b.inkIds=new Uint8Array(4*b.p.length/3));for(let E=M;E<M+4;E++)S[E*4+T]=c+1;r.add(b.mat)}i.set([p/x,-f/x,.5-(h*p-u*f)/x,1/g,.5-d/g,m[0],m[1],0],(c+1)*8)}if(e.length=0,!r.size){n.length=0;return}let o=new di(i,2,n.length+1,qe,hn);o.needsUpdate=!0,t.add(o);let a=new yt(...n[0].tile.slice(2));n.length=0;for(let c of r){Pm.set(c,{rects:o,atlas:s,size:a});let l=c.customProgramCacheKey();c.customProgramCacheKey=()=>l+"rfInk",c.defaultAttributeValues={rfInkIds:[0,0,0,0]}}}}}function Fm(s,t){let e=Pm.get(t);e&&(s.uniforms.rfPigment={value:e.atlas},s.uniforms.rfInkRects={value:e.rects},s.uniforms.rfInkSize={value:e.size},s.vertexShader=`attribute vec4 rfInkIds; flat varying vec4 vInkIds;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vInkIds=rfInkIds;`),s.fragmentShader=`flat varying vec4 vInkIds;
 uniform highp sampler2D rfPigment,rfInkRects;
 uniform vec2 rfInkSize;
 `+s.fragmentShader.replace("// RF_INK",`
   // Locate the pigment on the same displaced point as the masonry. The
   // undisplaced derivatives keep minification stable around occluding lips.
   vec3 inkPlane=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
   vec3 inkX=dFdx(inkPlane),inkY=dFdy(inkPlane);
   vec3 inkP=inkPlane+rfHitOffset;
   for(int stroke=0;stroke<4;stroke++){
    int id=int(vInkIds[stroke]);
    if(id==0)break;
    vec4 place=texelFetch(rfInkRects,ivec2(0,id),0);
    vec4 tile=texelFetch(rfInkRects,ivec2(1,id),0);
    vec2 t=vec2(dot(inkP.xz,place.xy)+place.z,inkP.y*place.w+tile.x);
    if(any(greaterThan(abs(t-.5),vec2(.5))))continue;
    vec2 dx=vec2(dot(inkX.xz,place.xy),inkX.y*place.w);
    vec2 dy=vec2(dot(inkY.xz,place.xy),inkY.y*place.w);
    vec4 paint=textureGrad(rfPigment,tile.yz+t*rfInkSize,dx*rfInkSize,dy*rfInkSize);
    // Preserve the underlying material relief and weathering through the paint.
    float tone=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    diffuseColor.rgb=mix(diffuseColor.rgb,paint.rgb*(.68+.6*sqrt(tone)),.94*paint.a);
   }
 `))}var Dm={plaster:[.074,.695,1.48],concrete:[.013,.7,1.04],tiles:[.016,.7,1.06],wood:[.018,.7,1.04],metal:[.007,.7,1.08],gravel:[.036,.7,1.21]},Nm=`
uniform vec3 rfProfile;
uniform float rfLod, rfRelief;
float rfHeight(vec2 uv,float lod){
 return textureLod(roughnessMap,uv,lod).b;
}
// Trace from the top of the slab, bracket the first crossing, then refine it.
// Explicit mip levels avoid derivative spikes along self-occluded edges.
vec3 rfHit(vec2 base,vec2 span,float lod,float grazing){
 float layers=mix(7.,16.,grazing);
 if(rfRelief>1.5)layers=mix(12.,32.,grazing);
 if(rfRelief>2.5)layers=mix(20.,56.,grazing);
 float stepH=1./ceil(layers);
 float lo=1.,hi=1.,under=0.,above=0.;
 vec2 uv=base+span*(1.-rfProfile.y);
 for(int j=0;j<57;++j){
  under=rfHeight(uv,lod)-lo;
  if(under>=0.||lo<=0.)break;
  hi=lo;above=-under;lo-=stepH;uv-=span*stepH;
 }
 for(int j=0;j<4;++j){
  if(float(j)>rfRelief)break;
  float mid=(lo+hi)*.5;
  float d=rfHeight(base+span*(mid-rfProfile.y),lod)-mid;
  if(d>=0.){lo=mid;under=d;}else{hi=mid;above=-d;}
 }
 float h=mix(lo,hi,clamp(under/max(under+above,.00005),0.,1.));
 return vec3(base+span*(h-rfProfile.y),h);
}
// Visibility ray from the intersection toward the key light. Include a
// small cone for softening and bias the first sample out of the surface.
float rfVisibility(vec3 hit,vec2 span,float lod,float rays){
 float occlusion=0.;
 float lengthH=max(.01,.97-hit.z);
 for(int j=0;j<14;++j){
  if(float(j)>=rays)break;
  float f=(float(j)+.65)/rays;
  float t=lengthH*f*(.42+.58*f);
  float h=rfHeight(hit.xy+span*t,lod)-hit.z-t;
  occlusion=max(occlusion,smoothstep(.013,.046+t*.21,h)*(1.-.35*f));
 }
 return 1.-occlusion;
}
`,zm=`
 vec2 rfUV=vMapUv;
 vec2 rdx=dFdx(vMapUv),rdy=dFdy(vMapUv);
 vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
 vec3 eye=normalize(vViewPosition),rfFace=normalize(vNormal);
 float facing=clamp(dot(eye,rfFace),0.,1.);
 vec3 rfHitOffset=vec3(0.);
 float rfSun=1.,rfSky=1.;
 vec2 rfSlope=vec2(0.);
 float rfDist=length(vViewPosition);
 float rfFade=(1.-smoothstep(3.+rfRelief,6.+rfRelief*3.,rfDist))*smoothstep(.018,.16,facing);
 float rfDet=rdx.x*rdy.y-rdx.y*rdy.x;
 if(rfRelief>.5&&rfFade>.0&&abs(rfDet)>1.e-14){
  // Dual gradients convert a displacement in view-space metres to UV
  // units, even on mirrored faces and anisotropically scaled materials.
  vec3 du=(px*rdy.y-py*rdx.y)/rfDet,dv=(py*rdx.x-px*rdy.x)/rfDet;
  float det=dot(cross(du,dv),rfFace);
  vec3 gu=cross(dv,rfFace)*sign(det)/max(abs(det),.00001);
  vec3 gv=cross(rfFace,du)*sign(det)/max(abs(det),.00001);
  vec2 metric=vec2(length(gu),length(gv));
  float scale=rfProfile.x*rfFade;
  float inv=1./max(.13,facing);
  vec2 span=vec2(dot(gu,eye),dot(gv,eye))*scale*inv;
  float size=float(textureSize(roughnessMap,0).x);
  float lod=max(0.,log2(max(1.,size*max(length(rdx),length(rdy))*.68)));
  vec3 hit=rfHit(vMapUv,span,lod,1.-facing);
  rfUV=hit.xy;
  rfHitOffset=(vec4(eye*(scale*(hit.z-rfProfile.y)*inv),0.)*viewMatrix).xyz;
  if(rfRelief>1.5){
   vec3 sun=mat3(viewMatrix)*normalize(vec3(-.46,.82,-.32));
   float sunDot=dot(rfFace,sun);
   float count=rfRelief>2.5?14.:8.;
   if(sunDot>.04){
    vec2 lightPath=scale*vec2(dot(sun,gu),dot(sun,gv))/max(.15,sunDot);
    rfSun=1.-rfFade*.96*(1.-rfVisibility(hit,lightPath,lod,count));
   }
   vec3 upper=mat3(viewMatrix)*normalize(vec3(-.37,.84,.39));
   vec2 toSky=scale*vec2(dot(upper,gu),dot(upper,gv))*1.73;
   float sky=rfVisibility(hit,toSky,lod,rfRelief>2.5?8.:5.);
   rfSky=1.-rfFade*(.47*(1.-sky)+.17*smoothstep(.04,.51,rfProfile.y-hit.z));
   // Accent actual relief slopes, leaving pores to the scanned normals.
   float ds=1.45*exp2(lod)/size;
   rfSlope.x=rfHeight(rfUV-vec2(ds,0.),lod)-rfHeight(rfUV+vec2(ds,0.),lod);
   rfSlope.y=rfHeight(rfUV-vec2(0.,ds),lod)-rfHeight(rfUV+vec2(0.,ds),lod);
   rfSlope=clamp(rfSlope*metric*(scale*.25/ds),vec2(-.85),vec2(.85));
  }
 }
`,Bm=`
 reflectedLight.directDiffuse*=rfSun;
 reflectedLight.directSpecular*=rfSun;
 reflectedLight.indirectDiffuse*=rfSky;
 reflectedLight.indirectSpecular*=rfSky;
`;var Zb=["concrete","plaster","wood","metal","gravel","tiles"],$b=["map","normalMap","roughnessMap"],Lh=class{constructor(){this.textures={},this.items=[];for(let t of Zb){let e=this.textures[t]={};for(let n=0;n<3;n++){let i=new Ge;i.name=t+["","-n","-ard"][n],i.colorSpace=n===0?xe:mi,i.wrapS=i.wrapT=Ci,e[$b[n]]=i,this.items.push(i)}e.aoMap=e.displacementMap=e.roughnessMap}this.detail={value:0},this.relief={value:0}}async load(t){let e=0;await Promise.all(this.items.map(async n=>{let i=new Image;i.src="assets/"+n.name+".webp"+(n.name.endsWith("-ard")?"?v=height2":""),await i.decode(),n.userData.source=i,t(++e/this.items.length)}))}apply(t,e){for(let n of this.items){let i=n.userData.source,r=Math.min(t.aniso,e.capabilities.getMaxAnisotropy());if(n.image?.width===t.texture&&n.anisotropy===r)continue;let o=i;if(t.texture<i.width){o=document.createElement("canvas"),o.width=o.height=t.texture;let a=o.getContext("2d");a.imageSmoothingQuality="high",a.drawImage(i,0,0,t.texture,t.texture)}n.image&&n.image.width!==o.width&&n.dispose(),n.image=o,n.anisotropy=r,n.needsUpdate=!0}this.detail.value=t.geometry,this.relief.value=t.relief}enhance(t){let e=new Set;t.traverse(n=>{if(n.material)for(let i of Array.isArray(n.material)?n.material:[n.material]){if(e.has(i)||!i.isMeshStandardMaterial||!i.map||!i.normalMap||!i.roughnessMap||!this.items.includes(i.roughnessMap))continue;e.add(i);let r=i.onBeforeCompile,o=i.customProgramCacheKey();i.customProgramCacheKey=()=>o+"relief6"+i.name;let a=new V(...Dm[i.name]);i.onBeforeCompile=(c,l)=>{r.call(i,c,l),c.uniforms.rfLod=this.detail,c.uniforms.rfRelief=this.relief,c.uniforms.rfProfile={value:a};let h=Qt,d=(u,f,p)=>h[u].replace("texture2D( "+f+", "+p+" )","textureGrad("+f+",rfUV,rdx,rdy)");c.fragmentShader=c.fragmentShader.replace("void main() {",Nm+`
void main() {`).replace("#include <map_fragment>",zm+d("map_fragment","map","vMapUv")+`
// RF_INK
`).replace("#include <roughnessmap_fragment>",d("roughnessmap_fragment","roughnessMap","vRoughnessMapUv")).replace("#include <normal_fragment_maps>",d("normal_fragment_maps","normalMap","vNormalMapUv").replace("mapN.xy *= normalScale;",`
       mapN.xy*=normalScale*(rfLod<.5?.12:rfProfile.z);
       mapN.xy+=rfSlope*mapN.z;
       if(rfLod>1.5&&rfDist<5.)mapN.xy+=(textureGrad(normalMap,rfUV*5.71,rdx*5.71,rdy*5.71).xy-.5)*.25*(1.-smoothstep(1.,5.,rfDist));`)).replace("#include <aomap_fragment>",d("aomap_fragment","aoMap","vAoMapUv")+Bm),Fm(c,i)}}})}};var{sin:es,cos:cf,min:As,max:mr,round:rc}=Math,Fh=class{constructor(t,e){this.s=e,this.r=new Ah({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.r.info.autoReset=!1,this.r.outputColorSpace=xe,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Ga,this.scene=new _a,this.scene.background=new Xt(.99,1.28,1.61),this.scene.fog=new va(8751502,.0095),this.cam=new en(74,1,.034,145),this.scene.add(this.cam),this.lens=new Ih(this.r),this.surfaces=new Lh,this.dir=new V(-.46,.82,-.32).normalize(),this.sun=new yo(16772819,3.2),this.sun.castShadow=!0,this.sun.layers.enable(1),this.hemi=new Va(14018559,11048057,1.25),this.hemi.layers.enable(1),this.rig=new yo(16773599,1.08),this.rig.position.set(-2,4,3),this.rig.layers.set(1),this.cam.add(this.rig,this.rig.target),this.scene.add(this.hemi,this.sun,this.sun.target),this.sun.shadow.normalBias=.027,this.sun.shadow.bias=-115e-6,this.sun.shadow.radius=2,this.ratio=1,this.shadowFactor=1,this.tick=0,this.hot=0,this.fpsSamples=[],this.motion={swayX:0,swayY:0,stride:0,pace:0,intensity:1},this.flash=new sr(16763513,0,6,2),this.flash.layers.enable(1),this.scene.add(this.flash),this.flashTime=0,this.resize()}async load(t,e){await this.surfaces.load(e),this.surfaces.apply(this.s,this.r);let n=this.map=t(this.surfaces.textures);this.scene.add(n.group),this.irradiance=Sm(n),this.surfaces.enhance(n.group),this.locals=[],n.group.traverse(i=>{i.isPointLight&&this.locals.push(i)}),this.hero(0),this.apply(),this.capture()}capture(){if(this.probe&&(this.probe.dispose(),this.probe=null),!this.s.reflections){this.scene.environment=null;return}let t=[0,64,128,256][this.s.reflections];this.probe=new lo(t,{type:this.lens.hdr?Li:bn,generateMipmaps:!0,minFilter:ti});let e=new co(.1,110,this.probe);e.position.set(0,2.9,0);let n=this.r.shadowMap.enabled;this.r.shadowMap.enabled=!1,this.scene.environment=null,e.update(this.r,this.scene),this.r.shadowMap.enabled=n;let i=this.prefilter??(this.prefilter=new To(this.r)),r=this.probe;this.probe=i.fromCubemap(r.texture),this.probe.sourceResolution=t,r.dispose(),this.scene.environment=this.probe.texture,this.r.shadowMap.needsUpdate=!0}resize(){let{r:t,s:e,cam:n}=this,i=innerWidth/innerHeight,r=As(innerHeight*devicePixelRatio,e.size==="Native"?2160:e.size);t.setSize(rc(r*i),rc(r),!1),n.aspect=i,n.updateProjectionMatrix(),this.setScale()}setScale(){let{width:t,height:e}=this.r.domElement,n=As(1.5,this.s.scale*.01*this.ratio,Math.sqrt(96e5/(t*e)));this.lens.samples(this.s.aa&&this.s.geometry>=2&&this.ratio>.86&&t*e*n*n<48e5),this.lens.size(mr(2,rc(t*n)),mr(2,rc(e*n)))}shadow(){let{sun:t,s:e,cam:n}=this,i=t.shadow,r=As(this.r.capabilities.maxTextureSize,rc(e.sizeShadow*this.shadowFactor));i.mapSize.x!==r&&(i.map?.dispose(),i.map=null,i.mapSize.set(r,r));let o=e.shadowDistance;Object.assign(i.camera,{near:.4,far:150,left:-o,right:o,top:o,bottom:-o}),i.camera.updateProjectionMatrix();let a=mr(0,1-o/34);t.target.position.set(Math.round(n.position.x*a),2,Math.round(n.position.z*a)),t.position.copy(t.target.position).addScaledVector(this.dir,72),this.r.shadowMap.needsUpdate=!0}apply(){let{s:t,r:e}=this;this.lens.configureRays(t.tracing,this.map),this.ratio=1,this.shadowFactor=1,this.hot=0,this.fpsSamples=[],this.resize(),this.surfaces.apply(t,e),e.shadowMap.enabled=t.shadows>0;let n=t.shadows===1?Td:t.shadows===3?Ha:Ga;n!==e.shadowMap.type&&(e.shadowMap.type=n,this.scene.traverse(i=>{if(i.material)for(let r of Array.isArray(i.material)?i.material:[i.material])r.needsUpdate=!0})),this.shadow(),this.hemi.intensity=t.lighting===0?1.55:.97,this.sun.intensity=t.shadows?4.43:1.24,this.locals?.forEach((i,r)=>i.visible=r<t.lighting),this.scene.environmentIntensity=[0,.3,.37,.41][t.reflections],this.map&&(this.map.update(this.cam,t,0),(this.probe?.sourceResolution||0)!==[0,64,128,256][t.reflections]&&this.initialized&&this.capture(),this.scene.environment=t.reflections?this.probe?.texture:null)}async warm(t=this.view){this.view=t;let{r:e,scene:n,cam:i,lens:r}=this,o=d=>e.compileAsync?e.compileAsync(d,i,n):Promise.resolve(e.compile(d,i,n)),a=n.fog,c=e.getRenderTarget(),l,h;try{e.setRenderTarget(r.main),l=o(n),t&&(i.layers.set(1),n.fog=null,e.setRenderTarget(r.beauty),h=o(t))}finally{i.layers.set(0),n.fog=a,e.setRenderTarget(c)}await Promise.all([l,h]),this.initialized=!0}adapt(t){let e=this.s;if(!e.dynamic&&!e.autoShadow||t<=0||t>260)return;let n=1e3/As(e.target,typeof e.limitFPS=="number"?e.limitFPS:999);if(this.fpsSamples.push(t),this.fpsSamples.length<56)return;let i=this.fpsSamples.sort((a,c)=>a-c),r=i[28],o=i[48];this.fpsSamples=[],r>n*1.22||o>n*1.6?this.hot++:r<n*1.025&&o<n*1.16?this.hot--:this.hot=0,this.hot>=2&&(e.dynamic&&this.ratio>.61?(this.ratio=mr(.6,this.ratio-.1),this.setScale()):e.autoShadow&&e.sizeShadow>1024&&this.shadowFactor===1&&(this.shadowFactor=.5,this.shadow()),this.hot=0),this.hot<=-4&&(e.dynamic&&this.ratio<.99?(this.ratio=As(1,this.ratio+.05),this.setScale()):e.autoShadow&&this.shadowFactor===.5&&r<n*.8&&(this.shadowFactor=1,this.shadow()),this.hot=0)}hero(t,e=!1){let n=this.map.hero,i=this.cam;i.position.set(n.x,n.y+.025*es(t*.7),n.z),i.rotation.set(n.pitch+.019*es(t*.28),n.yaw+(e?.92:.085)*es(t*(e?.85:.12)),.003,"YXZ"),i.fov=e?this.s.fov:i.aspect<1?79:64,i.updateProjectionMatrix(),this.motion.swayX=this.motion.swayY=this.motion.turnX=this.motion.turnY=0}follow(t,e,n=!1,i=0,r=t){let o=this.motion,a=this.cam,c=this.s,l=(b,M,T)=>n?M:Qa.lerp(b,M,1-Math.exp(-e*T)),{yaw:h,pitch:d}=r;(n||this.yaw==null)&&(this.yaw=h,this.pitch=d,o.swayX=o.swayY=0);let u=(c.reduced?.13:1)*(1-c.stabilizer*.007),f=Math.hypot(t.vx,t.vz);o.intensity=(c.reduced?.18:1)*c.sway*.01,o.pace=l(o.pace,t.grounded?As(1,f/5.5):0,10),o.stride+=e*As(f*2.15+2,16);let p=h-this.yaw,x=d-this.pitch;this.yaw=h,this.pitch=d;let g=e>.055||c.reduced||t.dead?0:As(.46,.004/mr(.001,e))*(1-.92*t.aim);o.turnX=p*cf(d)*g,o.turnY=-x*g,o.swayX=l(o.swayX,Qa.clamp(p/mr(e,.001)*.013,-.055,.055),30),o.swayY=l(o.swayY,Qa.clamp(x/mr(e,.001)*.012,-.05,.05),30);let m=cf(h)*t.vx-es(h)*t.vz,v=c.bob*.01*u*(1-t.aim*.78),_=.044*o.pace*es(o.stride)*v,w=.0035*es(performance.now()*.0019)*u*(1-.87*t.aim);o.eye=l(o.eye??t.eye,t.eye,26),a.position.set(t.x+cf(h)*_+t.vx*i,t.y+o.eye+w+.039*es(2*o.stride)*v*o.pace-.056*t.land*u,t.z-es(h)*_+t.vz*i);let A=a.position.y<3.4&&(Math.abs(t.x)>17||t.z>11.5||t.z<-8.5);this.rig.intensity=l(this.rig.intensity,A?.41:1.08,5),this.rig.color.setHex(A?13493234:16773599);let y=(-.006*m+.019*es(o.stride)*o.pace)*u*c.roll*.01*(1-.8*t.aim);a.rotation.set(d+.008*t.kick*u-.016*t.land*u,h,y,"YXZ"),a.fov=l(a.fov,c.fov-17*t.aim+4*t.sprint*u,12),a.updateProjectionMatrix()}pulse(t){!this.s.lighting||this.s.safe||(this.flashTime=1,this.flash.position.copy(t))}render(t,e){let{s:n,r:i,scene:r,cam:o,sun:a}=this;this.flashTime*=Math.exp(-t*32),this.flash.intensity=this.flashTime*2.7*n.lighting,this.map.update(o,n,t),this.tick++,i.info.reset(),i.shadowMap.autoUpdate=!1,n.shadows&&this.tick%[1,5,2,1][n.shadows]===0&&(n.shadowDistance<34&&this.shadow(),i.shadowMap.needsUpdate=!0),this.lens.render(r,o,a,n,t,this.motion,e,this.flashTime,this.view)}};function Um(){if(typeof document>"u")return{};let s=4711,t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function e(c,l,h,d){let u=document.createElement("canvas");u.width=l,u.height=h;let f=u.getContext("2d");d(f,l,h);let p=new fi(u);return p.name=c,p.anisotropy=4,p.wrapS=p.wrapT=Ci,p.colorSpace=xe,p}function n(c,l,h){return c+(l-c)*h*h*(3-2*h)}function i(c,l,h){let d=c.createImageData(l,h),u=d.data,f=[7,13,29,67].map(p=>({n:p,a:Array.from({length:p*p},()=>t()-.5)}));for(let p=0;p<h;p++)for(let x=0;x<l;x++){let g=(x+p*l)*4,m=0;for(let{n:w,a:A}of f){let y=x*w/l,b=p*w/h,M=y|0,T=b|0,S=(M+1)%w,E=(T+1)%w,I=n(A[M+T*w],A[S+T*w],y-M),C=n(A[M+E*w],A[S+E*w],y-M);m+=n(I,C,b-T)}let v=t()>.97?t()*87:0,_=Math.min(255,241+m*21+(t()-.5)*33-v);u[g]=_,u[g+1]=_,u[g+2]=_,u[g+3]=255}c.putImageData(d,0,0);for(let p=0;p<1760;p++){let x=t()*l,g=t()*h,m=t()<.45,v=t()**7;c.strokeStyle=m?"#fffff59f":"#150f0a4d",c.lineWidth=.4+1.7*t(),c.beginPath(),c.moveTo(x,g),c.lineTo(x+1+v*37,g+1+(t()-.5)*v*26),c.stroke()}}let r=e("Flecked paint",512,512,i),o=e("Spiral drainage pipe",256,256,(c,l,h)=>{i(c,l,h);for(let d=0;d<16;d++)c.fillStyle="#251b1291",c.fillRect(0,d*16,l,4),c.fillStyle="#ffffffad",c.fillRect(0,d*16+4,l,2),c.fillStyle="#39241734",c.fillRect(0,d*16+14,l,2)}),a=e("Off-road tread",512,256,(c,l,h)=>{i(c,l,h);for(let d=0;d<32;d++)for(let u=0;u<6;u++){let f=d*16,p=39+u*30,x=u<3?9:-9;c.strokeStyle="#100f0b91",c.lineWidth=4,c.beginPath(),c.moveTo(f,p),c.lineTo(f+x,p+30),c.stroke()}for(let d of[19,40,96,159,215,236])c.fillStyle="#140c037d",c.fillRect(0,d,l,6),c.fillStyle="#ffffffdc",c.fillRect(0,d+6,l,3)});return{wear:r,hose:o,tread:a}}var Dh=Math.PI*2;function Om(s){let t=typeof document>"u"?{}:document.createElement("canvas"),e=768,n=384;t.width=e*4,t.height=n*8;let i=t.getContext?.("2d")||new Proxy({measureText(){return{width:360}}},{get:(A,y)=>A[y]||(()=>({addColorStop(){}}))}),r=new Map;function o(A,y){let b=r.size,M=b%4*e,T=Math.floor(b/4)*n;r.set(A,[(M+3)/t.width,1-(T+n-3)/t.height,(e-6)/t.width,(n-6)/t.height]),i.save(),i.translate(M,T),i.beginPath(),i.rect(0,0,e,n),i.clip(),y(),i.restore()}function a(A,y,b,M,T){i.fillStyle=T,i.fillRect(A,y,b,M)}function c(A,y,b=0){i.beginPath();for(let M=0;M<A.length;M+=2)i.lineTo(A[M],A[M+1]);b?(i.strokeStyle=y,i.lineWidth=b,i.stroke()):(i.fillStyle=y,i.fill())}function l(A,y,b,M,T){i.beginPath(),i.fillStyle=T,i.ellipse(A,y,b,M,0,0,Dh),i.fill()}function h(A,y,b,M,T,S,E="900 100px Arial",I=0){i.save(),i.font=E,i.fillStyle=S,i.textAlign="center",i.textBaseline="middle",i.translate(y,b),i.transform(M/i.measureText(A).width,0,-I*T/100,T/100,0,0),i.fillText(A,0,0),i.restore()}let d="#f1e6c9",u="#eabe4e",f="#973519",p="#1d3035",x="#236372",g="#121c1e",m="#b0472d",v=(A,y,b,M,T,S)=>{for(let E=0;E<T;E++)for(let I=0;I<S;I++)a(A+I*b/S,y+E*M/T,b/S+1,M/T+1,(I+E)%2?g:d)};function _(A=1){i.save();for(let y=0;y<14400*A;y++){let b=s()*e,M=s()*n,T=Math.pow(s(),16);i.globalAlpha=.04+.17*s(),a(b,M,.7+s()*3,.7+s()*3+15*T,s()<.7?"#362118":"#cbb19c")}i.globalCompositeOperation="destination-out";for(let y=0;y<1700*A;y++)i.globalAlpha=.3+.6*s(),a(s()*e,s()*n,.5+s()*2,.5+Math.pow(s(),7)*14,g);i.restore()}o("mast",()=>{a(0,0,e,n,p),a(0,0,e,28,u),a(0,356,e,28,u),v(0,36,102,312,6,2),h("FOUNDRY",425,155,578,208,d,"900 100px Arial",.17),h("R A C E W A Y   / /   1 9 8 4",410,291,544,63,u),_()});for(let[A,y,b,M,T]of[["vortex","VORTEX",d,"#26446a","M O D E L    S P O R T S"],["bolt","BOLT",d,f,"RACING   / /   SYSTEMS"],["track","DIRT  SERIES",g,u,"F   O   U   N   D   R   Y"],["logo","F / R",u,p,"F O U N D R Y"]])o(A,()=>{a(0,0,e,n,M);for(let S=0;S<5;S++)c([S*157-100,397,S*157,0,S*157+58,0,S*157-42,397],"#eeeeee10");a(55,251,645,8,b),h(y,390,166,629,229,b,"900 100px Arial",.22),h(T,376,310,570,68,b),_(.8)});for(let[A,y,b]of[["store","02","STORES"],["pit","03","PIT LANE"],["office","01","TIMING"],["service","04","SERVICE"],["exit","\u2197","EXIT"]])o(A,()=>{a(0,0,e,n,A==="exit"?"#276458":p),a(0,0,204,n,A==="exit"?d:u),h(y,102,200,156,204,p),h(b,484,199,461,173,d),_(.7)});o("warning",()=>{a(0,0,e,n,u);for(let A=-3;A<9;A++)c([A*160+35,0,A*160-98,384,A*160-15,384,A*160+118,0],g);_()}),o("flag",()=>{v(0,0,e,n,6,12),_(.75)}),o("paper",()=>{a(0,0,e,n,d),h("PLEASE RETURN TRANSPONDERS",382,47,710,56,g),a(30,96,710,8,f);for(let A=0;A<8;A++)for(let y=0;y<2;y++)a(40+y*370,127+A*24,260+s()*55,6,"#442e23b0");h("FOUNDRY     /     SERVICE      -      1984",372,348,581,33,f),_(.65)}),o("poster",()=>{a(0,0,e,n,d),a(0,0,e,103,m),v(0,102,765,216,4,15);for(let A=0;A<4;A++)c([236+A*74,102,126+A*74,318,351+A*74,318,462+A*74,102],A%2?u:p);h("ENDURANCE",384,63,700,102,d,"900 100px Arial",.15),h("07",385,226,192,245,d,"900 100px Arial",.15),h("F I N A L    2 0 0 6",386,360,670,60,g),i.globalCompositeOperation="destination-out";for(let A=0;A<100;A++)a(A*8,0,9,s()*7,g),a(A*8,n-s()*20-45*Math.sin(A*.2),9,75,g);i.globalCompositeOperation="source-over",_(1.34)}),o("lane",()=>{h("P I T    E N T R Y",383,82,665,125,d),c([90,215,518,215,518,155,685,249,518,350,518,286,90,286],d),_(2.5)}),o("arrows",()=>{for(let A=0;A<4;A++){let y=A*175;c([y+28,26,y+126,26,y+228,183,y+126,355,y+28,355,y+122,183],u)}_(1.2)}),o("mural",()=>{i.lineJoin=i.lineCap="round";for(let b=0;b<1050;b++){let M=85+s()*508,T=78+s()*248,S=s()**3;l(M,T,S*11,S*11,[m,x,p,u][b%4]+"a9")}for(let b=0;b<17;b++){let M=b*Dh/17;i.save(),i.translate(408,199),i.rotate(M),c([-20,80,-16,155,16,155,20,80],g),c([-11,80,-8,148,8,148,11,80],u),i.restore()}l(408,199,140,140,g),l(408,199,125,125,m),l(408,199,113,113,g);let A=[[26,305,238,284,278,297,22,344],[31,149,169,235,303,238,46,192],[32,80,228,185,309,176,176,83],[484,277,589,315,731,199,613,343],[435,116,637,69,714,30,648,112],[452,127,618,116,743,65,571,199]];for(let b=0;b<A.length;b++)c(A[b],g,15),c(A[b],b%2?x:m);for(let b=0;b<14;b++){let M=b*13+226;i.beginPath(),i.moveTo(87,M-68),i.bezierCurveTo(280,M-185,254,M+43,467,M-39),i.bezierCurveTo(697,M-159,585,M+23,744,M-108),i.strokeStyle=b%3?[x,p,x,"#78c1b3",u,x,x][b%7]:g,i.lineWidth=9,i.stroke()}let y=[283,117,314,69,393,40,450,46,504,90,528,166,496,199,467,232,427,265,345,259,319,214,274,183,283,117];c(y,g,24),c(y,d),c([296,105,372,60,438,57,480,78,345,80],u),c([291,121,406,166,513,119,501,179,438,183,400,204,359,180,299,173],g),c([319,147,397,168,356,171],u),c([481,145,426,170,462,171],m);for(let b=0;b<4;b++)c([348+b*24,210,357+b*21,246],g,13);c([389,45,410,112,428,52],m),_(1.5)});for(let[A,y,b,M]of[["graffA","NOIZ!","#469683","#b85a42"],["graffB","VOID","#ab713f","#44798a"],["graffC","FREAK","#a96d74","#4f877b"]])o(A,()=>{i.save(),i.translate(362,177),i.transform(1,-.16,-.22,1,0,0),i.lineCap="round",i.lineJoin="round",i.font="900 160px Arial",i.textAlign="center";for(let T=0;T<130;T++){i.globalAlpha=.8;let S=(s()-.5)*643,E=(s()-.5)*203;l(S,E,s()*27,s()*39,T%3?M:b),a(S,E,1+s()**3*6,80*s(),s()>.48?b:M)}for(let[T,S,E]of[[M,66,0],[p,53,11],[d,34,0],[g,22,0]])i.strokeStyle=T,i.lineWidth=S,i.strokeText(y,E,55+E);i.fillStyle=b,i.fillText(y,0,55),c([-262,77,262,67,-13,106],g),i.restore(),_(2)});for(let A=0;A<2;A++)o("tag"+A,()=>{for(let y=0;y<11;y++){let b=y%3?"#241711b0":"#343e4e94";i.save(),i.translate(43+y*58+s()*90,155+65*s()),i.rotate(s()-.5),i.beginPath(),i.moveTo(50,-94),i.bezierCurveTo(-120+s()*150,-186,-95,108,49,-11),i.quadraticCurveTo(48,51,49+s()*65,153),i.lineWidth=5+7*s(),i.strokeStyle=b,i.stroke(),i.restore()}i.beginPath(),i.ellipse(359,181,340,96,-.22,0,Dh),i.strokeStyle="#151310b4",i.lineWidth=4,i.stroke(),_(.3)});for(let A=0;A<3;A++)o("stain"+A,()=>{for(let b=0;b<16;b++){let M=s()*690+42,T=s()*86+10,S=A===1?"#733417":"#241f18";for(let E=0;E<110;E++){let I=M+(s()-.5)*T,C=Math.pow(s(),2)*353;i.globalAlpha=.035+s()*.1,a(I,6,s()*4,C,S)}}let y=i.createLinearGradient(0,0,0,n);y.addColorStop(0,"#ffffff"),y.addColorStop(.13,"#ffffff"),y.addColorStop(.78,"#fff3"),y.addColorStop(1,"#fff0"),i.globalAlpha=1,i.globalCompositeOperation="destination-in",a(0,0,e,n,y)});for(let A=0;A<3;A++)o("crack"+A,()=>{let y=(b,M,T,S,E)=>{let I=S;for(;S-- >0;){let C=b,z=M;T+=(s()-.5)*1.12,b+=Math.cos(T)*16,M+=Math.sin(T)*16;let N=E*(S/I+.2);c([C+1,z+1,b+1,M+1],"#e4e3d9b0",N*1.65),c([C,z,b,M],"#241915ae",N),I>14&&s()<.19&&y(b,M,T+.92,9,N*.54)}};for(let b=0;b<5;b++)y(383,139,b*Dh/5,22+Math.floor(s()*9),2+s()*5)});o("wear",()=>{for(let A=0;A<4;A++){let y=(A-1.5)*172;for(let b=0;b<480;b++){let M=s()-.5,T=e/2+y+40*Math.sin(M*3),S=n/2+M*n*.91;a(T+s()*39-19,S,4+s()*11,s()*17,"#1612102e")}}}),o("grate",()=>{a(0,0,e,n,"#1b1f1d");for(let A=0;A<28;A++)for(let y=0;y<10;y++)a(A*28,y*39,7,39,"#484b47"),a(A*28,y*39,26,4,"#6e6e61");_(.35)}),o("drain",()=>{for(let A=0;A<32;A++){let y=104+s()*550,b=87+s()*220,M=i.createRadialGradient(y,b,0,y,b,76);M.addColorStop(0,"#29272149"),M.addColorStop(1,"#21181400"),a(y-80,b-80,160,160,M)}}),o("grid",()=>{i.strokeStyle="#273232d0",i.lineWidth=3;for(let A=-12;A<38;A++)c([A*30,0,A*30+360,384],"#252625",2),c([A*30,0,A*30-360,384],"#353333",2)});let w=new fi(t);return w.colorSpace=xe,w.anisotropy=8,w.name="The Foundry \xB7 handpainted lettering and weathering",{map:w,labels:r}}var ye=Math.PI*2,De=(...s)=>new V(...s),Nh=(s,t,e)=>s+(t-s)*e,{min:Kb,max:d4,abs:lf,sin:gr,cos:xr,floor:f4}=Math,km=De(0,1,0),Vm=new Map;function Hm(s){if(typeof s=="object")return s;let t=Vm.get(s);return t||(t=new Xt(s),Vm.set(s,t)),t}var Jb=(s,t)=>Hm(s).clone().multiplyScalar(t),Qb=[1.61,.72,3.04,1.09,2.43,.15],hf=class{constructor(t,e,n){this.mat=t,this.layer=e,this.paint=n,this.p=[],this.c=[],this.n=[],this.t=[],this.i=[]}vertex(t,e,n,i,r,o,a,c,l,h=1){let d=Hm(l);this.p.push(t,e,n),this.n.push(i,r,o),this.t.push(a,c),this.c.push(d.r*h,d.g*h,d.b*h)}quad(t,e,n,i,r,o,a,c,l,h,d,u,f=null){let p=this.p.length/3,x=r*l-o*c,g=o*a-i*l,m=i*c-r*a,v=1/(Math.hypot(x,g,m)||1);x*=v,g*=v,m*=v,f&&(x=f.x,g=f.y,m=f.z),this.paint&&c>.24&&r===0&&a===0&&l===0&&(i===0||o===0)&&this.paint.face(this,p,t+i/2,e+c/2,n+o/2,x,m,lf(i+o),c);let[_,w,A,y]=d||[0,0,Math.hypot(i,r,o)/2.2,Math.hypot(a,c,l)/2.2],b=Array.isArray(u)?u:[u??1,u??1,u??1,u??1];this.vertex(t,e,n,x,g,m,_,w,h,b[0]),this.vertex(t+i,e+r,n+o,x,g,m,_+A,w,h,b[1]),this.vertex(t+i+a,e+r+c,n+o+l,x,g,m,_+A,w+y,h,b[2]),this.vertex(t+a,e+c,n+l,x,g,m,_,w+y,h,b[3]),this.i.push(p,p+1,p+2,p,p+2,p+3)}finish(){if(!this.p.length)return null;let t=new Ae;for(let[n,i,r]of[["position","p",3],["normal","n",3],["uv","t",2],["color","c",3]])t.setAttribute(n,new Zt(this[i],r)),this[i]=null;t.setIndex(this.i),this.i=null,this.inkIds&&t.setAttribute("rfInkIds",new ma(this.inkIds,4)),t.computeBoundingBox(),t.computeBoundingSphere();let e=new Fe(t,this.mat);return e.castShadow=!this.mat.userData.noCast&&this.layer===0,e.receiveShadow=!this.mat.isMeshBasicMaterial,e.name="Foundry \xB7 "+this.mat.name+(this.layer?" / details":""),e}};function tw(){if(typeof document>"u")return{mark(){},texture:()=>new Ge};let s=document.createElement("canvas"),t=1536;s.width=t,s.height=t;let e=s.getContext("2d");return e.setTransform(t/50,0,0,t/36,t/2,t/2),{mark:(i,r,o,a,c=.5)=>{e.save(),e.translate(i,r);for(let[l,h]of[[.08,1],[.18,.54],[.32,.22],[.55,.15],[.82,.08]])e.fillStyle="rgba(28,19,11,"+Math.min(.7,h*c)+")",e.beginPath(),e.roundRect(-o*.5-l,-a*.5-l,o+l*2,a+l*2,l+.01),e.fill();e.restore()},texture(){let i=new fi(s);return i.name="Occupancy \xB7 baked contact shadows",i.anisotropy=4,i.colorSpace=xe,i}}}function Gm(s){let t=61833905,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=(W,O)=>Nh(W,O,e()),i=W=>{t=W},r=new Ue,o=new Map,a=[],c={},l=[],h=[],d=new Set;r.name="The Foundry / RC exhibition centre";let u=0,f=null,{map:p,labels:x}=Om(e);d.add(p);let g=Lm(p,d);function m(W,O,H="standard"){let q=H==="standard"?vn:H==="lit"?Ua:On,nt=new q({...O,vertexColors:!0});return nt.name=W,c[W]=nt,nt}for(let W of["concrete","plaster","wood","metal","gravel","tiles"]){let O=s[W]||{},H=W==="metal",q=m(W,{color:16777215,roughness:H?.87:1,metalness:H?.34:0});if(O.map){for(let nt of["map","normalMap","roughnessMap","aoMap"])O[nt]&&(q[nt]=O[nt]);q.userData.height=O.displacementMap,q.normalScale.setScalar(W==="gravel"?.82:W==="plaster"?.6:.77),q.aoMapIntensity=.84}}let{wear:v,hose:_,tread:w}=Um();for(let W of[v,_,w])W&&d.add(W);m("trim",{roughness:.62,metalness:.3,map:v||null}),m("hose",{roughness:.86,map:_||null,bumpMap:_||null,bumpScale:.0021}),m("tire",{roughness:.81,map:w||null,bumpMap:w||null,bumpScale:.0037}),m("satin",{roughness:.41,metalness:.67}),m("plain",{roughness:.89,map:v||null}),m("bleed",{opacity:.66,transparent:!0,depthWrite:!1,side:ln}),m("rubber",{roughness:.95}),m("leaf",{side:ln,roughness:.83}),m("paint",{map:p,transparent:!0,depthWrite:!1,side:ln,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},"lit"),m("pane",{color:12705516,opacity:.19,transparent:!0,roughness:.13,metalness:.4,depthWrite:!1,side:ln}),m("skylight",{color:16775661,side:ln},"unlit").color.multiplyScalar(4.5),m("tube",{color:16775661},"unlit").color.multiplyScalar(4);for(let W of["skylight","paint","tube","bleed","pane"])c[W].userData.noCast=!0;let b=tw();function M(W,O=0,H=0){let q=f||o,nt=f?"free":u?(O<-12?"west":O>12?"east":"mid")+(H>1?"s":"n"):"building",it=W+u+nt,mt=q.get(it);if(!mt){if(!c[W])throw Error("Unknown material "+W);let bt=!u&&!f&&c[W].userData.height&&["plaster","wood","metal","concrete"].includes(W);mt=new hf(c[W],u,bt?g:null),q.set(it,mt)}return mt}function T(W,O,H,q,nt,it,mt="concrete",bt={}){let U={x:W,y:O,z:H,hx:q/2,hy:nt/2,hz:it/2,mat:mt,...bt};return h.push(U),O-nt*.5<=.05&&O+nt*.5>.06&&q*it<200&&b.mark(W,H,q,it,.42),U}function S(W,O,H,q,nt,it,mt,bt,U,ot,et){M(W,O,q).quad(O-it*mt*.5,H-bt*.5,q+nt*mt*.5,it*mt,0,-nt*mt,0,bt,0,U,ot,et)}function E(W,O,H,q,nt,it,mt,bt,U,ot=0){let et=gr(ot),tt=xr(ot);M(W,O,q).quad(O-tt*nt/2+et*it/2,H,q+et*nt/2+tt*it/2,tt*nt,0,-et*nt,-et*it,0,-tt*it,mt,bt,U)}function I(W,O,H,q,nt,it,mt,bt,U=16777215){if(!x.has(W))throw Error(W);if(!f&&U===16777215&&/^(graff|tag|stain|mural|lane|arrows)/.test(W)){let ot=u;g.add(O,H,q,nt,it,mt,bt,x.get(W),()=>F(ot,()=>S("paint",O,H,q,nt,it,mt,bt,U,x.get(W))));return}S("paint",O,H,q,nt,it,mt,bt,U,x.get(W))}function C(W,O,H,q,nt,it,mt=16777215,bt=0){E("paint",O,H,q,nt,it,mt,x.get(W),1,bt)}function z(W,O,H,q,nt,it,mt,bt=16777215,U,ot=0){let et=M(W,O,q),tt=gr(ot),lt=xr(ot),xt=(O*.423+q*.241+Qb[W.length%6])%2,dt=(H*.374+q*.361+O*.135)%2,gt=2.12,Dt=lt*nt,Ft=-tt*nt,B=tt*mt,R=lt*mt,$=O-(Dt+B)/2,st=H-it/2,ht=q-(Ft+R)/2,rt=[xt,dt,nt/gt,it/gt],Rt=[xt+.37,dt,mt/gt,it/gt],Lt=!f&&st>-.16&&st<.2&&it>.16?[.7,.67,1,.96]:1;et.quad($+B,st,ht+R,Dt,0,Ft,0,it,0,bt,rt,Lt),et.quad($+Dt,st,ht+Ft,-Dt,0,-Ft,0,it,0,bt,rt,Lt),et.quad($,st,ht,B,0,R,0,it,0,bt,Rt,Lt),et.quad($+B+Dt,st,ht+R+Ft,-B,0,-R,0,it,0,bt,Rt,Lt),et.quad($+B,st+it,ht+R,Dt,0,Ft,-B,0,-R,bt,[xt,dt,nt/gt,mt/gt],1),(st>.012||f)&&et.quad($,st,ht,Dt,0,Ft,B,0,R,bt,[xt,dt,nt/gt,mt/gt],.68),U&&T(O,H,q,nt,it,mt,typeof U=="string"?U:W)}function N(W,O,H,q,nt,it,mt,bt,U,ot=16777215){let et=De(O,H,q),tt=De(nt-O,it-H,mt-q),lt=tt.length();if(lt<1e-4)return;tt.normalize();let xt=De().crossVectors(tt,lf(tt.y)<.94?km:De(0,0,1)).normalize(),dt=De().crossVectors(xt,tt).normalize(),gt=M(W,O,q);et.addScaledVector(xt,-bt/2).addScaledVector(dt,-U/2),xt.multiplyScalar(bt),dt.multiplyScalar(U),tt.multiplyScalar(lt);let Dt=(Ft,B,R)=>gt.quad(Ft.x,Ft.y,Ft.z,B.x,B.y,B.z,R.x,R.y,R.z,ot);Dt(et.clone().add(dt),xt,tt),Dt(et.clone().add(xt),tt,dt),Dt(et.clone().add(xt),xt.clone().negate(),tt),Dt(et.clone().add(dt),tt,dt.clone().negate()),Dt(et.clone().add(dt).add(tt),xt,dt.clone().negate()),Dt(et,xt,dt)}function L(W,O,H,q,nt,it,mt=16777215,bt="y",U=10,ot=nt,et=0){let tt=bt==="y"?[O,H+it/2,q]:bt==="x"?[O+it/2,H,q]:[O,H,q+it/2],lt=bt==="y"?[O,H-it/2,q]:bt==="x"?[O-it/2,H,q]:[O,H,q-it/2];G(W,...lt,...tt,nt,mt,U,ot,et)}function G(W,O,H,q,nt,it,mt,bt,U=16777215,ot=8,et=bt,tt=0){let lt=M(W,O,q),xt=De(O,H,q),dt=De(nt,it,mt),gt=De(nt-O,it-H,mt-q),Dt=gt.length();if(Dt<1e-4)return;gt.normalize();let Ft=De().crossVectors(gt,lf(gt.y)<.99?km:De(0,0,1)).normalize(),B=De().crossVectors(Ft,gt).normalize(),R=lt.p.length/3,$=(ht,rt,Rt,_t,Lt=1)=>lt.vertex(ht.x,ht.y,ht.z,rt.x,rt.y,rt.z,Rt,_t,U,Lt),st=tt?8:4;for(let ht=0;ht<=ot;ht++){let rt=ht/ot*ye,Rt=Ft.clone().multiplyScalar(xr(rt)).addScaledVector(B,gr(rt)),_t=W==="hose"?ht/ot:ht/ot*ye*bt/2,Lt=xt.clone().addScaledVector(Rt,bt),zt=dt.clone().addScaledVector(Rt,et);if($(Lt,Rt,_t,.02,.88),$(zt,Rt,_t,W==="hose"?1.02:Dt*.5),$(Lt,gt.clone().negate(),xr(rt)*bt*.5,gr(rt)*bt*.5,.75),$(zt,gt,xr(rt)*bt*.5,gr(rt)*bt*.5),tt){let Gt=xt.clone().addScaledVector(Rt,tt),kt=dt.clone().addScaledVector(Rt,tt);$(Gt,Rt.clone().negate(),_t,.02,.5),$(kt,Rt.clone().negate(),_t,Dt*.5,.52),$(Gt,gt.clone().negate(),xr(rt)*tt/2,gr(rt)*tt/2,.69),$(kt,gt,xr(rt)*tt/2,gr(rt)*tt/2,.81)}if(!ht)continue;let pt=R+(ht-1)*st,Tt=pt+st;lt.i.push(pt,pt+1,Tt,Tt,pt+1,Tt+1),tt?lt.i.push(pt+4,Tt+4,pt+5,Tt+4,Tt+5,pt+5,pt+6,pt+2,Tt+2,pt+6,Tt+2,Tt+6,pt+7,Tt+3,pt+3,pt+7,Tt+7,Tt+3):ht>1&&ht<ot&&lt.i.push(R+2,pt+2,Tt+2,R+3,Tt+3,pt+3)}}function F(W,O){let H=u;u=W,O(),u=H}function k(W,O,H,q){let nt=f;f=new Map;let it=new Ue;F(0,q);for(let mt of f.values()){let bt=mt.finish();bt&&it.add(bt)}return f=nt,r.add(it),it.position.set(W,O,H),it}function X(W,O,H,q,nt,it,mt,bt,U){let ot=k(W,O,H,U);l.push({x:W,y:O,z:H,hx:q/2,hy:nt/2,hz:it/2,mass:bt,mat:mt,mesh:ot})}function j(W,O,H,q,nt,it){let mt=k(W,O,H,()=>z("pane",0,0,0,q,nt,it,11325159));T(W,O,H,q,nt,it,"glass",{mesh:mt,breakable:!0})}function Z(){g.project();let W=b.texture();d.add(W);let O=m("contact",{map:W,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},"unlit");O.userData.noCast=!0,E("contact",0,.003,0,50,36,16777215,[0,0,1,1]);for(let H of o.values()){let q=H.finish();if(!q)continue;let nt=q.geometry.boundingBox;r.add(q),H.layer&&a.push({item:q,box:nt,layer:H.layer})}o.clear()}function Q(W,O){let H=O.detail??2,q=O.geometry??2;for(let{item:nt,box:it,layer:mt}of a){let bt=it.distanceToPoint(W.position);nt.visible=mt===1?H>=1&&bt<[0,10,22,55][H]:H>1&&q>0&&bt<Kb([0,0,15,45][H],[0,11,20,54][q]),nt.castShadow=nt.visible&&q>=3&&mt===1&&bt<8&&!nt.material.userData.noCast}}function ut(){r.removeFromParent();let W=new Set;r.traverse(O=>{O.geometry&&W.add(O.geometry)});for(let O of W)O.dispose();for(let O of d)O.dispose();for(let O of Object.values(c))O.dispose();r.clear()}return{group:r,boxes:h,props:l,reseed:i,aabb:T,wall:S,floorTile:E,box:z,beam:N,tube:G,cyl:L,label:I,plan:C,glass:j,prop:X,detail:F,finish:Z,update:Q,dispose:ut,batch:M,lum:Jb,rnd:e,rand:n,shade:b.mark}}var{cos:x4,sin:Wm,abs:y4,min:ew,max:v4}=Math,ns=10132110,qm=8602673,oc=13537599,wn=3490625,Qe=4739154,Xm=2698027,nw=1777696;function Ym(s){let{box:t,wall:e,floorTile:n,label:i,plan:r,beam:o,tube:a,cyl:c,glass:l,aabb:h,batch:d,rnd:u,rand:f,lum:p,detail:x,group:g}=s;h(0,-.22,1.25,31.6,.44,19.1,"dirt");for(let y of[-1,1])h(16.4*y,-.22,1.25,1.2,.44,19.1,"concrete"),h(21*y,-.22,1.25,8,.44,19.1,y<0?"wood":"tiles"),h(0,-.22,y<0?-13.15:14.4,50,.44,y<0?9.7:7.2,"concrete");let m=p(14084349,1.35);n("gravel",0,0,1.25,31.6,19.1,14868691,[0,0,10.3,6.25]);for(let y of[-1,1])n("concrete",16.4*y,0,1.25,1.2,19.1,m),n(y<0?"wood":"tiles",21*y,0,1.25,8,19.1,p(14017779,y<0?1:1.22)),n("concrete",0,0,y<0?-13.15:14.4,50,y<0?9.7:7.2,m,[0,0,16.75,y<0?3.25:2.41]),t("trim",y*15.72,.01,1.26,.15,.034,19,oc);function v(y,b,M,T,S,E){let I=S/E,C=G=>y+G*T,z=G=>b-G*M,N=M?.22:.19;t("concrete",y-M*N/2,3.36,b-T*N/2,M?N:S,6.72,M?S:N,m,"concrete"),h(y-.1*M,9.08,b-.1*T,M?.2:S,4.76,M?S:.2,"glass");let L=(G,F,k,X,j,Z="trim",Q=.085,ut=.13)=>t(Z,C(G)+M*Q,F,z(G)+T*Q,M?ut:k,X,M?k:ut,j);for(let G=0;G<E;G++){let F=(G+.5)*I-S/2,k=C(F),X=z(F),j=f(.66,1.08);for(let W=0;W<3;W++){let O=[0,.61,4.64][W],H=[.61,4.03,2.08][W];e(W===1?"plaster":W?"wood":"concrete",k+M*.008,O+H/2,X+T*.008,M,T,I,H,W===1?p(15394780,j):W?p(15061179,j*.83):p(10134695,j),[G*.358,W*.5,I/(W===1?3.07:2.3),H/(W===1?3.07:2.3)],W===0?[.38,.31,.86,.88]:W===1?[.78,.82,.98,.97]:[.78,.68,.92,.95])}L(F,4.62,I,.13,ns,"trim",.089,.17),L(F,6.75,I,.18,Qe,"trim",.08,.17),L(F,10.96,I,.23,ns,"trim",.025,.15);for(let W=0;W<3;W++){let O=F+(W-1)*I/3,H=I/3;e("skylight",C(O)-M*.018,8.844,z(O)-T*.018,M,T,H-.012,3.98,p(16120572,f(.72,1.24)),null,[.45,.51,.9,.83]);for(let q=0;q<3;q++)L(O-H/2+q*H/3,8.875,q?.028:.07,3.99,Qe,"trim",.049,.04)}for(let W=1;W<6;W++)L(F,6.85+W*.665,I,.055,W===3?wn:Qe,"trim",.051,.041);let Z=F-I/2,Q=C(Z),ut=z(Z);L(Z,2.36,.42,4.72,m,"concrete",.13,.26),L(Z,7.6,.117,6.3,Qe,"trim",.18,.31),L(Z,5.47,.31,10.88,wn,"trim",.297,.071),h(Q+.14*M,5.47,ut+.14*T,M?.32:.41,10.94,M?.41:.32,"concrete"),x(1,()=>{L(Z,.4,.39,.78,qm,"metal",.333,.05);for(let W of[.18,.66,4.12,4.48,6.82])for(let O of[-.107,.107])c("satin",C(Z+O)+M*.38,W,z(Z+O)+T*.38,.035,.05,ns,M?"x":"z",6);u()<.65&&i("stain"+G%3,k+M*.018,3.35,X+T*.018,M,T,I,2.44)})}}v(0,-18,0,1,50,10),v(0,18,0,-1,50,10),v(-25,0,1,0,36,6),v(25,0,-1,0,36,6),h(0,11.24,0,50,.42,36,"metal");let _=-25;for(let[y,b]of[[-20,-16],[-13,-8],[-3.5,1.5],[6.1,10.8],[17,20],[25,25]]){if(y>_){t("plain",(_+y)/2,11.14,0,y-_,.22,36,7633270);let M=Math.floor((y-_)/.34);x(1,()=>{for(let T=0;T<M;T++)t("trim",_+(T+.5)*(y-_)/M,11.004,0,.07,.087,36,9804691)})}if(y===b)break;t("skylight",(y+b)*.5,11.28,0,b-y,.018,36,14872057);for(let M=0;M<=4;M++)t("trim",Nh(y,b,M/4),11.058,0,M%2?.041:.093,.13,36,Qe);for(let M=0;M<36;M++)t("trim",(y+b)*.5,11.033,M-17.5,b-y,.08,.054,wn);_=b}for(let y=-15;y<=15;y+=6){for(let b of[8.86,10.57]){for(let M of[-.1,.1])t("trim",0,b+M,y,50,.042,.25,y===-9?5460819:y===9?7042931:y===3?8817026:y===-3?6911090:5528413);t("metal",0,b,y,50,.23,.052,10329748)}for(let b=0;b<25;b++){let M=b*2-25;o("trim",M,8.99,y,M+1,10.42,y,.115,.129,ns),o("trim",M+1,10.42,y,M+2,8.99,y,.115,.129,ns),x(1,()=>{for(let T of[-.083,.083])t("trim",M+1,10.35,y+T,.262,.293,.044,Qe);b%2===0&&t("trim",M,9.63,y,.061,1.55,.075,ns)})}for(let b of[-1,1])o("trim",b*24.72,6.6,y,b*21.87,8.8,y,.193,.193,Qe);for(let b=-2;b<3;b++){let M=b*9+(y<0?1:-1),T=!(Math.abs(y)===3&&b===2)&&u()<.5;for(let S of[-.55,.55])a("trim",M+S,8.81,y,M+S,7.76,y,.017,wn,6);t("trim",M,7.72,y,1.48,.147,.398,8158066);for(let S of[-.087,.087])c(T?"tube":"trim",M,7.632,y+S,.036,1.36,T?15657177:11120292,"x",8);x(1,()=>{for(let S=0;S<=7;S++)t("trim",M+S*.198-.693,7.59,y,.013,.016,.403,Qe)})}}for(let y=-24;y<=24;y+=3)t("trim",y,10.77,0,.09,.197,36,6516075);for(let y of[-23,-15,0,15,23])for(let b=-15;b<15;b+=6)o("trim",y,10.43,b,y,8.97,b+6,.082,.085,Qe);for(let y of[-17,-16.52,-5,5,16.43,16.76]){let b=y===-17?.14:y===16.43?.111:.078;c("trim",y,8.47,0,b,36,y===-17?10306865:8420201,"z",12);for(let M=-15;M<16;M+=6)c("trim",y,8.47,M,b+.024,.14,wn,"z",10),t("trim",y,8.625,M,.063,.31,.06,wn)}for(let y of[-9,-3,3,9])for(let b=0;b<2;b++){let M=f(.33,1.55),T=S=>[-17+S*34,8.47-M*Math.abs(Wm(S*2*Math.PI)),y+Wm(S*2*Math.PI)*.12-b*.09];for(let S=0;S<28;S++)a("plain",...T(S/28),...T((S+1)/28),.019,nw,5)}t("concrete",0,3.035,-13.25,49.85,.33,9.5,m,"concrete"),t("metal",0,2.97,-8.47,49.85,.437,.134,10132113,"metal"),t("trim",0,3.173,-8.4,49.85,.09,.11,oc);for(let y of[-21,-15,-8,8,15,21]){t("concrete",y,1.45,-9.1,.43,2.9,.43,m,"concrete"),t("trim",y,.67,-9.1,.48,1.34,.48,9590834);for(let b of[-1,1])t("trim",y,.557+b*.3,-9.1,.485,.14,.485,13413225)}t("metal",0,2.755,-9.1,49.7,.32,.33,12109772,"metal");for(let y of[-20,-12,-3,3,12,20]){t("trim",y,2.802,-15,.245,.137,5.84,Qe),t("trim",y,2.793,-10.22,.246,.135,3.9,Qe);for(let b of[-10.4,-14.5])t("trim",y,2.66,b,1.39,.1,.23,wn),t("tube",y,2.598,b,1.31,.04,.18,15461084)}for(let[y,b]of[[-24.86,-14.35],[-12.05,12.05],[14.35,24.86]]){let M=Math.ceil((b-y)/1.6);for(let T=0;T<=M;T++){let S=Nh(y,b,T/M);t("trim",S,3.752,-8.57,.052,1.106,.069,Qe),t("satin",S,3.23,-8.57,.13,.054,.145,wn)}for(let T of[3.345,3.812,4.3])c("trim",(y+b)/2,T,-8.57,.04,b-y,T>4?oc:Qe,"x",8);for(let T of[3.345,3.812,4.3])h((y+b)/2,T,-8.57,b-y,.09,.09,"metal");h((y+b)/2,3.29,-8.57,b-y,.19,.1,"metal")}for(let y of[-13.2,13.2]){for(let b=0;b<20;b++){let M=(b+1)*.16,T=-1.7-(b+.5)*.34;t("trim",y,M-.048,T,2.14,.096,.34,7106672),t("metal",y,M-.1,T+.146,2.14,.17,.035,10132117),(b%4===3||b===0)&&t("trim",y,M-.022,T+.17,2.14,.055,.059,oc),h(y,M/2,T,2.14,M,.34,"metal"),x(1,()=>{for(let S of[-1,1])c("satin",y+.92*S,M+.002,T,.025,.018,ns,"y",6)})}for(let b of[-1,1]){let M=y+b*1.085;for(let T=0;T<20;T++){let S=-1.7-(T+.5)*.34,E=(T+1)*.16;t("metal",M,E/2,S,.063,E,.34,7629916),h(M,E+.48,S,.086,1.08,.34,"metal")}for(let T=0;T<=5;T++){let S=-1.7-T*1.36,E=.64*T;t("trim",M,E+.54,S,.067,1.08,.073,wn)}for(let T of[.514,1.103])a("trim",M,T,-1.7,M,T+3.2,-8.5,.042,T>1?oc:Qe,9);o("trim",M,.045,-1.61,M,3.252,-8.5,.184,.156,7960170)}}for(let y of[-1,1])i(y<0?"vortex":"mast",y*4.7,3.57,-8.325,0,1,6.84,1.29),t("trim",y*4.7,3.57,-8.367,6.88,1.32,.037,wn),h(y*4.7,3.57,-8.37,6.88,1.32,.053,"metal");for(let y of[-19,-10,0,10,19]){i(y===0?"mast":y<0?"vortex":"bolt",y,5.62,-17.65,0,1,y===0?7.5:5.6,1.74);for(let b of[17.6])i(y===0?"mast":y<0?"track":"logo",y,5.69,b,0,-1,y===0?7.5:5.6,1.75)}for(let y of[-24.6,24.6])for(let b=0;b<5;b++)i(["vortex","bolt","logo","track","mast"][b],y,5.68,b*6-12,-Math.sign(y),0,5.64,1.81);function w(y,b,M,T,S,E,I,C,z,N,L=4416615){let G=(S+E)/2,F=E-S,k=y+G*T,X=b-G*M,j=M?.21:F,Z=M?F:.21;if(t(z,k,I+C/2,X,j,C,Z,N,z==="plaster"?"concrete":z),!(C<1.7))for(let Q of[-1,1]){let ut=k+M*.107*Q,W=X+T*.107*Q;e("concrete",ut,I+.46,W,M*Q,T*Q,F,.92,L,[G*.33,0,F/2.3,.4],[.42,.4,.93,.91]),t("trim",k+M*.116*Q,I+.935,X+T*.116*Q,M?.025:F,.062,M?F:.025,15063997),t("trim",k+M*.12*Q,I+.028,X+T*.12*Q,M?.04:F,.077,M?F:.04,wn),F>2.3&&(i("stain"+Math.floor(u()*3),k+.11*M*Q,I+C*.75,X+.11*T*Q,M*Q,T*Q,F*.98,C*.49),u()<.33&&i("tag"+Math.floor(u()*2),k+.121*M*Q,I+1.27,X+.121*T*Q,M*Q,T*Q,ew(3.5,F-.22),1.69))}}function A(y,b,M,T,S,E,I,C=0,z=3.29,N="plaster",L=13882829){let G=S;for(let[F,k,X]of I){let j=F-k*.5,Z=F+k*.5;j>G&&w(y,b,M,T,G,j,C,z,N,L);let Q=X==="glass",ut=y+F*T,W=b-F*M,O=Q?2.27:2.42;if(z>O&&w(y,b,M,T,j,Z,C+O,z-O,N,L),Q){w(y,b,M,T,j,Z,C,1.09,N,L);let H=k/2-.04;for(let q of[-1,1])l(ut+q*T*k/4,C+1.685,W-q*M*k/4,M?.029:H,1.14,M?H:.029);t("trim",ut,C+1.66,W,M?.14:.046,1.2,M?.046:.14,Qe),t("trim",ut,C+1.092,W,M?.32:k,.05,M?k:.32,ns)}for(let H of[j,Z]){let q=y+H*T,nt=b-H*M;t("trim",q,C+O/2,nt,M?.233:.082,O,M?.082:.233,wn),x(1,()=>{if(!Q)for(let it of[-1,1])c("satin",q,C+1.19+it*.795,nt,.056,.19,12168849,"y",8)})}if(t("trim",ut,C+O,W,M?.244:k,.093,M?k:.244,wn),X&&!Q){let H=C+O+(z-O)*.5;t("trim",ut+M*.136,H,W+T*.136,M?.07:1.27,.427,M?1.27:.07,Xm),i(X,ut+M*.176,H,W+T*.176,M,T,1.24,.41)}G=Z}E>G&&w(y,b,M,T,G,E,C,z,N,L)}A(-17,0,1,0,-11,8.5,[[-8.9,2.32,"office"],[-5.35,2.9,"glass"],[-1.7,2.26,"exit"],[4.6,2.38,"office"]]),A(17,0,-1,0,-8.5,11,[[-5.65,2.7,"service"],[.62,2.6,"glass"],[5.1,2.75,"pit"],[9.32,1.78]]),A(0,-.8,0,-1,17,24.95,[[20.15,1.92,"office"]],0,3.34,"wood",12960687),A(0,2.7,0,1,17,24.95,[[21.31,2.12,"service"]],0,3.3,"metal",14277327),A(0,-12.8,0,1,-13.5,13.5,[[-9.95,2.32],[-2.94,3.02],[8,2.98]],0,2.87,"wood",13227482),A(0,-13.2,0,1,-13.5,13.5,[[-7.3,2.32,"exit"],[1.32,2.8,"glass"],[8.4,2.1,"store"]],3.2,3.55,"plaster",14080986);for(let y of[-13.4,13.4])A(y,0,-1,0,-18,-13.22,[[-15.53,1.84]],3.2,3.55,"wood",12829372);t("plain",0,6.86,-15.6,27.1,.22,4.8,6908260,"concrete"),A(0,11.5,0,-1,-24.88,24.88,[[-21.62,2.19,"service"],[-12.8,2.88,"pit"],[-7.32,2.9,"glass"],[-1.48,2.51,"exit"],[6.91,2.46,"office"],[14.37,2.72,"store"],[21.7,1.99]],0,3.46,"plaster",14343378),A(-10.19,0,-1,0,11.56,18,[[13.91,1.69,"store"]],0,3.4,"wood",13553352),A(9.06,0,-1,0,11.56,18,[[16.14,1.86,"exit"]],0,3.4,"plaster",12632255),t("plain",0,3.54,14.68,49.94,.16,6.8,7830136,"concrete");for(let y of[-1,1]){let b=21*y;t("plain",b,3.39,1.43,8.2,.2,19.83,7436153,"concrete"),t("trim",y*16.85,3.39,1.43,.1,.24,19.83,Qe);for(let M of y<0?[-5,1,4.2,8.4]:[-5,1,7]){let S=y<0&&M===4.2?16769195:M===1?12773119:15657175;t("trim",b,3.218,M,1.82,.14,.394,Qe),t("trim",b,3.158,M,1.682,.054,.362,wn);for(let E of[-1,1])c("tube",b,3.11,M+E*.079,.041,1.581,S,"x",9),t("trim",b+E*.808,3.11,M,.058,.118,.331,ns);x(1,()=>{for(let E=-3;E<=3;E++)t("trim",b+E*.256,3.065,M,.014,.018,.347,Qe)})}for(let M of[-.13,.13])c("trim",b+y*1.05+M,2.944,1.44,.077,19.85,M<0?wn:qm,"z",8)}for(let y of[-20,-15,-10,-5,0,5,10,15,20])t("trim",y,3.27,14.74,.31,.16,1.35,Xm),t("tube",y,3.173,14.74,.19,.062,1.25,14414845);for(let[y,b,M,T]of[[-21,2.746,4.2,16769195],[21,2.746,1,12773119],[3,2.298,-14.5,15069951]]){let S=new sr(T,4.15,4.15,2);S.position.set(y,b,M),S.userData.local=!0,g.add(S)}for(let y of[-1,1])i("mural",y*16.84,1.791,y<0?-1.46:-2.42,-y,0,y<0?3.61:3.32,2.06),i(y===1?"graffB":"graffA",y*16.84,1.58,y===1?7.41:3.37,-y,0,y===1?1.76:1,1.16),i("tag0",y*24.56,1.4,4.44,-y,0,4.44,2.3),i("tag1",y*24.56,1.66,-2.15,-y,0,4.48,2.44);for(let[y,b,M,T,S,E]of[[-2.85,11.34,-1,5.21,2.61,"graffA"],[10.13,11.34,-1,2.43,1.96,"graffC"],[-4.52,-13.05,1,3.05,1.8,"graffB"],[3.51,-12.65,1,4.55,1.94,"tag1"]])i(E,y,b===-13.05?4.69:1.52,b,0,M,T,S)}var{sin:ze,cos:dn,abs:iw,min:jm,max:Zm,pow:sw,PI:zh,sqrt:rw}=Math;function $m(s,t){let{batch:e,cyl:n,tube:i,detail:r,shade:o,rand:a,rnd:c,aabb:l,lum:h}=s;function d(m,v,_,w,A,y,b=!1){let M=b&&A>.7,T=e("concrete",m,_),S=M?32:b?20:8,E=c()*ye,I=a(-.87,.87),C=M?[[-.12,.94,.38],[.04,.95,.49],[.14,1,.78],[.235,.97,.96],[.29,.9,.73],[.36,.915,.93],[.42,.971,1],[.52,.963,1],[.596,.86,.87],[.65,.835,.65],[.663,.89,.94],[.74,.88,1],[.802,.79,.98],[.837,.719,.87],[.956,.606,.95],[1,.35,1],[1.01,.05,.96]]:[[-.125,.92,.44],[.08,.97,.49],[.29,1,.84],[.37,.873,.74],[.651,.926,1],[.8,.75,.97],[.96,.488,1],[1,.033,.97]],z=h(M?12097665:12625288,a(.72,1.13)),N=a(.04,.14),L=a(-.22,.19),G=a(-.16,.18),F=[];for(let[j,Z,Q]of C){let ut=[];for(let W=0;W<S;W++){let O=W*ye/S,H=.059*ze(3*O+E)+.088*dn(5*O-2*E)+.052*ze(8*O+3*j)+.025*dn(14*O+j*13),q=Z*dn(O),nt=Z*ze(O),it=1+H+a(-.027,.027),mt=q*w*it,bt=nt*y*it,U=m+mt*dn(I)+bt*ze(I)*.28+L*w*j,ot=_+bt*dn(I)-mt*ze(I)*.28+G*y*j,et=(N+.024*ze(E+j))*q+.067*nt+.046*ze(O*4+E+.6*j)*Z+.039*ze(U*4.4+ot*3.68)+a(-.007,.007);ut.push({p:De(U,v+A*(j+et),ot),ao:Q*a(.83,1.08)})}F.push(ut)}function k(j,Z,Q){let ut=Z.p.clone().sub(j.p).cross(Q.p.clone().sub(j.p)).normalize(),W=T.p.length/3;for(let{p:O,ao:H}of[j,Z,Q]){let q=(O.x-O.z*.4+O.y*.21)*.94,nt=(O.y+O.z*.67+O.x*.31)*.93;T.vertex(O.x,O.y,O.z,ut.x,ut.y,ut.z,q,nt,z,H*(.92+.12*ut.y))}T.i.push(W,W+1,W+2)}let X=F.at(-1);for(let j=0;j<S;j++){let Z=(j+1)%S;for(let Q=1;Q<F.length;Q++){let ut=F[Q-1],W=F[Q];(Q+j)%2?(k(ut[j],W[j],W[Z]),k(ut[j],W[Z],ut[Z])):(k(ut[j],W[j],ut[Z]),k(ut[Z],W[j],W[Z]))}j>0&&j<S-1&&k(X[0],X[Z],X[j])}b&&l(m,v+A*.46,_,w*1.69,A*.92,y*1.69,"dirt")}function u(m,v,_,w,A,y,b,M,T,S,E,I=6){let C=e("leaf",m,_),z=C.p.length/3,N=De(dn(w),0,ze(w)),L=De(-ze(w),0,dn(w)),G=a(-.22,.22);for(let F=0;F<=I;F++){let k=F/I,X=T*k*k,j=k*(M-X),Z=b*sw(Zm(0,ze((.06+k*.94)*zh)),.58)*(.78+.22*k),Q=G*y*k*k,ut=y*k*(.93+.07*k),W=De(m+ut*N.x+Q*L.x,v+A*j,_+ut*N.z+Q*L.z),O=De(-A*(M-3*X)*N.x,y,-A*(M-3*X)*N.z).normalize();for(let H=-1;H<=1;H++){let q=O.clone().addScaledVector(L,H*.51).normalize(),nt=Z*(H&&F>1&&E?a(F%3?.74:.12,1.18):1),it=H<0?.82:H>.5?.94:1.15,mt=S.clone().lerp(h(11963981,.84),k>.7?(k-.7)*.69:0);C.vertex(W.x+H*nt*L.x,W.y-iw(H)*Z*.46,W.z+H*nt*L.z,q.x,q.y,q.z,k,H,mt,(.41+.59*k)*it)}if(F){let H=z+F*3;for(let q=H;q<H+2;q++)C.i.push(q-3,q-2,q,q,q-2,q+1)}}}function f(m,v,_,w,A=!1){let y=14+Math.round(12*w),b=c()*ye;for(let M=0;M<y;M++){let T=M*2.399+b,S=M/y,E=a(.82,1.09)*w,I=h(A?9993553:S>.86?7695926:6913100,a(.53,1.18));u(m,v,_,T,E*(1.18-.54*S),E*(.16+.74*S),w*a(.034,.084),1.18,.12+S*.73,I,!1,6)}o(m,_,w*.55,w*.5,.31)}function p(m,v,_,w,A){let y=a(-.7,.65),b=a(-.22,.33),M=N=>[m+y*(.9*N*N+.1*N),v+w*N,_+b*ze(N*1.94)],T=M(1),S=18;for(let N=0;N<S;N++){let L=N/S,G=.132+.067*(1-L)+.04*L**5,F=h(8939086,a(.69,1));i("wood",...M(L),...M((N+1.15)/S),G,F,11,G*.86),N%2===0&&i("wood",...M(L+.019),...M(L+.054),G*.972,10450001,11,G*1.065)}let[E,I,C]=T,z=ye*c();for(let N=0;N<36;N++){let L=N/36,G=z+N*2.399,F=A*a(.8,1.21),k=h(L>.91?10055998:L>.7?4873767:6716716,a(.64,1.27));u(E,I-.115*L,C,G,F*(1.03-.28*L),F*(.14+L*.81),A*a(.063,.112),1.5-.7*L,.17+L*1.49,k,N%3===0,11)}r(1,()=>{for(let N=0;N<31;N++){let L=N/31,G=z+N*2.399+1.31,F=A*a(.64,1.22),k=h(L>.86?7625009:5005352,a(.59,1.12));u(E,I-.16*L,C,G,F*.97,F*(.31+L*.6),A*a(.021,.063),1.34-.47*L,.28+L*1.42,k,!0,10)}for(let N=0;N<25;N++){let L=N/25,G=N*2.399,[F,k,X]=M(L);u(F,k,X,G,.11,.26,.071,1,.27,h(8672824,a(.59,1.16)),!1,3)}})}function x(m,v,_,w,A,y=0){let T=e("leaf",m,_),S=T.p.length/3,E=a(.18,.42),I=a(-.12,.12),C=L=>{let G=y?jm(L*2.04,1)*zh*.5:0,F=y*ze(G)+L*L*I,k=y?w*(1-dn(L*zh/2)):w*L;return De(m+F,v+k,_+.13*F+.017*ze(L*4.7))},z=h(7898182,a(.69,1));for(let L=0;L<=21;L++){let G=jm(1,L/16),F=Zm(0,(L-16)*zh/10),k=C(G),X=C(G+.001).sub(C(G-.001)).normalize(),j=De(X.y,-X.x,0).normalize(),Z=j.clone().cross(X).normalize();k.addScaledVector(X,ze(F)*A*.95);for(let Q=0;Q<40;Q++){let ut=Q*ye/40+G*E,W=j.clone().multiplyScalar(dn(ut)).addScaledVector(Z,ze(ut)),O=dn(Q*ye*.25),H=A*(.945+.046*ze(G*3)+O*.078)*dn(F),q=k.clone().addScaledVector(W,H);if(W.multiplyScalar(dn(F)).addScaledVector(X,ze(F)),T.vertex(q.x,q.y,q.z,W.x,W.y,W.z,Q/40,G,z,(.86+O*.21)*(.59+.46*rw(G))),L){let nt=S+L*40+Q,it=S+L*40+(Q+1)%40;T.i.push(nt-40,nt,it-40,it-40,nt,it)}L<18&&L>1&&L%2===1&&Q%4===0&&r(2,()=>{let nt=W.clone().multiplyScalar(.019),it=q.clone().add(nt);it.y+=.012,i("plain",q.x,q.y,q.z,it.x,it.y,it.z,.0063,15322004,3,.0015)})}}let N=C(1);if(!y)for(let L=0;L<3;L++){let G=L*ye/3;i("leaf",N.x,N.y+A*.81,N.z,N.x+A*.49*dn(G),N.y+A*1.23,N.z+A*.49*ze(G),A*.064,11425832,5,A*.117)}}let g=[[4.37,1.67,1.58,1.48,1.2],[6.49,1.63,1.22,1.03,.91],[4.16,-.06,1.17,.88,.85],[5.7,.16,.78,.63,.72],[3.45,3.11,1.13,.66,.64],[-7.74,.36,1.18,1.18,1.02],[-8.08,1.61,.9,.73,.77],[-1.91,-.64,1.22,.98,1.14],[-.49,-1.16,1.18,.59,.58],[14.68,7.2,1.48,.82,1.27]];for(let[m,v,_,w,A]of g)d(m,0,v,_,w,A,!0),r(1,()=>{for(let y=0;y<9;y++){let b=y*2.399,M=a(.09,.334),T=m+dn(b)*_,S=v+ze(b)*A;d(T,0,S,M,M*a(.62,1.27),M*.84),y%4===0&&f(T,.064,S,a(.21,.56),c()<.32)}});p(5.36,.57,1.09,2.09,1.2),p(4.4,1.14,1.77,.87,.74),p(-7.56,.84,.67,1.71,1.02),p(14.61,.5,7.14,1.82,1.23);for(let[m,v,_,w]of[[6.43,2.53,.967,.111],[4.41,3.52,1.06,.153],[-7.04,-.74,.69,.104],[13.37,7.68,1.2,.139],[-1.83,.62,.69,.117],[7.2,.6,1.14,.115]])x(m,0,v,_,w),x(m,_*.41,v,_*.48,w*.59,-w*1.9),_>.9&&x(m,_*.31,v,_*.359,w*.67,w*2.37),o(m,v,w*2,w*2,.42);for(let[m,v,_]of[[4.81,3.46,.53],[5.29,3.62,.294],[5.18,3.07,.62],[7.1,2.16,.547],[6.92,2.33,.341],[7.63,1.86,.327],[7.5,1.36,.27],[4.1,3.48,.342],[3.88,3.61,.191],[-.72,-1.91,.55]])f(m,.019,v,_);r(2,()=>{let m=e("concrete");for(let v=0;v<1700;v++){let _=c(),w=t.getPointAt(_),A=t.getTangentAt(_),y=a(1.76,2.43)*(c()<.48?-1:1),b=a(.007,.049),M=w.x-y*A.z,T=w.z+y*A.x,S=h(12759708,a(.46,1.27)),E=m.p.length/3;for(let I=0;I<5;I++){let C=I*ye/5;m.vertex(M+b*dn(C),.001,T+b*.94*ze(C),.52*dn(C),.854,.52*ze(C),M,T,S,.55),m.i.push(E+I,E+5,E+(I+1)%5)}m.vertex(M+b*.22,b*a(.53,1.14),T,0,1,0,M,T,S)}})}var{sin:Bh,cos:uf,abs:yr,max:df,min:ow,pow:ac,floor:E4}=Math,ff=11906975,Uh=3552559,aw=2237221,Km=14195005,pf=11815219;function Jm(s){let{aabb:t,wall:e,box:n,label:i,plan:r,beam:o,tube:a,cyl:c,detail:l,batch:h,lum:d,rnd:u,rand:f,shade:p}=s,x=new bs([[-6,6.33],[0,6.33],[6,6.33],[9.7,5.9],[11,3],[10.13,.22],[9.1,-3.6],[6.2,-4.52],[-.5,-4.45],[-5.1,-4.44],[-9,-3.52],[-10.42,.23],[-8.88,4.93]].map(([S,E])=>De(S,0,E)),!0),g=204,m=1.64,v=[],_,w=h("gravel");function A(S,E){let I=S+.027*Bh(E*1.3)+.019*uf(E*2.3),C=(z,N,L)=>ac(df(0,1-yr(I-z)*N),1.59)*L;return 1-C(.17,26,.152)-C(.26,42,.19)-C(.291,37,.11)-C(.465,19,.087)-C(.53,31,.116)-C(.581,42,.185)-C(.736,32,.141)-C(.829,28,.193)}let y=d(16771800,1.13);for(let S=0;S<=g;S++){let E=S/g,I=x.getPointAt(E),C=x.getTangentAt(E),z=De(-C.z,0,C.x),N=yr(C.z),L=[],G=36,F=w.p.length/3;for(let k=0;k<=G;k++){let X=k/G,j=X*2-1,Z=I.clone().addScaledVector(z,m*j),Q=.011*Bh((I.x+I.z+X)*4)+.015*u()+.019*uf(E*ye*7),ut=.026+.023*(1-j*j)+N*.202*ac(X,4)+Q*.52;(k===0||k===G)&&L.push([Z.x,ut+.049,Z.z]);let W=(.96+.06*u()-.32*ac(yr(j),4))*A(X,E*ye*2);if(w.vertex(Z.x,ut,Z.z,-z.x*N*X**3*.23,1,-z.z*N*X**3*.23,Z.x*.51+.3,Z.z*.51+.7,y,W),S&&k){let O=F+k,H=O-G-1;w.i.push(H-1,O,O-1,H-1,H,O)}}if(S)for(let k=0;k<2;k++){let j=k===1&&S>91&&S<169?4471857:S%13===0?pf:S%13===1?Km:12691588;a("hose",...v[k],...L[k],.089,d(j,f(.81,1.18)),9);let Z=h("concrete"),Q=Z.p.length/3,ut=k?1:-1;for(let[[W,O,H],q]of[[v[k],_],[L[k],z]])Z.vertex(W+q.x*.21*ut,0,H+q.z*.21*ut,q.x*ut,.38,q.z*ut,W+H,0,y,.38),Z.vertex(W,O-.039,H,q.x*ut,.38,q.z*ut,W+H,O,y,.63);k?Z.i.push(Q,Q+2,Q+3,Q,Q+3,Q+1):Z.i.push(Q,Q+3,Q+2,Q,Q+1,Q+3)}v=L,_=z}function b(S,E,I,C,z,N){let L=C*.5,G=h("gravel"),F=N/2,k=I+F;for(let Q of[-1,1])t(S+Q*(F+I*.5),z/2,E,I,z,C,"dirt",{slope:"x",sign:-Q});t(S,z/2,E,N,z,C,"dirt");let X=28,j=26,Z=[];for(let Q=0;Q<=X;Q++){let ut=(Q/X*2-1)*k,W=S+ut,O=G.p.length/3,H=ow(1,(k-yr(ut))/I),q=.053+H*(z-.038),nt=Math.sign(ut)*(1-Math.max(0,Math.min(1,(F+.14-yr(ut))/.28)))*z/I,it=[];for(let mt=0;mt<=j;mt++){let bt=mt/j,U=2*bt-1,ot=E+L*U,et=.015*Bh(W*5+ot*4)+f(-.009,.009),tt=df(.023,q+et-.051*ac(yr(U),7));if(G.vertex(W,tt,ot,nt,1,U**7*.17,W*.57,ot*.57,y,A(bt,W*.6)*(.99-.17*yr(U)**5)),(mt===0||mt===j)&&it.push([W,tt,ot]),Q&&mt){let lt=O+mt,xt=lt-j-1;G.i.push(xt-1,xt,lt,xt-1,lt,lt-1)}}Z.push(it)}for(let Q=0;Q<2;Q++){let ut=Q===0?-1:1,W;for(let O=0;O<=X;O++){let[H,q,nt]=Z[O][Q],it=G.p.length/3;W&&a("hose",W[0],W[1]+.071,W[2],H,q+.071,nt,.056,11835761,8),W=Z[O][Q];for(let mt=0;mt<=6;mt++){let bt=mt/6,U=nt+ut*(bt*.27+f(-.034,.034))*ac(q,.63),ot=df(0,q*(1-bt)+f(-.036,.032));if(G.vertex(H,mt===6?0:ot,U,0,.21,ut,H*.72,ot*.72,y,.84-.33*bt),O&&mt){let et=it+mt,tt=et-7;Q?G.i.push(tt-1,et-1,et,tt-1,et,tt):G.i.push(tt-1,et,et-1,tt-1,tt,et)}}}}}b(.21,6.33,2.25,3.16,.9375,1.5),b(-2.63,-4.45,2.57,3.16,1.26,2.36),b(4.11,-4.44,1.78,3.02,.62,.94);for(let S of[4.34,8.31]){n("concrete",-4.66,.29,S,.58,.58,.58,15328465,"concrete"),n("trim",-4.66,.55,S,.42,.14,.42,Km),n("trim",-4.66,1.99,S,.202,2.94,.202,Uh,"metal"),n("trim",-4.66,2.97,S,.249,.49,.261,pf),a("trim",-4.66,2.32,S,-4.66,3.31,S+(S<6?.91:-.91),.053,Uh);for(let I of[-1,1])i("warning",-4.66+.114*I,.92,S,I,0,.19,.46),i("flag",-4.66+.114*I,1.71,S,I,0,.192,.95)}let M=-4.66;n("trim",M,3.19,6.325,.35,.91,4.56,Uh,"metal");for(let S of[-1,1])i("track",M+.19*S,3.19,6.325,S,0,4.49,.86);n("trim",M,2.66,6.32,.31,.25,1.36,aw);for(let S=-2;S<=2;S++)c(S===2?"tube":"trim",M,2.68,6.32+S*.246,.082,.345,S===2?13390893:7612452,"x");r("flag",M,.089,6.325,1.01,3.11,16777215);function T(S,E,I,C){for(let N=0;N<I;N++){let L=S+(N-(I-1)*.5)*1.45,G=d(N%3===2?14669760:pf,f(.84,1.1));n("trim",L,.122,E,1.41,.235,.564,G),n("trim",L,.43,E,1.411,.57,.33,G);for(let F of[-1,1]){n("trim",L+F*.6,.399,E,.16,.646,.452,G);for(let k=-2;k<3;k++)n("rubber",L+k*.21,.423,E+F*.169,.09,.181,.012,Uh);n("trim",L+F*.42,.72,E,.228,.026,.19,ff)}if(C){for(let F of[-.7,.7])a("trim",L+F,.72,E,L+F,1.291,E,.023,ff);for(let F of[.752,1.27])a("trim",L-.7,F,E,L+.7,F,E,.024,ff);i("grid",L,1.01,E,0,1,1.38,.506),t(L,.99,E,1.413,.58,.05,"metal")}}t(S,.36,E,I*1.45,.72,.48,"metal")}T(6.43,8.52,3,!0),T(-8.62,8.88,4,!1),T(6.17,-6.94,4,!1),T(-8.59,-6.78,3,!0),T(-4.73,2.03,3,!0);for(let[S,E,I]of[[11.86,-1.08,5],[11.13,-1.7,3],[10.4,-2.28,4],[-12.87,4.5,5],[-12.01,4.48,7],[-12.45,5.23,3],[9.24,9.71,4],[8.36,9.87,3],[-2,3.83,4],[-1.1,3.81,5],[2.17,-6.88,3],[1.33,-6.85,6],[-5.9,-1.12,8],[-5.04,-.77,4]]){for(let C=0;C<I;C++){let z=S+f(-.038,.038),N=E+f(-.038,.038),L=.122+C*.24,G=C===I-2&&u()<.44?10176568:d(2631722,f(.71,1.4)),F=h("tire",z,N),k=20,X=[[.237,-.092,-1,0,.06],[.285,-.117,-.31,-.96,.24],[.384,-.117,.11,-1,.14],[.413,-.089,.83,-.59,.12],[.423,0,1,0,.51],[.413,.089,.83,.59,.88],[.384,.117,.11,1,.93],[.285,.117,-.31,.96,.87],[.237,.092,-1,0,.97]],j=F.p.length/3,Z=u()*ye;for(let Q=0;Q<=k;Q++){let ut=Q*ye/k+Z,W=uf(ut),O=Bh(ut);for(let H=0;H<X.length;H++){let[q,nt,it,mt,bt]=X[H];if(F.vertex(z+W*q,L+nt,N+O*q,W*it,mt,O*it,Q/k,bt,G,q<.27?.54:.9),Q){let U=j+Q*X.length+H,ot=U-X.length,et=(H+1)%X.length-H;F.i.push(ot,ot+et,U,U,ot+et,U+et)}}}}t(S,.12*I,E,.812,.24*I,.812,"metal")}$m(s,x)}var{cos:Oh,sin:Es,abs:Qm,floor:P4}=Math;function t1(s,t){let{box:e,wall:n,label:i,plan:r,beam:o,cyl:a,tube:c,aabb:l,shade:h,lum:d,rand:u,rnd:f,detail:p}=s,x=7698802,g=3491138,m=2434601,v=10242102,_=14472636,w=12231559,A=14723415;function y(b,M,T,S=0,E=0){let{b:I,tag:C,pin:z,pt:N}=t(b,S,M,T),L=E===2?1.4:.61;if(E===2){I("trim",0,1.68,.029,L,.81,.059,g),I("wood",0,1.68,.066,L-.049,.764,.024,13084026),C("poster",-.371,1.68,.091,.49,.637);for(let F=0;F<3;F++){let k=-.01+.24*F,X=u(1.61,1.83);C("paper",k,X,.091,.217,.34,d(_,u(.71,1.4))),z(k,X+.156,.099,.014,.019,v)}C("paper",.153,1.454,.1,.274,.137)}else if(E===1)C("poster",-.08,1.731,.018,.553,.839),C("paper",.368,1.542,.016,.282,.382);else{I("trim",0,1.59,.081,L,.86,.16,x),I("trim",0,1.588,.174,L-.043,.815,.038,g),I("trim",.196,1.517,.214,.035,.191,.045,m),I("satin",-.064,1.781,.207,.238,.133,.029,x),C("warning",-.063,1.775,.23,.207,.096);for(let F=0;F<6;F++)I("trim",-.023,1.263+F*.031,.207,.316,.012,.015,m);for(let F of[-1,1]){for(let k of[1.224,1.959])z(.245*F,k,.197,.015,.027);c("trim",...N(.16*F,2.019,.073),...N(.16*F,3.24,.073),.036,x),I("trim",F*.159,2.54,.065,.102,.051,.143,m),I("trim",F*.139,.363,.053,.122,.218,.102,G()),c("trim",...N(.14*F,.431,.062),...N(.14*F,1.17,.062),.019,m)}C("stain1",.05,1.43,.014,1.25,2.58)}function G(){return d(_,u(.61,.93))}}for(let b of[[16.87,10.75,3],[-16.87,-6.71,1],[-17.139,-2.74,3,0,1],[-17.15,7.36,3],[-22.49,-.65,0,0,2],[-24.67,2.61,1,0,1],[-23,-.94,2],[24.77,1.31,3,0,2],[17.15,-2.96,1],[19.07,2.56,2,0,1],[24.71,9.57,3,0,1],[-11.95,11.36,2,0,1],[3.73,11.36,2],[10.13,11.651,0,0,1],[-8.76,11.65,0,0,2],[20.1,11.65,0],[12.11,17.7,2,0,1],[-11.46,17.69,2],[-5.01,17.7,2,0,1],[-12.13,-13.051,0,3.2],[10.38,-13.05,0,3.2,2],[3.95,-13.05,0,3.2,1],[-2.48,-17.79,0,3.2,2],[-15.61,-17.71,0,0,1],[-5.23,-12.96,2,0,1]])y(...b);for(let b of[-1,1]){for(let M of[-7,-3,1,5,9]){e("trim",21*b,3.226,M,7.82,.098,.135,x),e("trim",21*b,3.148,M,7.8,.04,.22,g);for(let T of[-1.24,1.24])e("trim",21*b+T,2.994,M,.052,.303,.046,g),e("satin",21*b+T,2.869,M,.057,.056,.13,x);e("trim",21*b,2.832,M,2.55,.054,.118,x)}for(let M of[19.71,22.82])e("trim",M*b,3.17,1.46,.073,.067,19.73,g),e("trim",M*b+.12,3.17,1.46,.053,.056,19.73,x);for(let M of[-6.51,3.8,8.45]){let T=21*b,S=(E,I)=>[T-.82+Es(E*3)+I,3.01-Es(E*3.142)*.52,M+E*1.97];for(let E of[0,1]){let[I,C,z]=S(E,0);e("trim",I+.022,C+.151,z,.115,.32,.07,x),e("trim",I+.022,C,z,.22,.111,.123,g)}for(let E of[0,.05])for(let I=0;I<9;I++)c("rubber",...S(I/9,E),...S((I+1)/9,E),.012,E?v:m,5)}}for(let b of[-23,-18,-12,-6,0,6,12,18,23])e("trim",b,3.362,14.7,.174,.183,6.38,x),e("trim",b,3.248,14.7,.276,.059,6.38,g);for(let b of[12.64,12.81,13.32,15.97]){a("trim",0,3.093,b,.052,49.89,b===12.81?v:x,"x",7);for(let M=-24;M<25;M+=3)e("trim",M,3.168,b,.041,.24,.154,g)}for(let[b,M,T]of[[-11.04,10.33,0],[4.74,10.67,0],[16.47,7.23,1.57],[16.49,-1.29,1.57],[-12.35,-10.36,0],[9.43,-10.26,0],[4.39,14.57,1.57],[23.16,8.36,1.57],[22.81,-4.36,1.57],[-11.38,14.1,1.57]])r("drain",b,.007,M,2.44,1.68,16777215,T),r("grate",b,.01,M,1.096,.384,_,T);i("lane",16.869,1.66,2.864,-1,0,1.67,.77),i("arrows",0,1.665,-12.647,0,1,2.53,.844),i("mural",-7.67,1.98,17.627,0,-1,3.72,2.12),i("graffB",11.69,1.42,-12.66,0,1,2.81,1.87),i("graffC",20.47,2.04,17.634,0,-1,4.61,2.51),i("graffA",-22.34,4.93,-17.62,0,1,4.09,2.17),i("tag1",18.68,4.87,-17.62,0,1,4.39,2.48),r("lane",13.441,.01,13.091,2.54,1.07,14931118),r("arrows",-.773,.008,15.49,1.98,.846,_);for(let b of[-1,1])for(let M=0;M<4;M++){let T=b*13.2;r("warning",T,.16*(5*M+1)+.006,-1.917-1.7*M,1.91,.119,_)}for(let b of[-1,1]){let M=-9.67+.114*b;a("trim",0,2.426,M,.098,49.95,b<0?x:v,"x",9);for(let T=-24;T<25;T+=3)a("trim",T,2.426,M,.13,.073,g,"x",8),e("trim",T,2.61,M,.047,.464,.073,g)}for(let b of[-21,-15,-8,8,15,21])i("warning",b,1.68,-8.866,0,1,.419,.377),i("stain2",b,1.8,-8.87,0,1,.436,1.649);for(let b=0;b<11;b++){for(let M of[18.57,22.75])e("plain",M,.004,-7.11+1.52*b,.061,.01,1.04,d(A,u(.63,.99)));for(let M of[-16.68,-14.29])e("plain",-19.84+3.92*b,3.203,M,1.48,.009,.049,d(w,u(.48,1.08)))}p(1,()=>{for(let[b,M,T]of[[-18.7,5.58,.42],[18.94,1.08,-.48],[21.51,-1.38,.42],[16.71,16.18,2.41],[-9.26,15.77,2.96],[-22.47,-12.11,1.16],[-21.92,-4.61,.72],[11.66,-10.54,.93],[8.11,9.72,.68]]){let S=E=>{let I=E*1.61-.76+.35*Es(4*E*ye),C=Es(E*7)*.3+.36*Oh(E*4*ye);return[b+I*Oh(T)+C*Es(T),.018+Qm(Es(E*6*ye))*.016,M-I*Es(T)+C*Oh(T)]};for(let E=0;E<73;E++)c("rubber",...S(E/73),...S((E+1)/73),.014,m,4);e("trim",...S(1),.121,.058,.063,v),e("trim",...S(0),.094,.048,.082,g)}for(let b=0;b<81;b++){let M=u(-24.39,24.39),T=u(-17.53,17.53);if(Qm(M)<15&&T<10.54&&T>-7.64)continue;let S=u(.57,1.85);if(r("drain",M,.006,T,S*2,S*1.7,_,f()*ye),b%2===0&&r("crack"+b%3,M,.009,T,S*1.5,S,d(_,.75),f()*ye),b%5===1&&r("wear",M,.012,T,1.4,1.71,_,f()*ye),b%3===0)for(let E=0;E<3;E++)r(E===1?"poster":"paper",M+u(-.4,.4),.014+E*.001,T+u(-.44,.44),.196,.274,d(w,u(.76,1.69)),u(0,ye));for(let E=0;E<13;E++){let I=u(.016,.097),C=M+u(-1,1),z=T+u(-.75,.75);e("plain",C,.008,z,I,.016,I*u(.34,1.06),d(E%2?w:g,u(.49,1.38)),null,f()*ye)}}for(let b=0;b<16;b++)r("drain",u(-23,23),3.205,u(-17.28,-9.14),2.06,1.41,w,f()*ye)});for(let b of[-23.44,-20.84]){a("trim",b,1.17,15.12+.124,.058,.408,g,"z",8),a("trim",b,1.17,15.12,.247,.044,v,"z",18,.247,.217);for(let S=0;S<5;S++){let E=S*ye/5;c("trim",b,1.17,15.12,b+.231*Oh(E),1.17+.231*Es(E),15.12,.021,v,6)}a("satin",b,1.17,15.12-.036,.068,.056,x,"z",7)}}var{sin:cw,cos:lw,abs:hw,PI:e1,floor:uw}=Math,vr=14998984,_r=11248531,Be=6186850,Mn=3425864,n1=14195005,br=10373940,cc=2368548,dw=1382425;var fw=5472899;function i1(s){let{aabb:t,box:e,plan:n,wall:i,label:r,tube:o,beam:a,cyl:c,detail:l,rand:h,rnd:d,shade:u,lum:f,prop:p}=s;function x(b,M,T,S=0){let E=Math.round(cw(S*e1/2)),I=Math.round(lw(S*e1/2)),C=(F,k,X)=>[b+F*I+X*E,M+k,T-F*E+X*I];return{pt:C,b:(F,k,X,j,Z,Q,ut,W,O)=>e(F,...C(k,X,j),E?ut:Z,Q,E?Z:ut,W,O),collision:(F,k,X,j,Z,Q,ut)=>t(...C(F,k,X),E?Q:j,Z,E?j:Q,ut),tag:(F,k,X,j,Z,Q,ut)=>r(F,...C(k,X,j),E,I,Z,Q,ut),pin:(F,k,X,j,Z,Q=_r)=>c("trim",...C(F,k,X),j,Z,Q,E?"x":"z",6),nx:E,nz:I}}function g(b,M,T,S=1.2,E=1.02,I=1.2){let C=f(15853516,h(.69,1.06));e("wood",b,M+E/2,T,S-.08,E-.02,I-.08,C),t(b,M+E/2,T,S,E,I,"wood");for(let z of[-1,1]){for(let N of[-1,1])e("wood",b+z*(S/2-.064),M+E/2,T+N*(I/2-.06),.126,E,.116,vr),e("wood",b+z*(S/2-.061),M+E/2+N*(E/2-.061),T,.125,.118,I,vr),e("wood",b,M+E/2+N*(E/2-.061),T+z*(I/2-.061),S-.25,.115,.12,vr);a("wood",b-S/2+.078,M+.12,T+z*(I/2-.015),b+S/2-.078,M+E-.12,T+z*(I/2-.015),.053,.13,14669247)}l(1,()=>{r("paper",b+S/2-.03,M+E*.58,T+.124,1,0,.31,.33),r("paper",b-S/2+.03,M+E*.41,T-.137,-1,0,.296,.315)})}function m(b,M,T,S=1,E=0){let{pt:I,b:C,collision:z,tag:N,pin:L}=x(b,E,M,T),G=2.16;for(let F=0;F<=S;F++){let k=(F-S*.5)*G;for(let X of[-.401,.397])C("trim",k,1.15,X,.07,2.3,.073,Mn),C("trim",k,.039,X,.151,.081,.133,Be);a("trim",...I(k,.16,-.39),...I(k,1.988,.395),.046,.03,Be),a("trim",...I(k,.16,.39),...I(k,1.988,-.395),.046,.03,Be),l(2,()=>{for(let X=0;X<19;X++)L(k,.12+X*.113,.44,.011,.013,cc)})}for(let F=0;F<S;F++){let k=(F+.5-S*.5)*G;z(k,1.08,0,G,2.16,.84,"metal");for(let X=0;X<4;X++){let j=.18+X*.62;C("wood",k,j-.038,0,G,.074,.85,13285530);for(let ut of[-1,1])C("trim",k,j-.049,ut*.43,G,.091,.048,br);let Z=2+uw(3*d()),Q=(G-.16)/Z;for(let ut=0;ut<Z;ut++){let W=k+(ut-(Z-1)/2)*Q,O=h(.22,.49),H=h(.49,.73),q=f(d()<.27?8423817:12162407,h(.71,1.14));X===3&&d()<.68||(C("plain",W,j+O/2,0,Q-.032,O,H,q),C("trim",W,j+O*.57,H*.502,.073,O*.86,.014,f(q,.68)),l(1,()=>{C("plain",W,j+O-.013,0,Q-.017,.034,H+.016,q),C("plain",W-Q*.227,j+O*.54,H*.51,.104,.079,.009,vr),d()<.6&&N("paper",W+Q*.2,j+O*.419,H*.52,.121,.13)}))}}}}function v(b,M,T,S=1){for(let E=0;E<S;E++){let I=M+E*.155;for(let C=-1;C<=1;C++)e("wood",b+C*.53,I+.077,T,.11,.141,.99,13154450),e("wood",b,I+.019,T+C*.417,1.21,.038,.153,14602428);for(let C=-3;C<=3;C++)e("wood",b+.005,I+.141,T+C*.144,1.22,.03,.109,f(14996152,h(.72,1.12)))}t(b,M+.078*S,T,1.22,.156*S,1,"wood")}for(let b of[-17.8,-6.24,3.11,12.71,21.04])m(b,-17.09,0,2);m(-23.96,-12.11,1,2),m(24.08,-13.44,-1,2),m(-5.91,-11.99,0,2),m(3.89,-11.99,0,1);for(let[b,M,T]of[[-19,-10.35,2],[-16.08,-10.42,1],[18.83,-10.67,2],[-.44,-14.91,1],[11.5,-11.73,1],[-12.54,-14.07,2],[-12.78,16.33,2],[-18.38,13.66,1],[14.41,16.82,1],[23.99,14.47,2],[-14.31,3,1]])g(b,0,M,1.26,.963,1.27),T===2&&g(b+.063,.963,M-.1,.98,.91,1.04);v(19.97,0,-10.65,4),v(-17.6,0,-10.25,5),v(-1.51,0,-11.42,3),v(19.57,0,16.87,8),v(-15.07,0,4.16,3);function _(b,M,T,S,E=4,I=6452339){let{b:C,pin:z,tag:N,collision:L}=x(b,M,T,S);L(0,1.003,0,E*.535,2.006,.57,"metal"),C("trim",0,1.007,0,E*.535,1.98,.56,Mn);for(let G=0;G<E;G++){let F=(G-(E-1)*.5)*.535;C("trim",F,1.02,.295,.526,1.913,.055,f(I,h(.72,1.12))),C("satin",F+.182,.99,.331,.039,.177,.034,Be),C("trim",F,1.639,.333,.131,.077,.025,_r),l(1,()=>{for(let k of[-1,1])for(let X=0;X<4;X++)C("trim",F,1+k*(.718+X*.047),.324,.256,.021,.017,Mn);z(F+.18,1.013,.357,.017,.021,dw),d()<.7&&N("paper",F-.05,1.384,.333,.18,.198);for(let k of[.41,1.44])C("trim",F-.247,k,.33,.043,.073,.018,Be)})}}function w(b,M,T,S,E=1,I=!0){let{b:C,collision:z,pt:N,tag:L,pin:G}=x(b,M,T,S),F=E*1.94;C("wood",0,.813,0,F,.086,.862,15260092),C("trim",0,.759,.409,F,.067,.048,Be);for(let k=0;k<=E;k++)C("trim",(k-E*.5)*(F-.09)/E,.381,0,.065,.765,.767,Mn);z(0,.427,0,F,.854,.861,"wood");for(let k=0;k<E;k++){let X=(k-(E-1)*.5)*1.94;C("trim",X-.617,.395,0,.597,.693,.754,Be);for(let j=0;j<3;j++){let Z=.184+j*.216;C("trim",X-.617,Z,.392,.577,.193,.036,11578512),C("trim",X-.617,Z+.036,.431,.176,.029,.041,Mn)}I&&(C("trim",X+.174,.905,-.105,.35,.095,.318,_r),C("trim",X+.174,1.141,-.118,.437,.392,.404,10722951),C("trim",X+.174,1.136,.083,.488,.412,.103,12366750),C("rubber",X+.174,1.143,.14,.415,.331,.038,cc),C("satin",X+.174,1.146,.158,.374,.292,.027,1450791),C("trim",X+.174,.88,.299,.476,.046,.169,_r),z(X+.174,1.105,0,.484,.524,.414,"metal"),l(2,()=>{for(let j=0;j<5;j++)C("trim",X+.174,.904,.243+.027*j,.446,.014,.012,Mn);G(X+.338,.959,.147,.01,.031,fw);for(let j=0;j<7;j++)C("trim",X+.174,1.342,.015-j*.029,.292,.016,.013,Be)})),l(1,()=>{for(let j=0;j<5;j++)C("plain",X-.62+j*.005,.893+j*.066,-.133,.34,.065,.43,[br,Be,_r,Mn,n1][j]);for(let j=0;j<2;j++){let[Z,Q,ut]=N(X+.701+j*.126,.936,-.175+d()*.29);c("trim",Z,Q,ut,.056,.16,j?cc:br,"y",10),c("satin",Z,Q+.079,ut,.05,.014,A,"y",10)}})}}let A=9607573;function y(b,M,T,S){let{b:E,pt:I,collision:C}=x(b,M,T,S);E("trim",0,.467,0,.434,.078,.463,Mn),E("trim",0,.827,-.214,.439,.253,.059,7881523);for(let z of[-1,1])o("trim",...I(z*.17,.009,-.228),...I(z*.17,.9,-.214),.019,Be),o("trim",...I(z*.17,.007,.218),...I(z*.17,.499,.18),.019,Be);C(0,.475,0,.44,.95,.461,"metal")}w(-17.79,0,5.29,-1,2),y(-18.75,0,4.5,-1),y(-19.12,0,6.78,-1),_(-24.19,0,6.55,1,6),w(-22.61,0,.006,0),w(-24,0,-4.77,1,2),y(-22.61,0,-5,1),y(-22.57,0,-3.37,1),_(-18.22,0,-1.37,2,3,8616293),_(-23.19,0,10.92,2,5),w(-20.94,0,3.4,2,1,!1),w(1.49,3.2,-13.9,2,2),y(2.42,3.2,-14.93,2),y(.27,3.2,-14.86,2),w(10.87,3.2,-17.24,0,2),_(-9.1,3.2,-17.39,0,8),_(5.41,3.2,-17.38,0,5),_(-3.18,3.2,-13.77,2,6,9921356);for(let b of[-20.83,-16.84,-6.19,6.27,17.44,21.35]){let M=hw(b)>13?-11.41:-12.29,T=b>0?7554863:3037800;for(let S=-2;S<=2;S++){let E=b+S*.642;e("trim",E,3.649,M,.597,.101,.492,T),e("trim",E,3.915,M-.22,.597,.518,.073,T),e("trim",E,3.435,M,.074,.451,.118,Be),e("trim",E,3.23,M,.319,.06,.231,Be),l(1,()=>e("plain",E,4.082,M-.176,.126,.052,.011,vr))}t(b,3.696,M,3.19,.992,.498,"metal")}g(-23.72,3.2,-10.77),g(-15.43,3.2,-16.6),g(15.3,3.2,-13.81),v(21.72,3.2,-15.31,4),m(23.91,-15.29,-1,2,3.2),_(23.97,0,-5.47,-1,6,8280384),m(23.94,7.14,-1,3),w(23.91,0,-.075,-1,2,!1),w(18.32,0,2.06,2,1,!1),w(18.09,0,10.69,2),y(18.92,0,9.83,2),v(19.27,0,-7.63,4),g(20.38,0,-7.5);for(let[b,M,T]of[[20.58,-2.12,-1],[20.02,6.4,1],[23.67,12.33,0],[-16.94,16.29,0]]){let{b:S,pt:E,collision:I}=x(b,0,M,T);I(0,.526,0,1.43,1.052,.696,"metal"),S("trim",0,.542,0,1.388,.887,.662,br);for(let C=0;C<5;C++){let z=.216+C*.147;S("trim",0,z,.344,1.23,.127,.041,10437426),S("satin",0,z+.048,.375,1.185,.035,.044,Be)}S("metal",0,1.016,0,1.43,.067,.714,12897990);for(let C of[-1,1])for(let z of[-1,1])c("rubber",...E(.58*C,.084,.246*z),.085,.061,cc,"x");l(1,()=>{for(let C=0;C<8;C++)S("trim",h(-.56,.51),1.067,h(-.28,.25),h(.055,.17),.04,.033,C%2?_r:Be)})}for(let b of[18.19,23.18]){let M=b<20?7.78:-3.58;e("metal",b,1.074,M,.34,2.149,.49,12290925,"metal"),e("trim",b,2.07,M,.406,.294,1.56,n1),e("trim",b,.093,M,.72,.183,.931,Be),r("warning",b-.178,1.039,M,-1,0,.455,.91);for(let T of[-.29,.29])c("trim",b,1.05,M+T,.038,1.96,Mn);c("trim",b,1.77,M+.57,.044,.41,cc),c("satin",b,1.533,M+.57,.093,.108,Be,"y",10,.093,.038)}for(let b of[-23.44,-20.84]){c("metal",b,1.58,16.45,.971,2.68,12436148,"y",20),t(b,1.475,16.45,1.81,2.95,1.81,"metal");for(let T of[.301,1.68,2.84])c("trim",b,T,16.45,.995,.112,Be,"y",20);for(let T of[-1,1])e("trim",b+.48*T,.156,16.45,.17,.315,1.32,Mn);for(let T of[-.19,.19])c("trim",b+T,2.49,16.45-1.12,.063,1.36,T<0?Mn:br),c("trim",b+T,1.86,16.45-1.08,.065,.49,Mn,"z"),c("trim",b+T,1.86,16.45-1.326,.134,.031,11354672,"z",10,.134,.098);r("paper",b,1.123,16.45-.989,0,-1,.539,.568)}for(let b=0;b<4;b++){let M=b===2?br:Be,T=15.45+b*.27;c("trim",-17.54,3.07,T,.101,14.54,M,"x"),c("trim",-10.67,1.52,T,.099,3.084,M);for(let S of[.47,.612,1.93,2.58])c("trim",-10.67,S,T,.129,.081,Mn)}_(-5.16,0,17.37,2,7,8741707),_(2.69,0,17.42,2,5),w(-2,0,12.26,0,2,!1),y(-3.27,0,13.43,0),m(5.61,12.27,0),m(15.41,12.29,0),m(10.29,13.19,1),w(16.8,0,16.94,2,1,!1),g(11.87,0,14.51);for(let[b,M,T]of[[-22.6,-14.6,0],[-1.72,-16.89,0],[-6.07,-16.91,3.2],[12.83,-11.3,0],[15.97,3,0],[-15.68,-1.66,0],[-10.9,9.84,0],[24.09,16.83,0],[8.28,13.26,0],[15.71,-16.73,3.2]]){let S=d()<.4?5079165:10045229;c("trim",b,T+.485,M,.312,.97,S,"y",16),t(b,T+.485,M,.613,.97,.613,"metal");for(let E of[.026,.343,.677,.957])c("trim",b,T+E,M,.326,.044,E>.9?Mn:Be,"y",16);c("satin",b+.211,T+.99,M,.054,.038,Mn,"y",8)}for(let[b,M,T=0]of[[8.26,3.76],[14.92,1.41],[-12.46,7.58],[-5.53,.53],[-16.11,-6.1],[-20.6,-2.78],[18.47,-4.35],[20.32,7.66],[18.51,14.93],[-8.68,15.81],[-16.55,13.62],[3.53,-10.44],[-5.13,-14.36],[-10.61,-12.18,3.2],[14.82,-10.32,3.2],[5.77,-14.28,3.2]])if(d()<.55){let S=d()<.5?4685193:br;p(b,T+.316,M,.427,.628,.427,"metal",6,()=>{c("trim",0,0,0,.202,.621,S,"y",12);for(let E of[-.298,-.122,.122,.298])c("trim",0,E,0,.214,.027,E>.29?_r:Be,"y",12);c("trim",.108,.312,0,.043,.021,Be,"y",8)})}else p(b,T+.242,M,.541,.48,.488,"wood",4,()=>{e("wood",0,0,0,.52,.467,.462,15193521);for(let S of[-1,1])for(let E of[-1,1])e("wood",.238*S,0,.21*E,.061,.482,.068,vr);for(let S of[-1,1])e("wood",0,.22*S,0,.534,.041,.49,vr)});t1(s,x)}function pw(s,t,e){return e<-8.5?t>=3?"North Gallery":"Storage":e>11.5?s<-10.19?"Boiler Room":s>9.06?"Pit Lane":"South Arcade":s<-17?"Timing Office":s>17?"Workshop":"Track Hall"}function s1(s={}){let t=Gm(s);Ym(t),t.reseed(88712),Jm(t),t.reseed(211726),i1(t),t.finish();let{group:e,boxes:n,props:i,update:r,dispose:o}=t,a={x:10.73,y:1.37,z:9.11,yaw:.422,pitch:.073},c=[[10.5,0,8.8,.46],[-11.25,0,-6.76,-2.39],[9.9,3.2,-11,2.64],[-11,3.2,-10.62,-2.71],[-14.8,0,8.92,-.81],[22.4,0,-6.66,1.87],[-21.71,0,8.94,-1.11],[21.26,0,9.83,.61],[-22.09,0,-6.4,-2.42],[-21.92,0,14.34,-.67],[5.32,0,15.54,.28],[-9.97,0,-15.83,-2.89],[8.26,0,-15.8,2.93],[21.57,0,15.2,.78],[3.72,3.2,-15.44,-2.75],[-15.5,0,-13.5,-1.94],[-6.92,0,14.5,-.32],[13.26,0,.11,.56],[17.1,0,-14.73,2.11],[-18.99,3.2,-15.88,-2.21]].map(([h,d,u,f])=>({x:h,y:d,z:u,yaw:f})),l=[[6,1.43,6.02],[10.62,1.56,1.13],[14.75,1.44,-.5],[6.38,1.53,-5.77],[2.21,1.44,-1.91],[4.27,1.52,9.13],[-2.9,1.55,7.65],[-8.73,1.61,5.42],[-13.31,1.42,2.48],[-10.18,1.57,-5.33],[-4.61,1.33,-6.39],[.57,1.57,-9.75],[7.62,1.46,-11.26],[12.21,1.36,5.43],[-6.31,4.66,-10.91],[4.37,4.65,-11.73],[-2.8,1.28,2.44],[-15.35,1.74,-3.37]].map(([h,d,u])=>({x:h,y:d,z:u}));return{group:e,boxes:n,props:i,update:r,dispose:o,spawns:c,targets:l,hero:a,room:pw}}var fc=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},Rs=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new P);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new P);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],x=i[0],g=i[1],m=i[2],v=i[3],_=i[4],w=i[5],A=i[6],y=i[7],b=i[8];return r[0]=o*x+a*v+c*A,r[1]=o*g+a*_+c*y,r[2]=o*m+a*w+c*b,r[3]=l*x+h*v+d*A,r[4]=l*g+h*_+d*y,r[5]=l*m+h*w+d*b,r[6]=u*x+f*v+p*A,r[7]=u*g+f*_+p*y,r[8]=u*m+f*w+p*b,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new P);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=mw,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do d=h-l,i[d+n*r]+=i[d+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let u=i[r+n*o]/i[r+n*r];l=h;do d=h-l,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--l)}}while(--a);r=2;do{o=r-1;do{let u=i[r+n*o]/i[r+n*r];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--l)}while(o--)}while(--r);r=2;do{let u=1/i[r+n*r];l=n;do d=n-l,i[d+n*r]=i[d+n*r]*u;while(--l)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,d=e*c,u=n*a,f=n*c,p=i*c,x=r*o,g=r*a,m=r*c,v=this.elements;return v[0]=1-(u+p),v[1]=h-m,v[2]=d+g,v[3]=h+m,v[4]=1-(l+p),v[5]=f-x,v[6]=d-g,v[7]=f+x,v[8]=1-(l+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},mw=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],P=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Rs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=gw,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=xw;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(r1),r1.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};P.ZERO=new P(0,0,0);P.UNIT_X=new P(1,0,0);P.UNIT_Y=new P(0,1,0);P.UNIT_Z=new P(0,0,1);var gw=new P,xw=new P,r1=new P,Wn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new P,this.upperBound=new P,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,o1),l=o1),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=a1,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=a1,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(p<0||f>p)}},o1=new P,a1=[new P,new P,new P,new P,new P,new P,new P,new P],qh=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Xh=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},Sn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new P),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=yw,i=vw;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new P);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,d=l*i+c*n-o*r,u=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+d*-c-u*-a,e.y=d*l+f*-a+u*-o-h*-c,e.z=u*l+f*-c+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,d=t.w,u,f,p,x,g;return f=i*c+r*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),x=Math.sin((1-e)*u)/p,g=Math.sin(e*u)/p):(x=1-e,g=e),n.x=x*i+g*c,n.y=x*r+g*l,n.z=x*o+g*h,n.w=x*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*l),i.y+=u*(o*d+a*c-r*h),i.z+=u*(a*d+r*l-o*c),i.w+=u*(-r*c-o*l-a*h),i}},yw=new P,vw=new P,_w={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ut=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ut.idCounter=0;Ut.types=_w;var de=class s{constructor(t){t===void 0&&(t={}),this.position=new P,this.quaternion=new Sn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),n.vsub(t,i),e.conjugate(c1),c1.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new P),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new P),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},c1=new Sn,pc=class s extends Ut{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Ut.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new P;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new P;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new P,o=new P;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new P,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),r.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],g=new P;g.copy(x),r.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new P,h=new P,d=new P,u=new P,f=new P,p=new P,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],l);let v=g.testSepAxis(l,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(l))}else{let m=a?a.length:g.faces.length;for(let v=0;v<m;v++){let _=a?a[v]:v;l.copy(g.faceNormals[_]),n.vmult(l,l);let w=g.testSepAxis(l,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(l))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){r.vmult(t.uniqueAxes[m],h);let v=g.testSepAxis(h,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}else{let m=c?c.length:t.faces.length;for(let v=0;v<m;v++){let _=c?c[v]:v;h.copy(t.faceNormals[_]),r.vmult(h,h);let w=g.testSepAxis(h,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();let _=g.testSepAxis(p,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,mf),s.project(e,t,r,o,gf);let c=mf[0],l=mf[1],h=gf[0],d=gf[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(t,e){let n=new P,i=new P;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new P,l=new P,h=new P,d=new P,u=new P,f=new P,p=new P,x=new P,g=this,m=[],v=i,_=m,w=-1,A=Number.MAX_VALUE;for(let S=0;S<g.faces.length;S++){c.copy(g.faceNormals[S]),n.vmult(c,c);let E=c.dot(t);E<A&&(A=E,w=S)}if(w<0)return;let y=g.faces[w];y.connectedFaces=[];for(let S=0;S<g.faces.length;S++)for(let E=0;E<g.faces[S].length;E++)y.indexOf(g.faces[S][E])!==-1&&S!==w&&y.connectedFaces.indexOf(S)===-1&&y.connectedFaces.push(S);let b=y.length;for(let S=0;S<b;S++){let E=g.vertices[y[S]],I=g.vertices[y[(S+1)%b]];E.vsub(I,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[w]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(E),n.vmult(f,f),e.vadd(f,f);let C=y.connectedFaces[S];p.copy(this.faceNormals[C]);let z=this.getPlaneConstantOfFace(C);x.copy(p),n.vmult(x,x);let N=z-x.dot(e);for(this.clipFaceAgainstPlane(v,_,x,N);v.length;)v.shift();for(;_.length;)v.push(_.shift())}p.copy(this.faceNormals[w]);let M=this.getPlaneConstantOfFace(w);x.copy(p),n.vmult(x,x);let T=M-x.dot(e);for(let S=0;S<v.length;S++){let E=x.dot(v[S])+T;if(E<=r&&(console.log(`clamped: depth=${E} to minDist=${r}`),E=r),E<=o){let I=v[S];if(E<=1e-6){let C={point:I,normal:x,depth:E};a.push(C)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let d=new P;d.copy(l),e.push(d)}else{let d=new P;c.lerp(l,r/(r-o),d),e.push(d)}else if(o<0){let d=new P;c.lerp(l,r/(r-o),d),e.push(d),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new P);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new P);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,d,u=new P;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(o===void 0||p.x<o)&&(o=p.x),(l===void 0||p.x>l)&&(l=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(c===void 0||p.z<c)&&(c=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new P);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new P;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new P;t.vsub(l,h);let d=c.dot(h),u=new P;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=ww,c=0,l=0,h=Mw,d=t.vertices;h.setZero(),de.vectorToLocalFrame(n,i,e,a),de.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>c&&(c=p),p<l&&(l=p)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},mf=[],gf=[],bw=new P,ww=new P,Mw=new P,mc=class s extends Ut{constructor(t){super({type:Ut.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=P,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new pc({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new P),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Cs.set(r[o][0],r[o][1],r[o][2]),e.vmult(Cs,Cs),t.vadd(Cs,Cs),n(Cs.x,Cs.y,Cs.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Di[0].set(r.x,r.y,r.z),Di[1].set(-r.x,r.y,r.z),Di[2].set(-r.x,-r.y,r.z),Di[3].set(-r.x,-r.y,-r.z),Di[4].set(r.x,-r.y,-r.z),Di[5].set(r.x,r.y,-r.z),Di[6].set(-r.x,r.y,-r.z),Di[7].set(r.x,-r.y,r.z);let o=Di[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Di[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Cs=new P,Di=[new P,new P,new P,new P,new P,new P,new P,new P],If={DYNAMIC:1,STATIC:2,KINEMATIC:4},Pf={AWAKE:0,SLEEPY:1,SLEEPING:2},ee=class s extends Xh{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new P,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new P,this.previousPosition=new P,this.interpolatedPosition=new P,this.initPosition=new P,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new P,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new P,this.force=new P;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new P,this.quaternion=new Sn,this.initQuaternion=new Sn,this.previousQuaternion=new Sn,this.interpolatedQuaternion=new Sn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new P,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new P,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new P,this.invInertia=new P,this.invInertiaWorld=new Rs,this.invMassSolve=0,this.invInertiaSolve=new P,this.invInertiaWorldSolve=new Rs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new P(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new P(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Wn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new P,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new P),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new P),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new P,r=new Sn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=Sw,o=Tw,a=this.quaternion,c=this.aabb,l=Aw;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Ew,i=Cw;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=Iw;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=Pw,i=Lw;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=Fw;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=Dw;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=Nw,i=zw;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Bw;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),mc.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new P;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,x=this.angularFactor,g=c.x*x.x,m=c.y*x.y,v=c.z*x.z;r.x+=t*(p[0]*g+p[1]*m+p[2]*v),r.y+=t*(p[3]*g+p[4]*m+p[5]*v),r.z+=t*(p[6]*g+p[7]*m+p[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ee.idCounter=0;ee.COLLIDE_EVENT_NAME="collide";ee.DYNAMIC=If.DYNAMIC;ee.STATIC=If.STATIC;ee.KINEMATIC=If.KINEMATIC;ee.AWAKE=Pf.AWAKE;ee.SLEEPY=Pf.SLEEPY;ee.SLEEPING=Pf.SLEEPING;ee.wakeupEvent={type:"wakeup"};ee.sleepyEvent={type:"sleepy"};ee.sleepEvent={type:"sleep"};var Sw=new P,Tw=new Sn,Aw=new Wn,Ew=new Rs,Cw=new Rs,Rw=new Rs,Iw=new P,Pw=new P,Lw=new P,Fw=new P,Dw=new P,Nw=new P,zw=new P,Bw=new P,gc=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ee.STATIC)!==0||t.sleepState===ee.SLEEPING)&&((e.type&ee.STATIC)!==0||e.sleepState===ee.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=Uw;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Ow,i=kw,r=Vw,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new P;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Uw=new P;new P;new Sn;new P;var Ow={keys:[]},kw=[],Vw=[];new P;var G4=new P;new P;var bf=class extends gc{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Lo=class{constructor(){this.rayFromWorld=new P,this.rayToWorld=new P,this.hitNormalWorld=new P,this.hitPointWorld=new P,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},_1,b1,w1,M1,S1,T1,A1,Lf={CLOSEST:1,ANY:2,ALL:4};_1=Ut.types.SPHERE;b1=Ut.types.PLANE;w1=Ut.types.BOX;M1=Ut.types.CYLINDER;S1=Ut.types.CONVEXPOLYHEDRON;T1=Ut.types.HEIGHTFIELD;A1=Ut.types.TRIMESH;var ei=class s{get[_1](){return this._intersectSphere}get[b1](){return this._intersectPlane}get[w1](){return this._intersectBox}get[M1](){return this._intersectConvex}get[S1](){return this._intersectConvex}get[T1](){return this._intersectHeightfield}get[A1](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new P),e===void 0&&(e=new P),this.from=t.clone(),this.to=e.clone(),this.direction=new P,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Lo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Lo,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(l1),xf.length=0,t.broadphase.aabbQuery(t,l1,xf),this.intersectBodies(xf),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Hw,r=Gw;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(rM(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new P(0,0,1);e.vmult(l,l);let h=new P;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let p=new P,x=new P,g=new P;o.vsub(n,p);let m=-l.dot(p)/f;c.scale(m,x),o.vadd(x,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=Ww;o.from.copy(this.from),o.to.copy(this.to),de.pointToLocalFrame(n,e,o.from,o.from),de.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=qw,c,l,h,d;c=l=0,h=d=t.data.length-1;let u=new Wn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let p=l;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),de.pointToWorldFrame(n,e,t.pillarOffset,kh),this._intersectConvex(t.pillarConvex,e,kh,i,r,h1),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),de.pointToWorldFrame(n,e,t.pillarOffset,kh),this._intersectConvex(t.pillarConvex,e,kh,i,r,h1)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=Xw,p=Yw;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1);else{let x=(-h-Math.sqrt(u))/(2*l),g=(-h+Math.sqrt(u))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=jw,c=u1,l=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,x=this.to,g=p.distanceTo(x),m=l?l.length:h.length,v=this.result;for(let _=0;!v.shouldStop&&_<m;_++){let w=l?l[_]:_,A=h[w],y=u[w],b=e,M=n;c.copy(d[A[0]]),b.vmult(c,c),c.vadd(M,c),c.vsub(p,c),b.vmult(y,a);let T=f.dot(a);if(Math.abs(T)<this.precision)continue;let S=a.dot(c)/T;if(!(S<0)){f.scale(S,Ln),Ln.vadd(p,Ln),gi.copy(d[A[0]]),b.vmult(gi,gi),M.vadd(gi,gi);for(let E=1;!v.shouldStop&&E<A.length-1;E++){Ni.copy(d[A[E]]),zi.copy(d[A[E+1]]),b.vmult(Ni,Ni),b.vmult(zi,zi),M.vadd(Ni,Ni),M.vadd(zi,zi);let I=Ln.distanceTo(p);!(s.pointInTriangle(Ln,gi,Ni,zi)||s.pointInTriangle(Ln,Ni,gi,zi))||I>g||this.reportIntersection(a,Ln,r,i,w)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=Kw,c=iM,l=sM,h=u1,d=Jw,u=Qw,f=tM,p=nM,x=eM,g=t.indices;t.vertices;let m=this.from,v=this.to,_=this.direction;l.position.copy(n),l.quaternion.copy(e),de.vectorToLocalFrame(n,e,_,d),de.pointToLocalFrame(n,e,m,u),de.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let w=u.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let A=0,y=c.length;!this.result.shouldStop&&A!==y;A++){let b=c[A];t.getNormal(b,a),t.getVertex(g[b*3],gi),gi.vsub(u,h);let M=d.dot(a),T=a.dot(h)/M;if(T<0)continue;d.scale(T,Ln),Ln.vadd(u,Ln),t.getVertex(g[b*3+1],Ni),t.getVertex(g[b*3+2],zi);let S=Ln.distanceSquared(u);!(s.pointInTriangle(Ln,Ni,gi,zi)||s.pointInTriangle(Ln,gi,Ni,zi))||S>w||(de.vectorToWorldFrame(e,a,x),de.pointToWorldFrame(n,e,Ln,p),this.reportIntersection(x,p,r,i,b))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Mr),n.vsub(e,lc),t.vsub(e,yf);let r=Mr.dot(Mr),o=Mr.dot(lc),a=Mr.dot(yf),c=lc.dot(lc),l=lc.dot(yf),h,d;return(h=c*a-o*l)>=0&&(d=r*l-o*a)>=0&&h+d<r*c-o*o}};ei.CLOSEST=Lf.CLOSEST;ei.ANY=Lf.ANY;ei.ALL=Lf.ALL;var l1=new Wn,xf=[],lc=new P,yf=new P,Hw=new P,Gw=new Sn,Ln=new P,gi=new P,Ni=new P,zi=new P;new P;new Lo;var h1={faceList:[0]},kh=new P,Ww=new ei,qw=[],Xw=new P,Yw=new P,jw=new P,Zw=new P,$w=new P,u1=new P,Kw=new P,Jw=new P,Qw=new P,tM=new P,eM=new P,nM=new P;new Wn;var iM=[],sM=new de,Mr=new P,Vh=new P;function rM(s,t,e){e.vsub(s,Mr);let n=Mr.dot(t);return t.scale(n,Vh),Vh.vadd(s,Vh),e.distanceTo(Vh)}var Yh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},wf=class s{constructor(t,e,n){n===void 0&&(n={}),n=Yh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};wf.idCounter=0;var jh=class{constructor(){this.spatial=new P,this.rotational=new P}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},xc=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new jh,this.jacobianElementB=new jh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,d1),a.scale(h,f1),n.invInertiaWorldSolve.vmult(o,p1),i.invInertiaWorldSolve.vmult(c,m1),t.multiplyVectors(d1,p1)+e.multiplyVectors(f1,m1)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,Hh),l+=Hh.dot(t.rotational),c.vmult(e.rotational,Hh),l+=Hh.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=oM;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};xc.idCounter=0;var d1=new P,f1=new P,p1=new P,m1=new P,Hh=new P,oM=new P,Mf=class extends xc{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new P,this.rj=new P,this.ni=new P}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=aM,l=cM,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=lM,x=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;o.cross(m,c),a.cross(m,l),m.negate(x.spatial),c.negate(x.rotational),g.spatial.copy(m),g.rotational.copy(l),p.copy(r.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);let v=m.dot(p),_=this.restitution+1,w=_*u.dot(m)-_*h.dot(m)+f.dot(l)-d.dot(c),A=this.computeGiMf();return-v*e-w*n-t*A}getImpactVelocityAlongNormal(){let t=hM,e=uM,n=dM,i=fM,r=pM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},aM=new P,cM=new P,lM=new P,hM=new P,uM=new P,dM=new P,fM=new P,pM=new P;var W4=new P,q4=new P;var X4=new P,Y4=new P;new P;new P;var j4=new P,Z4=new P;var $4=new P,K4=new P,Zh=class extends xc{constructor(t,e,n){super(t,e,-n,n),this.ri=new P,this.rj=new P,this.t=new P}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=mM,o=gM,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},mM=new P,gM=new P,$h=class s{constructor(t,e,n){n=Yh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};$h.idCounter=0;var Fo=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Fo.idCounter=0;var J4=new P,Q4=new P,t5=new P,e5=new P,n5=new P,i5=new P,s5=new P,r5=new P,o5=new P,a5=new P,c5=new P;var l5=new P,h5=new P;new P;new P;new P;var u5=new P,d5=new P,f5=new P;new ei;new P;var p5=new P,m5=new P,g5=[new P(1,0,0),new P(0,1,0),new P(0,0,1)],x5=new P;var y5=new P,v5=new P,_5=new P;var b5=new P,w5=new P,M5=new P,S5=new P;var T5=new P,A5=new P,E5=new P;var C5=new P,R5=new P;var I5=new P,P5=new P,L5=new P,F5=new P,D5=new P,N5=new P,z5=new P;var B5=new P;var U5=new P,O5=new P,k5=new P,V5=new P,H5=new P,G5=new P,W5=new P,q5=new P,X5=new P;var Y5=new P,j5=new Wn;var Z5=new P,$5=new Wn,K5=new P,J5=new P,Q5=new P,tC=new P,eC=new P,nC=new P,iC=new P,sC=new Wn,rC=new P,oC=new de,aC=new Wn,Sf=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Tf=class extends Sf{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,d,u,f,p,x,g;if(a!==0)for(let w=0;w!==l;w++)c[w].updateSolveMassProperties();let m=yM,v=vM,_=xM;m.length=a,v.length=a,_.length=a;for(let w=0;w!==a;w++){let A=o[w];_[w]=0,v[w]=A.computeB(h),m[w]=1/A.computeC()}if(a!==0){for(let y=0;y!==l;y++){let b=c[y],M=b.vlambda,T=b.wlambda;M.set(0,0,0),T.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let y=0;y!==a;y++){let b=o[y];d=v[y],u=m[y],g=_[y],x=b.computeGWlambda(),f=u*(d-x-b.eps*g),g+f<b.minForce?f=b.minForce-g:g+f>b.maxForce&&(f=b.maxForce-g),_[y]+=f,p+=f>0?f:-f,b.addToWlambda(f)}if(p*p<r)break}for(let y=0;y!==l;y++){let b=c[y],M=b.velocity,T=b.angularVelocity;b.vlambda.vmul(b.linearFactor,b.vlambda),M.vadd(b.vlambda,M),b.wlambda.vmul(b.angularFactor,b.wlambda),T.vadd(b.wlambda,T)}let w=o.length,A=1/h;for(;w--;)o[w].multiplier=_[w]*A}return n}},xM=[],yM=[],vM=[];var cC=ee.STATIC;var Af=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Ef=class extends Af{constructor(){super(...arguments),this.type=P}constructObject(){return new P}},Te={sphereSphere:Ut.types.SPHERE,spherePlane:Ut.types.SPHERE|Ut.types.PLANE,boxBox:Ut.types.BOX|Ut.types.BOX,sphereBox:Ut.types.SPHERE|Ut.types.BOX,planeBox:Ut.types.PLANE|Ut.types.BOX,convexConvex:Ut.types.CONVEXPOLYHEDRON,sphereConvex:Ut.types.SPHERE|Ut.types.CONVEXPOLYHEDRON,planeConvex:Ut.types.PLANE|Ut.types.CONVEXPOLYHEDRON,boxConvex:Ut.types.BOX|Ut.types.CONVEXPOLYHEDRON,sphereHeightfield:Ut.types.SPHERE|Ut.types.HEIGHTFIELD,boxHeightfield:Ut.types.BOX|Ut.types.HEIGHTFIELD,convexHeightfield:Ut.types.CONVEXPOLYHEDRON|Ut.types.HEIGHTFIELD,sphereParticle:Ut.types.PARTICLE|Ut.types.SPHERE,planeParticle:Ut.types.PLANE|Ut.types.PARTICLE,boxParticle:Ut.types.BOX|Ut.types.PARTICLE,convexParticle:Ut.types.PARTICLE|Ut.types.CONVEXPOLYHEDRON,cylinderCylinder:Ut.types.CYLINDER,sphereCylinder:Ut.types.SPHERE|Ut.types.CYLINDER,planeCylinder:Ut.types.PLANE|Ut.types.CYLINDER,boxCylinder:Ut.types.BOX|Ut.types.CYLINDER,convexCylinder:Ut.types.CONVEXPOLYHEDRON|Ut.types.CYLINDER,heightfieldCylinder:Ut.types.HEIGHTFIELD|Ut.types.CYLINDER,particleCylinder:Ut.types.PARTICLE|Ut.types.CYLINDER,sphereTrimesh:Ut.types.SPHERE|Ut.types.TRIMESH,planeTrimesh:Ut.types.PLANE|Ut.types.TRIMESH},Cf=class{get[Te.sphereSphere](){return this.sphereSphere}get[Te.spherePlane](){return this.spherePlane}get[Te.boxBox](){return this.boxBox}get[Te.sphereBox](){return this.sphereBox}get[Te.planeBox](){return this.planeBox}get[Te.convexConvex](){return this.convexConvex}get[Te.sphereConvex](){return this.sphereConvex}get[Te.planeConvex](){return this.planeConvex}get[Te.boxConvex](){return this.boxConvex}get[Te.sphereHeightfield](){return this.sphereHeightfield}get[Te.boxHeightfield](){return this.boxHeightfield}get[Te.convexHeightfield](){return this.convexHeightfield}get[Te.sphereParticle](){return this.sphereParticle}get[Te.planeParticle](){return this.planeParticle}get[Te.boxParticle](){return this.boxParticle}get[Te.convexParticle](){return this.convexParticle}get[Te.cylinderCylinder](){return this.convexConvex}get[Te.sphereCylinder](){return this.sphereConvex}get[Te.planeCylinder](){return this.planeConvex}get[Te.boxCylinder](){return this.boxConvex}get[Te.convexCylinder](){return this.convexConvex}get[Te.heightfieldCylinder](){return this.heightfieldCylinder}get[Te.particleCylinder](){return this.particleCylinder}get[Te.sphereTrimesh](){return this.sphereTrimesh}get[Te.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ef,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Mf(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new Zh(n,i,u*f),g=p.length?p.pop():new Zh(n,i,u*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-u*f,x.maxForce=g.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];wr.setZero(),Io.setZero(),Po.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(wr.vadd(e.ni,wr),Io.vadd(e.ri,Io),Po.vadd(e.rj,Po)):(wr.vsub(e.ni,wr),Io.vadd(e.rj,Io),Po.vadd(e.ri,Po));let o=1/t;Io.scale(o,n.ri),Po.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),wr.normalize(),wr.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=wM,l=MM,h=_M,d=bM;for(let u=0,f=t.length;u!==f;u++){let p=t[u],x=e[u],g=null;p.material&&x.material&&(g=n.getContactMaterial(p.material,x.material)||null);let m=p.type&ee.KINEMATIC&&x.type&ee.STATIC||p.type&ee.STATIC&&x.type&ee.KINEMATIC||p.type&ee.KINEMATIC&&x.type&ee.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],c),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let _=p.shapes[v];for(let w=0;w<x.shapes.length;w++){x.quaternion.mult(x.shapeOrientations[w],l),x.quaternion.vmult(x.shapeOffsets[w],d),d.vadd(x.position,d);let A=x.shapes[w];if(!(_.collisionFilterMask&A.collisionFilterGroup&&A.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(d)>_.boundingSphereRadius+A.boundingSphereRadius)continue;let y=null;_.material&&A.material&&(y=n.getContactMaterial(_.material,A.material)||null),this.currentContactMaterial=y||g||n.defaultContactMaterial;let b=_.type|A.type,M=this[b];if(M){let T=!1;_.type<A.type?T=M.call(this,_,A,h,d,c,l,p,x,_,A,m):T=M.call(this,A,_,d,h,l,c,x,p,_,A,m),T&&m&&(n.shapeOverlapKeeper.set(_.id,A.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,d){let u=this.createContactEquation(a,c,t,e,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Gh),u.ni.scale(u.ni.dot(Gh),g1),Gh.vsub(g1,u.rj),-Gh.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(c.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}sphereBox(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool,f=ZM;n.vsub(i,Wh),e.getSideNormals(f,o);let p=t.radius,x=!1,g=KM,m=JM,v=QM,_=null,w=0,A=0,y=0,b=null;for(let L=0,G=f.length;L!==G&&x===!1;L++){let F=XM;F.copy(f[L]);let k=F.length();F.normalize();let X=Wh.dot(F);if(X<k+p&&X>0){let j=YM,Z=jM;j.copy(f[(L+1)%3]),Z.copy(f[(L+2)%3]);let Q=j.length(),ut=Z.length();j.normalize(),Z.normalize();let W=Wh.dot(j),O=Wh.dot(Z);if(W<Q&&W>-Q&&O<ut&&O>-ut){let H=Math.abs(X-k-p);if((b===null||H<b)&&(b=H,A=W,y=O,_=k,g.copy(F),m.copy(j),v.copy(Z),w++,d))return!0}}}if(w){x=!0;let L=this.createContactEquation(a,c,t,e,l,h);g.scale(-p,L.ri),L.ni.copy(g),L.ni.negate(L.ni),g.scale(_,g),m.scale(A,m),g.vadd(m,g),v.scale(y,v),g.vadd(v,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let M=u.get(),T=$M;for(let L=0;L!==2&&!x;L++)for(let G=0;G!==2&&!x;G++)for(let F=0;F!==2&&!x;F++)if(M.set(0,0,0),L?M.vadd(f[0],M):M.vsub(f[0],M),G?M.vadd(f[1],M):M.vsub(f[1],M),F?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,T),T.vsub(n,T),T.lengthSquared()<p*p){if(d)return!0;x=!0;let k=this.createContactEquation(a,c,t,e,l,h);k.ri.copy(T),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(p,k.ri),k.rj.copy(M),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(i,k.rj),k.rj.vsub(c.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}u.release(M),M=null;let S=u.get(),E=u.get(),I=u.get(),C=u.get(),z=u.get(),N=f.length;for(let L=0;L!==N&&!x;L++)for(let G=0;G!==N&&!x;G++)if(L%3!==G%3){f[G].cross(f[L],S),S.normalize(),f[L].vadd(f[G],E),I.copy(n),I.vsub(E,I),I.vsub(i,I);let F=I.dot(S);S.scale(F,C);let k=0;for(;k===L%3||k===G%3;)k++;z.copy(n),z.vsub(C,z),z.vsub(E,z),z.vsub(i,z);let X=Math.abs(F),j=z.length();if(X<f[k].length()&&j<p){if(d)return!0;x=!0;let Z=this.createContactEquation(a,c,t,e,l,h);E.vadd(C,Z.rj),Z.rj.copy(Z.rj),z.negate(Z.ni),Z.ni.normalize(),Z.ri.copy(Z.rj),Z.ri.vadd(i,Z.ri),Z.ri.vsub(n,Z.ri),Z.ri.normalize(),Z.ri.scale(p,Z.ri),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(c.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}}u.release(S,E,I,C,z)}planeBox(t,e,n,i,r,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}convexConvex(t,e,n,i,r,o,a,c,l,h,d,u,f){let p=p3;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,p,u,f)){let x=[],g=m3;t.clipAgainstHull(n,r,e,i,o,p,-100,100,x);let m=0;for(let v=0;v!==x.length;v++){if(d)return!0;let _=this.createContactEquation(a,c,t,e,l,h),w=_.ri,A=_.rj;p.negate(_.ni),x[v].normal.negate(g),g.scale(x[v].depth,g),x[v].point.vadd(g,w),A.copy(x[v].point),w.vsub(n,w),A.vsub(i,A),w.vadd(n,w),w.vsub(a.position,w),A.vadd(i,A),A.vsub(c.position,A),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,t3);let f=e.faceNormals,p=e.faces,x=e.vertices,g=t.radius,m=!1;for(let v=0;v!==x.length;v++){let _=x[v],w=s3;o.vmult(_,w),i.vadd(w,w);let A=i3;if(w.vsub(n,A),A.lengthSquared()<g*g){if(d)return!0;m=!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ri.copy(A),y.ri.normalize(),y.ni.copy(y.ri),y.ri.scale(g,y.ri),w.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult);return}}for(let v=0,_=p.length;v!==_&&m===!1;v++){let w=f[v],A=p[v],y=r3;o.vmult(w,y);let b=o3;o.vmult(x[A[0]],b),b.vadd(i,b);let M=a3;y.scale(-g,M),n.vadd(M,M);let T=c3;M.vsub(b,T);let S=T.dot(y),E=l3;if(n.vsub(b,E),S<0&&E.dot(y)>0){let I=[];for(let C=0,z=A.length;C!==z;C++){let N=u.get();o.vmult(x[A[C]],N),i.vadd(N,N),I.push(N)}if(qM(I,y,n)){if(d)return!0;m=!0;let C=this.createContactEquation(a,c,t,e,l,h);y.scale(-g,C.ri),y.negate(C.ni);let z=u.get();y.scale(-S,z);let N=u.get();y.scale(-g,N),n.vsub(i,C.rj),C.rj.vadd(N,C.rj),C.rj.vadd(z,C.rj),C.rj.vadd(i,C.rj),C.rj.vsub(c.position,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),u.release(z),u.release(N),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);for(let L=0,G=I.length;L!==G;L++)u.release(I[L]);return}else for(let C=0;C!==A.length;C++){let z=u.get(),N=u.get();o.vmult(x[A[(C+1)%A.length]],z),o.vmult(x[A[(C+2)%A.length]],N),i.vadd(z,z),i.vadd(N,N);let L=e3;N.vsub(z,L);let G=n3;L.unit(G);let F=u.get(),k=u.get();n.vsub(z,k);let X=k.dot(G);G.scale(X,F),F.vadd(z,F);let j=u.get();if(F.vsub(n,j),X>0&&X*X<L.lengthSquared()&&j.lengthSquared()<g*g){if(d)return!0;let Z=this.createContactEquation(a,c,t,e,l,h);F.vsub(i,Z.rj),F.vsub(n,Z.ni),Z.ni.normalize(),Z.ni.scale(g,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(c.position,Z.rj),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult);for(let Q=0,ut=I.length;Q!==ut;Q++)u.release(I[Q]);u.release(z),u.release(N),u.release(F),u.release(j),u.release(k);return}u.release(z),u.release(N),u.release(F),u.release(j),u.release(k)}for(let C=0,z=I.length;C!==z;C++)u.release(I[C])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,d){let u=h3,f=u3;f.set(0,0,1),r.vmult(f,f);let p=0,x=d3;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,c,t,e,l,h),_=f3;f.scale(f.dot(x),_),u.vsub(_,_),_.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(c.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=t.radius,p=e.elementSize,x=E3,g=A3;de.pointToLocalFrame(i,o,n,g);let m=Math.floor((g.x-f)/p)-1,v=Math.ceil((g.x+f)/p)+1,_=Math.floor((g.y-f)/p)-1,w=Math.ceil((g.y+f)/p)+1;if(v<0||w<0||m>u.length||_>u[0].length)return;m<0&&(m=0),v<0&&(v=0),_<0&&(_=0),w<0&&(w=0),m>=u.length&&(m=u.length-1),v>=u.length&&(v=u.length-1),w>=u[0].length&&(w=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let A=[];e.getRectMinMax(m,_,v,w,A);let y=A[0],b=A[1];if(g.z-f>b||g.z+f<y)return;let M=this.result;for(let T=m;T<v;T++)for(let S=_;S<w;S++){let E=M.length,I=!1;if(e.getConvexTrianglePillar(T,S,!1),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,d)),d&&I||(e.getConvexTrianglePillar(T,S,!0),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,d)),d&&I))return!0;if(M.length-E>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=S3,g=T3,m=M3;de.pointToLocalFrame(i,o,n,m);let v=Math.floor((m.x-p)/f)-1,_=Math.ceil((m.x+p)/f)+1,w=Math.floor((m.y-p)/f)-1,A=Math.ceil((m.y+p)/f)+1;if(_<0||A<0||v>u.length||w>u[0].length)return;v<0&&(v=0),_<0&&(_=0),w<0&&(w=0),A<0&&(A=0),v>=u.length&&(v=u.length-1),_>=u.length&&(_=u.length-1),A>=u[0].length&&(A=u[0].length-1),w>=u[0].length&&(w=u[0].length-1);let y=[];e.getRectMinMax(v,w,_,A,y);let b=y[0],M=y[1];if(!(m.z-p>M||m.z+p<b))for(let T=v;T<_;T++)for(let S=w;S<A;S++){let E=!1;if(e.getConvexTrianglePillar(T,S,!1),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(E=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,d,g,null)),d&&E||(e.getConvexTrianglePillar(T,S,!0),de.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(E=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,d,g,null)),d&&E))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,d){let u=v3;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(c,a,e,t,l,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,d){let u=g3;u.set(0,0,1),a.quaternion.vmult(u,u);let f=x3;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=y3;u.scale(u.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexParticle(t,e,n,i,r,o,a,c,l,h,d){let u=-1,f=b3,p=w3,x=null,g=_3;if(g.copy(i),g.vsub(n,g),r.conjugate(x1),x1.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let m=0,v=t.faces.length;m!==v;m++){let _=[t.worldVertices[t.faces[m][0]]],w=t.worldFaceNormals[m];i.vsub(_[0],y1);let A=-w.dot(y1);if(x===null||Math.abs(A)<Math.abs(x)){if(d)return!0;x=A,u=m,f.copy(w)}}if(u!==-1){let m=this.createContactEquation(c,a,e,t,l,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);let v=m.ri,_=m.rj;v.vadd(i,v),v.vsub(c.position,v),_.vadd(n,_),_.vsub(a.position,_),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,d)}particleCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,d)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=PM,f=LM,p=FM,x=DM,g=NM,m=zM,v=kM,_=IM,w=CM,A=VM;de.pointToLocalFrame(i,o,n,g);let y=t.radius;v.lowerBound.set(g.x-y,g.y-y,g.z-y),v.upperBound.set(g.x+y,g.y+y,g.z+y),e.getTrianglesInAABB(v,A);let b=RM,M=t.radius*t.radius;for(let C=0;C<A.length;C++)for(let z=0;z<3;z++)if(e.getVertex(e.indices[A[C]*3+z],b),b.vsub(g,w),w.lengthSquared()<=M){if(_.copy(b),de.pointToWorldFrame(i,o,_,b),b.vsub(n,w),d)return!0;let N=this.createContactEquation(a,c,t,e,l,h);N.ni.copy(w),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(b),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let C=0;C<A.length;C++)for(let z=0;z<3;z++){e.getVertex(e.indices[A[C]*3+z],u),e.getVertex(e.indices[A[C]*3+(z+1)%3],f),f.vsub(u,p),g.vsub(f,m);let N=m.dot(p);g.vsub(u,m);let L=m.dot(p);if(L>0&&N<0&&(g.vsub(u,m),x.copy(p),x.normalize(),L=m.dot(x),x.scale(L,m),m.vadd(u,m),m.distanceTo(g)<t.radius)){if(d)return!0;let F=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),de.pointToWorldFrame(i,o,m,m),m.vsub(c.position,F.rj),de.vectorToWorldFrame(o,F.ni,F.ni),de.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}let T=BM,S=UM,E=OM,I=EM;for(let C=0,z=A.length;C!==z;C++){e.getTriangleVertices(A[C],T,S,E),e.getNormal(A[C],I),g.vsub(T,m);let N=m.dot(I);if(I.scale(N,m),g.vsub(m,m),N=m.distanceTo(g),ei.pointInTriangle(m,T,S,E)&&N<t.radius){if(d)return!0;let L=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,L.ni),L.ni.normalize(),L.ni.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),de.pointToWorldFrame(i,o,m,m),m.vsub(c.position,L.rj),de.vectorToWorldFrame(o,L.ni,L.ni),de.vectorToWorldFrame(o,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}A.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=new P,f=SM;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let x=new P;x.copy(u),de.pointToWorldFrame(i,o,x,u);let g=TM;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;let v=this.createContactEquation(a,c,t,e,l,h);v.ni.copy(f);let _=AM;f.scale(g.dot(f),_),u.vsub(_,_),v.ri.copy(_),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(c.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},wr=new P,Io=new P,Po=new P,_M=new P,bM=new P,wM=new Sn,MM=new Sn,SM=new P,TM=new P,AM=new P,EM=new P,CM=new P;new P;var RM=new P,IM=new P,PM=new P,LM=new P,FM=new P,DM=new P,NM=new P,zM=new P,BM=new P,UM=new P,OM=new P,kM=new Wn,VM=[],Gh=new P,g1=new P,HM=new P,GM=new P,WM=new P;function qM(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=HM;s[(r+1)%i].vsub(o,a);let c=GM;a.cross(t,c);let l=WM;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Wh=new P,XM=new P,YM=new P,jM=new P,ZM=[new P,new P,new P,new P,new P,new P],$M=new P,KM=new P,JM=new P,QM=new P,t3=new P,e3=new P,n3=new P,i3=new P,s3=new P,r3=new P,o3=new P,a3=new P,c3=new P,l3=new P;new P;new P;var h3=new P,u3=new P,d3=new P,f3=new P,p3=new P,m3=new P,g3=new P,x3=new P,y3=new P,v3=new P,x1=new Sn,_3=new P;new P;var b3=new P,y1=new P,w3=new P,M3=new P,S3=new P,T3=[0],A3=new P,E3=new P,Kh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||v1(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||v1(e,h)}}};function v1(s,t){s.push((t&4294901760)>>16,t&65535)}var vf=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Rf=class{constructor(){this.data={keys:[]}}get(t,e){let n=vf(t,e);return this.data[n]}set(t,e,n){let i=vf(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=vf(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Jh=class extends Xh{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new P,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new P,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new bf,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Tf,this.constraints=[],this.narrowphase=new Cf(this),this.collisionMatrix=new qh,this.collisionMatrixPrevious=new qh,this.bodyOverlapKeeper=new Kh,this.shapeOverlapKeeper=new Kh,this.contactmaterials=[],this.contactMaterialTable=new Rf,this.defaultMaterial=new Fo("default"),this.defaultContactMaterial=new $h(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Lo?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.ALL,n.from=t,n.to=e,n.callback=i,_f.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.ANY,n.from=t,n.to=e,n.result=i,_f.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=ei.CLOSEST,n.from=t,n.to=e,n.result=i,_f.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ee&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=je.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=je.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(je.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=L3,i=F3,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=ee.DYNAMIC,u=-1/0,f=this.constraints,p=P3;c.length();let x=c.x,g=c.y,m=c.z,v=0;for(l&&(u=je.now()),v=0;v!==r;v++){let C=o[v];if(C.type===d){let z=C.force,N=C.mass;z.x+=N*x,z.y+=N*g,z.z+=N*m}}for(let C=0,z=this.subsystems.length;C!==z;C++)this.subsystems[C].update();l&&(u=je.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=je.now()-u);let _=f.length;for(v=0;v!==_;v++){let C=f[v];if(!C.collideConnected)for(let z=n.length-1;z>=0;z-=1)(C.bodyA===n[z]&&C.bodyB===i[z]||C.bodyB===n[z]&&C.bodyA===i[z])&&(n.splice(z,1),i.splice(z,1))}this.collisionMatrixTick(),l&&(u=je.now());let w=I3,A=e.length;for(v=0;v!==A;v++)w.push(e[v]);e.length=0;let y=this.frictionEquations.length;for(v=0;v!==y;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,w,this.frictionEquations,p),l&&(h.narrowphase=je.now()-u),l&&(u=je.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let b=e.length;for(let C=0;C!==b;C++){let z=e[C],N=z.bi,L=z.bj,G=z.si,F=z.sj,k;if(N.material&&L.material?k=this.getContactMaterial(N.material,L.material)||this.defaultContactMaterial:k=this.defaultContactMaterial,k.friction,N.material&&L.material&&(N.material.friction>=0&&L.material.friction>=0&&N.material.friction*L.material.friction,N.material.restitution>=0&&L.material.restitution>=0&&(z.restitution=N.material.restitution*L.material.restitution)),a.addEquation(z),N.allowSleep&&N.type===ee.DYNAMIC&&N.sleepState===ee.SLEEPING&&L.sleepState===ee.AWAKE&&L.type!==ee.STATIC){let X=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),j=L.sleepSpeedLimit**2;X>=j*2&&(N.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===ee.DYNAMIC&&L.sleepState===ee.SLEEPING&&N.sleepState===ee.AWAKE&&N.type!==ee.STATIC){let X=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),j=N.sleepSpeedLimit**2;X>=j*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,L,!0),this.collisionMatrixPrevious.get(N,L)||(hc.body=L,hc.contact=z,N.dispatchEvent(hc),hc.body=N,L.dispatchEvent(hc)),this.bodyOverlapKeeper.set(N.id,L.id),this.shapeOverlapKeeper.set(G.id,F.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=je.now()-u,u=je.now()),v=0;v!==r;v++){let C=o[v];C.wakeUpAfterNarrowphase&&(C.wakeUp(),C.wakeUpAfterNarrowphase=!1)}for(_=f.length,v=0;v!==_;v++){let C=f[v];C.update();for(let z=0,N=C.equations.length;z!==N;z++){let L=C.equations[z];a.addEquation(L)}}a.solve(t,this),l&&(h.solve=je.now()-u),a.removeAllEquations();let M=Math.pow;for(v=0;v!==r;v++){let C=o[v];if(C.type&d){let z=M(1-C.linearDamping,t),N=C.velocity;N.scale(z,N);let L=C.angularVelocity;if(L){let G=M(1-C.angularDamping,t);L.scale(G,L)}}}this.dispatchEvent(R3),l&&(u=je.now());let S=this.stepnumber%(this.quatNormalizeSkip+1)===0,E=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,S,E);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=je.now()-u),this.stepnumber+=1,this.dispatchEvent(C3);let I=!0;if(this.allowSleep)for(I=!1,v=0;v!==r;v++){let C=o[v];C.sleepTick(this.time),C.sleepState!==ee.SLEEPING&&(I=!0)}this.hasActiveBodies=I}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(is,ss),t){for(let r=0,o=is.length;r<o;r+=2)uc.bodyA=this.getBodyById(is[r]),uc.bodyB=this.getBodyById(is[r+1]),this.dispatchEvent(uc);uc.bodyA=uc.bodyB=null}if(e){for(let r=0,o=ss.length;r<o;r+=2)dc.bodyA=this.getBodyById(ss[r]),dc.bodyB=this.getBodyById(ss[r+1]),this.dispatchEvent(dc);dc.bodyA=dc.bodyB=null}is.length=ss.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(is,ss),n){for(let r=0,o=is.length;r<o;r+=2){let a=this.getShapeById(is[r]),c=this.getShapeById(is[r+1]);rs.shapeA=a,rs.shapeB=c,a&&(rs.bodyA=a.body),c&&(rs.bodyB=c.body),this.dispatchEvent(rs)}rs.bodyA=rs.bodyB=rs.shapeA=rs.shapeB=null}if(i){for(let r=0,o=ss.length;r<o;r+=2){let a=this.getShapeById(ss[r]),c=this.getShapeById(ss[r+1]);os.shapeA=a,os.shapeB=c,a&&(os.bodyA=a.body),c&&(os.bodyB=c.body),this.dispatchEvent(os)}os.bodyA=os.bodyB=os.shapeA=os.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Wn;var _f=new ei,je=globalThis.performance||{};if(!je.now){let s=Date.now();je.timing&&je.timing.navigationStart&&(s=je.timing.navigationStart),je.now=()=>Date.now()-s}new P;var C3={type:"postStep"},R3={type:"preStep"},hc={type:ee.COLLIDE_EVENT_NAME,body:null,contact:null},I3=[],P3=[],L3=[],F3=[],is=[],ss=[],uc={type:"beginContact",bodyA:null,bodyB:null},dc={type:"endContact",bodyA:null,bodyB:null},rs={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},os={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var{min:Sr,max:Qh,abs:tn,hypot:D3,sin:uC,cos:dC,sqrt:fC,floor:Bi,ceil:pC,exp:N3}=Math,Ee=(s,t=0,e=1)=>Sr(e,Qh(t,s)),as=(s,t,e,n)=>s+(t-s)*(1-N3(-e*n)),xi=.32,Fn=.5,Ff=(s,t)=>s*4096+t;function Ui(s,t,e){return s.slope==="x"?s.y+s.sign*s.hy*Ee((t-s.x)/s.hx,-1,1):s.slope==="z"?s.y+s.sign*s.hy*Ee((e-s.z)/s.hz,-1,1):s.y+s.hy}var yi=(s,t,e,n)=>Qh(0,tn(s.x-t)-s.hx)**2+Qh(0,tn(s.z-e)-s.hz)**2<n*n;function z3(s){if(!s.slope)return new mc(new P(s.hx,s.hy,s.hz));let t=[],e=s.hx,n=s.hy,i=s.hz,r=s.sign;for(let a of[-1,1])s.slope==="x"?t.push(new P(-r*e,-n,a*i),new P(r*e,-n,a*i),new P(r*e,n,a*i)):t.push(new P(a*e,-n,-r*i),new P(a*e,-n,r*i),new P(a*e,n,r*i));let o=[[0,2,1],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]];if(s.slope==="z"?r>0:r<0)for(let a of o)a.reverse();return new pc({vertices:t,faces:o})}var Df=class{constructor(t){this.buckets=new Map,this.stamp=0;for(let e of t){e.tag=0;let n=Bi((e.x-e.hx)*Fn),i=Bi((e.x+e.hx)*Fn),r=Bi((e.z-e.hz)*Fn),o=Bi((e.z+e.hz)*Fn);for(let a=n;a<=i;a++)for(let c=r;c<=o;c++){let l=Ff(a,c);this.buckets.has(l)||this.buckets.set(l,[]),this.buckets.get(l).push(e)}}}at(t,e,n,i,r){r.length=0;let o=++this.stamp,a=Bi((t-n)*Fn),c=Bi((t+n)*Fn),l=Bi((e-i)*Fn),h=Bi((e+i)*Fn);for(let d=a;d<=c;d++)for(let u=l;u<=h;u++){let f=this.buckets.get(Ff(d,u));if(f)for(let p of f)!p.disabled&&p.tag!==o&&tn(t-p.x)<=n+p.hx&&tn(e-p.z)<=i+p.hz&&(p.tag=o,r.push(p))}return r}},Nf=class extends gc{constructor(t,e){super(),this.grid=t,this.props=e,this.set=[],this.useBoundingBoxes=!0}collisionPairs(t,e,n){for(let i=0;i<this.props.length;i++){let r=this.props[i].body;if(r.sleepState!==ee.SLEEPING){let{x:o,z:a}=r.position,c=r.boundingRadius;for(let l of this.grid.at(o,a,c,c,this.set))this.intersectionTest(r,l.body,e,n)}for(let o=i+1;o<this.props.length;o++){let a=this.props[o].body;this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}}}};function E1(s,t,e){let n=s.x,i=s.y,r=s.z,o=-2*(t.y*r-t.z*i),a=-2*(t.z*n-t.x*r),c=-2*(t.x*i-t.y*n);return e.x=n+t.w*o-t.y*c+t.z*a,e.y=i+t.w*a-t.z*o+t.x*c,e.z=r+t.w*c-t.x*a+t.y*o,e}var Do=new P,No=new P,Is=new P;function C1(s,t,e,n,i,r,o,a){let c=-1/0,l=s.distance,h=0,d=1;if(tn(r)<1e-9){if(tn(e)>t.hx)return}else{let f=r<0?1:-1,p=(f*t.hx-e)/r;p>c&&(c=p,h=0,d=f),l=Sr(l,(-f*t.hx-e)/r)}if(tn(a)<1e-9){if(tn(i)>t.hz)return}else{let f=a<0?1:-1,p=(f*t.hz-i)/a;p>c&&(c=p,h=2,d=f),l=Sr(l,(-f*t.hz-i)/a)}if(c>=l||l<0)return;if(tn(o)<1e-9){if(tn(n)>t.hy)return}else{let f=o<0?1:-1,p=(f*t.hy-n)/o;p>c&&(c=p,h=1,d=f),l=Sr(l,(-f*t.hy-n)/o)}if(c>=l||l<0)return;let u=0;if(t.slope){u=t.sign*t.hy/(t.slope==="x"?t.hx:t.hz);let f=n-u*(t.slope==="x"?e:i),p=o-u*(t.slope==="x"?r:a);if(tn(p)<1e-9){if(f>0)return}else if(p<0){let x=-f/p;x>c&&(c=x,h=3)}else l=Sr(l,-f/p);if(c>l||l<0)return}s.distance=Qh(0,c),s.box=t,Is.set(h===0?d:0,h===1?d:0,h===2?d:0),h===3&&(Is.set(t.slope==="x"?-u:0,1,t.slope==="z"?-u:0),Is.normalize()),t.dynamic&&t.body.quaternion.vmult(Is,Is),s.nx=Is.x,s.ny=Is.y,s.nz=Is.z}function R1(s){let t=s.body;t.aabbNeedsUpdate&&t.updateAABB(),s.x=t.position.x,s.y=t.position.y,s.z=t.position.z,s.hx=t.aabb.upperBound.x-s.x,s.hy=t.aabb.upperBound.y-s.y,s.hz=t.aabb.upperBound.z-s.z;let e=s.mesh;e&&(e.position.copy(t.position),e.quaternion.copy(t.quaternion))}var tu=class{constructor(t,e,n){var r;this.emit=n,this.time=0,this.next=0,this.quality=e,this.static=t.boxes.map(o=>({...o,disabled:!1,mat:o.mat||"concrete",sign:o.sign===-1?-1:1})),this.props=(t.props||[]).map(o=>({...o,dynamic:!0,base:o,mass:Ee(o.mass||4,.85,150)})),this.grid=new Df(this.static),this.nearby=[],this.hit={},this.ceilingList=[],this.world=new Jh({gravity:new P(0,-9.81,0),allowSleep:!0,broadphase:new Nf(this.grid,this.props)}),this.world.collisionMatrix=new fc,this.world.collisionMatrixPrevious=new fc,this.world.defaultContactMaterial.friction=.49,this.world.defaultContactMaterial.restitution=.12,this.world.defaultContactMaterial.contactEquationStiffness=1e7,this.world.defaultContactMaterial.contactEquationRelaxation=4;let i={};if(this.props.length)for(let o of[...this.static,...this.props]){let a=i[r=o.mat]??(i[r]=new Fo({friction:o.mat==="metal"?.59:.78,restitution:o.mat==="wood"?.28:.39})),c=o.body=new ee({mass:o.dynamic?o.mass:0,position:new P(o.x,o.y,o.z),material:a,shape:z3(o),linearDamping:.15,angularDamping:.25,sleepSpeedLimit:.105,sleepTimeLimit:.6});this.world.addBody(c),o.breakable&&o.mesh&&(o.mesh.visible=!0),o.dynamic&&(o.last=-1,c.addEventListener("collide",l=>{let h=tn(l.contact.getImpactVelocityAlongNormal());h>1.15&&this.time-o.last>.12&&(o.last=this.time,n({type:"collision",x:o.x,y:o.y,z:o.z,mat:o.mat,speed:h,mass:o.mass}))}),R1(o))}}cast(t,e,n,i,r,o,a=120){let c=this.hit;c.distance=a,c.box=null,c.nx=c.ny=c.nz=0;let l=this.grid,h=++l.stamp,d=Bi(t*Fn),u=Bi(n*Fn),f=i<0?-1:1,p=o<0?-1:1,x=i===0?1/0:1/(tn(i)*Fn),g=o===0?1/0:1/(tn(o)*Fn),m=i===0?1/0:((d+(i>0?1:0))/Fn-t)/i,v=o===0?1/0:((u+(o>0?1:0))/Fn-n)/o;for(let _=0;_<256;_++){let w=l.buckets.get(Ff(d,u));if(w)for(let A of w)!A.disabled&&A.tag!==h&&(A.tag=h,C1(c,A,t-A.x,e-A.y,n-A.z,i,r,o));if(Sr(m,v)>c.distance)break;m<v?(d+=f,m+=x):(u+=p,v+=g)}for(let _ of this.props){if(tn(t-_.x)>_.hx+tn(i)*c.distance||tn(n-_.z)>_.hz+tn(o)*c.distance)continue;let w=(_.x-t)*i+(_.z-n)*o+(_.y-e)*r;if((t-_.x)**2+(e-_.y)**2+(n-_.z)**2-w*w>_.body.boundingRadius**2+1e-4)continue;let A=_.body.quaternion;E1(Do.set(t-_.x,e-_.y,n-_.z),A,Do),E1(No.set(i,r,o),A,No);let y=_.obb??(_.obb={hx:_.base.hx,hy:_.base.hy,hz:_.base.hz,dynamic:!0,body:_.body});C1(c,y,Do.x,Do.y,Do.z,No.x,No.y,No.z),c.box===y&&(c.box=_)}return c}impact(t,e,n,i,r,o,a,c){if(t.breakable){t.disabled=!0,t.mesh&&(t.mesh.visible=!1);for(let{body:l}of this.props)l.sleepState===ee.SLEEPING&&D3(l.position.x-e,l.position.z-i)<2&&l.wakeUp()}else if(t.dynamic){let l=Sr(c,t.mass*6.2);t.body.applyImpulse(No.set(r*l,(o+.19)*l,a*l),Do.set(e-t.x,n-t.y,i-t.z))}}run(t,e){this.time+=t;let n=1/[40,60,60,120][e];if(this.next+=t,!(this.next<n-1e-6)&&(this.next-=n,!!this.props.some(i=>i.body.sleepState!==ee.SLEEPING))){for(let i of this.props){let r=i.body,o=r.velocity,a=r.angularVelocity;o.lengthSquared()>100&&o.scale(10/o.length(),o),a.lengthSquared()>100&&a.scale(10/a.length(),a)}this.world.solver.iterations=[6,9,12,16][e],this.world.step(n);for(let i of this.props){let r=i.body;(r.position.y<-5||!Number.isFinite(r.position.x+r.position.y+r.position.z))&&(r.position.set(i.base.x,i.base.y,i.base.z),r.quaternion.set(0,0,0,1),r.velocity.setZero(),r.angularVelocity.setZero(),r.wakeUp(),r.aabbNeedsUpdate=!0),R1(i)}}}dispose(){for(let t of this.static)t.breakable&&t.mesh&&(t.mesh.visible=!0);for(let t of this.props)t.mesh&&(t.mesh.position.set(t.base.x,t.base.y,t.base.z),t.mesh.quaternion.identity());this.world.bodies.length=0}};var{abs:Bo,sin:B3,cos:U3,hypot:eu,max:zf,min:zo}=Math,O3=new P,k3=new P,V3=.219;function H3(s,t,e){let n=s.x-Ee(s.x,t.x-t.hx,t.x+t.hx),i=s.z-Ee(s.z,t.z-t.hz,t.z+t.hz),r=n*n+i*i;if(r>=xi*xi)return!1;let o=Math.sqrt(r);if(o<1e-7){let c=t.hx-Bo(s.x-t.x),l=t.hz-Bo(s.z-t.z);c<l?(n=s.x<t.x?-1:1,i=0,o=-c):(i=s.z<t.z?-1:1,n=0,o=-l)}else n/=o,i/=o;s.x+=n*(xi-o),s.z+=i*(xi-o);let a=s.vx*n+s.vz*i;if(t.dynamic&&e>0){let c=t.body,l=c.velocity.x*n+c.velocity.z*i-a;if(l>.06){let h=zo(490*e,l*zo(5,t.mass)*.83);c.applyImpulse(O3.set(-n*h,0,-i*h),k3.set(n*t.hx,.32*t.hy,i*t.hz))}}return a<0&&(s.vx-=n*a,s.vz-=i*a),!0}function G3(s,t){let e=1e3;for(let n of t)n.y-n.hy>s.y+.6&&yi(n,s.x,s.z,xi)&&(e=zo(e,n.y-n.hy));return e}function Bf(s,t,e){let n=s.x,i=s.z,r=t.grid.at(s.x,s.z,.69,.69,t.nearby);for(let m of t.props)Bo(m.x-s.x)<m.hx+.69&&Bo(m.z-s.z)<m.hz+.69&&r.push(m);let o=G3(s,r);s.stance=Ee(zf(s.stance,(1.78+s.y-o)/.57)),s.height=1.78-s.stance*.57,e&&(s.x+=s.vx*e,s.z+=s.vz*e);let a=s.grounded?V3:0,c=zf(a,.065),l=s.y-.002,h=s.y+s.height-.002;for(let m=0;m<4;m++){let v=!1;for(let _ of r)_.y-_.hy>=h||_.hy+_.y<=l||!yi(_,s.x,s.z,xi)||Ui(_,s.x,s.z)<=s.y+(_.slope?c:a)+.002||H3(s,_,m?0:e)&&(v=!0);if(!v)break;if(m===3&&e){for(let _ of r)if(!(_.dynamic||_.y-_.hy>=h||!yi(_,s.x,s.z,xi-1e-4))&&!(Ui(_,s.x,s.z)<=s.y+(_.slope?c:a)+.002)){s.x=n,s.z=i;break}}}if(!e)return;let d=s.vy-=e*17.8,u=-1e3,f=1e3,p="concrete";for(let m of r){if(!yi(m,s.x,s.z,xi-1e-5))continue;let v=Ui(m,s.x,s.z);if(v>s.y+(m.slope?c:a)+.003){m.y-m.hy>s.y+1&&(f=zo(f,m.y-m.hy));continue}v>u&&(u=v,p=m.mat)}let x=s.y,g=s.grounded;s.y+=d*e,s.y+s.height>f&&f>x+1&&(s.y=f-s.height,s.vy=zo(0,s.vy)),s.grounded=d<=0&&u>=s.y-(g?.255:0)-.001||u>s.y+.001,s.grounded&&(s.y=u,s.vy=0,s.surface=p,!g&&d<-2.4&&(s.land=Ee((-d-1.75)*.15),t.emit({type:"land",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:p,speed:-d})),g&&(s.stepOffset=Ee(s.stepOffset+x-s.y,-.19,.23))),s.stepOffset=as(s.stepOffset,0,19,e),s.eye=Ee(1.6-.54*s.stance+s.stepOffset,.97,zo(s.height-.03,f-s.y-.06))}function I1(s,t,e,n){let i=Ee(t.pitch||0,-1.49,1.49);s.pitch=i,s.yaw=Number.isFinite(t.yaw)?t.yaw:0;let r=Ee(t.forward||0,-1,1),o=Ee(t.right||0,-1,1),a=t.sprint&&r>.2&&!t.crouch&&!t.aim&&!t.shoot&&!s.reload&&!s.inspect;s.sprint=as(s.sprint,a?1:0,8,n),s.stance=as(s.stance,t.crouch?1:0,13,n),s.aim=as(s.aim,t.aim&&!s.swap&&!s.inspect&&!s.reload?1:0,16,n);let l=(3.57+2.19*s.sprint)*(1-.48*s.stance)*(1-.36*s.aim)*(s.speedScale||1)/zf(1,eu(r,o)),h=B3(s.yaw),d=U3(s.yaw),u=s.x,f=s.z,p=s.grounded?r||o?12.6:16.8:1.9;s.vx=as(s.vx,(o*d-r*h)*l,p,n),s.vz=as(s.vz,(-o*h-r*d)*l,p,n),t.jump&&!s.jumpWas&&s.grounded&&s.stance<.6&&(s.vy=5.25,s.grounded=!1,e.emit({type:"jump",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:s.surface})),s.jumpWas=!!t.jump,Bf(s,e,n),s.grounded&&(s.travel+=eu(s.x-u,s.z-f),s.travel>.98+s.sprint*.58-s.stance*.22&&(s.travel=0,e.emit({type:"step",actor:s,x:s.x,y:s.y+.06,z:s.z,mat:s.surface,speed:eu(s.vx,s.vz)})))}function P1(s,t){for(let e=0;e<s.length;e++){let n=s[e];if(!n.dead)for(let i=e+1;i<s.length;i++){let r=s[i];if(r.dead||Bo(n.x-r.x)>.65||Bo(n.z-r.z)>.65||n.y+n.height<=r.y||r.y+r.height<=n.y)continue;let o=n.x-r.x,a=n.z-r.z,c=eu(o,a);if(c>=2*xi)continue;let l=.5*(2*xi-c),h=c>0?o*l/c:l,d=c>0?a*l/c:0;n.x+=h,n.z+=d,r.x-=h,r.z-=d,Bf(n,t,0),Bf(r,t,0)}}}var{abs:Tr,max:yc,min:nu,hypot:_C,round:L1,ceil:F1,floor:D1}=Math,Oi=.405,Uf=(s,t)=>s*4096+t,W3=.392,N1=(s,t)=>Math.sqrt((s.x-t.x)**2+(s.z-t.z)**2+(s.y-t.y)**2*1.8),iu=class{constructor(t){let e=t.static,n=t.grid,i=[],r=[];this.columns=new Map,this.nodes=[],this.zones=[],this.serial=0;let o=1e5,a=-1e5,c=1e5,l=-1e5;for(let d of e)o=nu(o,d.x-d.hx),a=yc(a,d.x+d.hx),c=nu(c,d.z-d.hz),l=yc(l,d.z+d.hz);for(let d=F1(yc(-56,o)/Oi);d<=D1(nu(56,a)/Oi);d++)for(let u=F1(yc(-56,c)/Oi);u<=D1(nu(56,l)/Oi);u++){let f=d*Oi,p=u*Oi;r.length=0,n.at(f,p,.35,.35,i);for(let x of i)if(Tr(x.x-f)<x.hx+.001&&Tr(x.z-p)<x.hz+.001){let g=Ui(x,f,p);g>=-.1&&g<5&&!r.some(m=>Tr(m-g)<.025)&&r.push(g)}for(let x of r){if(r.some(_=>_>x&&_<=x+.221))continue;let g=!0;for(let _ of i)if(_.y-_.hy<x+1.78&&Ui(_,f,p)>x+.221&&yi(_,f,p,.349)){if(Ui(_,f,p)<=x+.341&&i.some(w=>w!==_&&Ui(w,f,p)>x+.08&&Ui(w,f,p)<x+.207&&yi(w,f,p,.344)))continue;g=!1;break}if(!g)continue;let m=Uf(d,u);this.columns.has(m)||this.columns.set(m,[]);let v={x:f,z:p,y:x,i:d,j:u,edges:[],zone:-1,g:0,f:0,stamp:0,closed:0,slot:-1};this.nodes.push(v),this.columns.get(m).push(v)}}let h=(d,u,f)=>this.columns.get(Uf(d.i+u,d.j+f))?.find(p=>Tr(d.y-p.y)<=W3);for(let d of this.nodes)for(let[u,f]of[[-1,0],[0,-1],[1,0],[0,1],[1,1],[1,-1],[-1,1],[-1,-1]]){let p=h(d,u,f);p&&(u&&f&&(!h(d,u,0)||!h(d,0,f)||!h(p,-u,0)||!h(p,0,-f))||d.edges.push(p))}this.main=[];for(let d of this.nodes){if(d.zone>=0)continue;let u=this.zones.length,f=[d];this.zones.push(f),d.zone=u;for(let p=0;p<f.length;p++)for(let x of f[p].edges)x.zone<0&&(x.zone=u,f.push(x));f.length>this.main.length&&(this.main=f)}this.zone=this.main[0]?.zone??-1,this.heap=[]}nearest(t,e=9){let n=L1(t.x/Oi),i=L1(t.z/Oi),r,o=1/0;for(let a=0;a<=e;a++){for(let c=-a;c<=a;c++)for(let l=-a;l<=a;l++){if(yc(Tr(c),Tr(l))!==a)continue;let h=this.columns.get(Uf(n+c,i+l));if(h){for(let d of h)if(d.zone===this.zone){let u=N1(d,t);u<o&&(r=d,o=u)}}}if(o<(a+.45)*Oi)return r}return r}up(t){let e=this.heap,n=t.slot;for(n<0&&(n=e.length);n>0;){let i=n-1>>1,r=e[i];if(r.f<=t.f)break;e[n]=r,r.slot=n,n=i}e[n]=t,t.slot=n}pop(){let t=this.heap,e=t[0],n=t.pop();if(t.length){let i=0;for(;;){let r=i*2+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=n.f))break;t[i]=t[r],t[i].slot=i,i=r}t[i]=n,n.slot=i}return e.slot=-1,e}path(t,e,n=null){let i=this.nearest(t),r=e?.edges?e:e&&this.nearest(e);if(!i||!r||i===r)return[];let o=++this.serial;for(this.heap.length=0,i.parent=null,i.stamp=o,i.slot=-1,i.g=0,i.f=0,this.up(i);this.heap.length;){let a=this.pop();if(a===r){let c=[];for(let l=a;l!==i;l=l.parent)c.push(l);return c.reverse()}a.closed=o;for(let c of a.edges){if(c.closed===o||c.zone!==this.zone)continue;let l=n&&(c.x-n.x)**2+(c.z-n.z)**2<.9?1.4:0,h=a.g+(c.x!==a.x&&c.z!==a.z?.573:Oi)+Tr(c.y-a.y)*.2+l;c.stamp===o&&h>=c.g||(c.stamp!==o&&(c.slot=-1),c.stamp=o,c.parent=a,c.g=h,c.f=h+N1(c,r)*1.14,this.up(c))}}return[]}};var{abs:Of,min:kf,max:z1,hypot:Ar,sin:Uo,cos:Oo,atan2:su,PI:MC}=Math,Vf=s=>su(Uo(s),Oo(s)),B1=[{kind:"Runner",speed:1.1,gap:5.5,aggression:.85},{kind:"Warden",speed:.89,gap:11,aggression:.4},{kind:"Rover",speed:1,gap:7.8,aggression:.62},{kind:"Relay",speed:1.04,gap:7.2,aggression:.5}];function U1(s,t){let e=t.random,n=B1[(s.id-1)%B1.length];s.personality=n.kind,s.speedScale=n.speed*(.93+.13*e()),s.ai={p:n,nextScan:t.time+.1+e()*.33,path:[],way:0,focus:null,memory:null,noise:null,noiseAt:-2,footAt:t.time+.9,anchor:{x:s.x,z:s.z},patience:t.time,evade:0,stuck:0,lane:e()>.5?-1:1,laneTime:0,jumpTime:0,nextError:0,errX:0,errY:0,respond:0,breakUntil:0,burst:0,stance:0,input:{slot:s.weapon,yaw:s.yaw,pitch:s.pitch}}}function O1(s,t){for(let e=1;e<s.actors.length;e++){let n=s.actors[e],i=n.ai;if(!i||n.dead||i.focus!==null||!s.hostile(n,t)||s.time-i.noiseAt<1.8)continue;let r=t.x-n.x,o=t.z-n.z,a=t.y-n.y,c=Ar(r,o,a);if(c>17||c<.2)continue;let l=s.ray(n.x,n.y+1.31,n.z,r/c,a/c,o/c,c)>.95*c;if(!l&&c>7)continue;let h=l?1.8:4;i.noise={x:t.x+(s.random()-.5)*h,y:t.y,z:t.z+(s.random()-.5)*h},i.noiseAt=s.time,i.reactToNoise=s.time+.23+s.random()*.37}}function q3(s,t,e){let n=s.options,i=n.difficulty-1,r=s.random,o=s.time,a=s.player,c=(t.x-a.x)**2+(t.z-a.z)**2>24**2;e.nextScan=o+(.169-.015*i+r()*.052)*(c?1.35:1);let l=1/0,h=null,d=Uo(t.yaw),u=Oo(t.yaw),f=t.y+t.eye;for(let p of s.actors){if(p.dead||p.protection>.16||!s.hostile(t,p))continue;let x=p.x-t.x,g=p.z-t.z,m=Ar(x,g);if(m>32||m<.05)continue;let v=(-d*x-u*g)/m,_=m<1.3?-.5:.51-i*.057;if(v<_)continue;let w=m*(p.id===e.focus?.57:1)+(1-v)*2;if(w>=l)continue;let A=p.y+p.height*.665;for(let y=0;y<2;y++){y&&(A=p.y+p.height*.91);let b=A-f,M=Ar(m,b);if(s.ray(t.x,f,t.z,x/M,b/M,g/M,M)>=M-.055){h={x:p.x,y:p.y,z:p.z,at:A,vx:p.vx,vz:p.vz,id:p.id,seen:o},l=w;break}}}h?(e.focus!==h.id&&(e.respond=o+[.88,.62,.395,.265,.164][i]*(.86+.42*r())*n.reaction,e.nextError=0,e.breakUntil=0,e.burst=0),e.memory=h,e.focus=h.id,e.noise=null):e.focus!==null&&(e.focus=null,e.patience=o,e.path.length=0,e.way=0)}function X3(s,t,e){let n=s.time,i=s.random,r=s.nav,o=e.memory&&n-e.memory.seen<3.1,a=e.noise&&n-e.noiseAt<3.3&&n>e.reactToNoise;if(a&&!o&&!e.pursuing&&(e.patience=n,e.path.length=0),e.way>=e.path.length||n>e.patience){let c;if(e.pursuing=!1,o||a)c=o?e.memory:e.noise,e.memory=null,e.noise=null,e.pursuing=!0;else{for(let l=0;l<14;l++){let h=s.map.targets?.length&&i()<.36?s.map.targets:r.main,d=h[Math.floor(i()*h.length)];if(!d)break;let u=Ar(d.x-t.x,d.z-t.z);if(u>4&&u<15+e.p.aggression*17){c=d;break}}c?.radius&&(c={x:c.x,y:c.y-1.2,z:c.z}),c||(c=r.main[Math.floor(i()*r.main.length)])}e.path=r.path(t,c,e.avoid),e.way=0,e.avoid=null,e.patience=n+(e.pursuing?4.4:6+i()*4)}for(;e.way<e.path.length;e.way++){let c=e.path[e.way];if((t.x-c.x)**2+(t.z-c.z)**2>.095)break}return e.path[e.way]}function k1(s,t,e){let n=t.ai,i=s.time,r=n.input,o=s.random,a=s.options,c=a.difficulty-1;i>=n.nextScan&&q3(s,t,n),r.jump=!1,r.shoot=!1,r.aim=!1,r.crouch=!1,r.sprint=!1,r.reload=!1;let l=0,h=0,d=0,u=t.yaw,f=0;if(i>n.laneTime&&(n.laneTime=i+.82+1.12*o(),n.lane*=-1,n.stance=o()>.87?1:0),n.focus!==null){let m=n.memory,v=kf(i-m.seen,.18),_=m.x-t.x+v*m.vx*.71,w=m.z-t.z+v*m.vz*.71,A=z1(.1,Ar(_,w));if(u=su(-_,-w),f=su(m.at-t.y-t.eye,A),i>n.nextError){let y=[.177,.123,.075,.05,.028][c]/a.accuracy*(1+kf(A/24,1)*.11);n.errX=(o()-.5)*2*y,n.errY=(o()-.5)*1.66*y,n.nextError=i+.091+o()*.17}if(u+=n.errX,f+=n.errY,i>=n.respond){i>n.breakUntil&&i>n.burst&&(n.burst=i+.36+o()*.45+.045*c,n.breakUntil=n.burst+.18+(.54-.094*c)*o());let y=Vf(u-t.yaw);r.shoot=i<n.burst&&Of(y)<.17&&Of(t.pitch-f)<.18,r.aim=A>7,r.crouch=!!n.stance&&A>7;let b=n.lane*(.46+.04*c),M=Ee((A-n.p.gap)*.18,-.62,1);l=(_*M-w*b)/A,h=(w*M+_*b)/A,d=kf(1,Ar(l,h))}}else{let m=X3(s,t,n);if(m){let v=n.path[Math.min(n.way+1,n.path.length-1)];l=m.x-t.x,h=m.z-t.z,u=su(t.x-v.x,t.z-v.z),f=Ee((v.y-t.y)*.28,-.22,.22),d=.91,r.sprint=n.p.aggression>.58&&Of(Vf(u-t.yaw))<.38&&n.path.length-n.way>5}t.ammo<s.weapons[t.weapon].capacity*.47&&!t.reload&&(r.reload=!0)}if(i>=n.footAt){let m=(t.x-n.anchor.x)**2+(t.z-n.anchor.z)**2<.102&&d>.25;if(n.footAt=i+.87,n.anchor.x=t.x,n.anchor.z=t.z,m){n.stuck++,n.lane*=-1;let v=n.path[n.way];v&&(n.avoid={x:v.x,z:v.z}),n.evade=i+.42,n.path.length=0,n.patience=i,n.stuck>=2&&t.grounded&&(n.jumpTime=i+.03)}else n.stuck=0}i<n.evade&&(l=Oo(t.yaw)*n.lane+Uo(t.yaw)*.64,h=-Uo(t.yaw)*n.lane+Oo(t.yaw)*.64,d=.93),r.jump=n.jumpTime>i;let p=Vf(u-t.yaw),x=(4.2+.57*c)*e;r.yaw=t.yaw+Ee(p*(1-Math.exp(-(n.focus!==null?12+2.2*c:9)*e)),-x,x),r.pitch=as(t.pitch,f,12,e);let g=d/z1(.05,Ar(l,h));return r.forward=-(Uo(r.yaw)*l+Oo(r.yaw)*h)*g,r.right=(Oo(r.yaw)*l-Uo(r.yaw)*h)*g,r}var{abs:IC,min:ko,max:sn,sin:ru,cos:Hf,hypot:Gf,sqrt:W1,floor:V1}=Math,Y3=["Kite","Pacer","Silt","Forge","Proxy","Talon","Echo","Soma","Vale","Rivet","Arrow","Circuit"],Vo=[{name:"Vela 9",capacity:12,damage:34,period:.235,charge:1.36,spread:.006,impulse:11},{name:"Kestrel",capacity:32,damage:15,period:.078,charge:1.67,spread:.016,impulse:7},{name:"Axis C",capacity:24,damage:22,period:.128,charge:1.84,spread:.008,impulse:10},{name:"Meridian",capacity:15,damage:39,period:.249,charge:2.13,spread:.003,impulse:16}],H1=s=>Ee((s>4?s/100:s)||1,.5,1.5);function j3(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Z3(s){return{mode:["ffa","team","target"].includes(s.mode)?s.mode:"ffa",bots:[2,4,6,8,12].includes(+s.bots)?+s.bots:6,difficulty:Ee(Math.round(s.difficulty||3),1,5),duration:Ee(+s.duration||180,1,3600),limit:Ee(Math.floor(+s.limit||20),1,5e3),respawn:Ee(+s.respawn||3,.3,30),physics:Ee(Math.floor(s.physics??2),0,3),accuracy:H1(s.accuracy),reaction:H1(s.reaction)}}function G1(s,t){return{id:s,team:t,name:s===0?"You":Y3[s-1],score:0,kills:0,deaths:0,shots:0,hits:0,dead:!0,respawn:0,weapon:s===0?2:[1,2,0,3,2][(s-1)%5],streak:0,maxStreak:0,chargeCount:0,speedScale:1}}function $3(s,t){s.kick=sn(0,s.kick-t/.14),s.land=sn(0,s.land-t/.24),s.hurt=sn(0,s.hurt-t/.34),s.shieldHit=sn(0,s.shieldHit-t/.42),s.protection=sn(0,s.protection-t),s.cooldown-=t,s.age+=t,s.since+=t,s.since>4.2&&(s.shield=ko(50,s.shield+t*17))}function qf(s,t,e,n,i,r,o){let a=-(s*n+t*i+e*r),c=o*o-s*s-t*t-e*e+a*a;return c<0||a<0?1/0:sn(.01,a-W1(c))}function K3(s,t,e,n,i,r,o){let c=s-o.x,l=e-o.z,h=t-o.y,d=n*n+r*r,u=c*n+l*r,f=c*c+l*l-.326*.326;if(d>1e-4&&u*u-d*f>=0){let p=(-u-W1(u*u-d*f))/d;if(p>0&&h+p*i>=.326&&h+p*i<=o.height-.326)return p}return ko(qf(c,h-.326,l,n,i,r,.326),qf(c,h-o.height+.326,l,n,i,r,.326))}var Wf=new WeakMap,vc=class{constructor(t,e={},n=()=>{}){if(this.map=t,this.options=Z3(e),this.weapons=Vo,this.emit=n,this.random=j3(e.seed??V1(Math.random()*4294967295)),this.time=0,this.ended=!1,this.result=null,this.scores=[0,0],this.combo=1,this.comboUntil=0,this.space=new tu(t,this.options.physics,n),this.props=this.space.props,Wf.has(t)||Wf.set(t,new iu(this.space)),this.nav=Wf.get(t),this.actors=[],this.player=G1(0,0),this.leader=this.player,this.actors.push(this.player),this.targets=[],this.team=this.options.mode==="team",this.challenge=this.options.mode==="target",this.spawn(this.player,!0),this.challenge)this.setupTargets();else for(let i=1;i<=this.options.bots;i++){let r=G1(i,this.team&&i%2===0?0:1);this.actors.push(r),this.spawn(r,!0)}}ray(t,e,n,i,r,o,a=120){return this.space.cast(t,e,n,i,r,o,a).distance}hostile(t,e){return t!==e&&(!this.team||t.team!==e.team)}spawn(t,e=!1){let n=this.map.spawns[0];if(t.id||!e){let c=-1/0;for(let l of this.map.spawns){let h=26,d=0;for(let f of this.actors){if(t===f||f.dead)continue;let p=f.x-l.x,x=f.z-l.z,g=f.y-l.y,m=Gf(p,g,x);if(m<1.55&&(d+=1e3),!this.hostile(t,f)){m<4&&(d+=4);continue}h=ko(h,m),!e&&m>.1&&m<20&&this.ray(l.x,l.y+1.41,l.z,p/m,g/m,x/m,m)>=m-.1&&(d+=3)}for(let f of this.props)f.y-f.hy<l.y+1.78&&f.y+f.hy>l.y+.01&&yi(f,l.x,l.z,.36)&&(d+=50);let u=h-d+this.random()*2;u>c&&(n=l,c=u)}if(!n||c<-38)for(let l=0;l<160;l++){let h=this.nav.main[V1(this.random()*this.nav.main.length)];if(!h)break;if(!this.actors.some(d=>t!==d&&!d.dead&&Gf(h.x-d.x,h.z-d.z)<3)&&!this.props.some(d=>yi(d,h.x,h.z,.4))){n=h;break}}}let{x:i,y:r,z:o}=n,a=Vo.map(c=>c.capacity);Object.assign(t,{x:i,y:r,z:o,yaw:n.yaw??Math.atan2(i,o),pitch:0,vx:0,vy:0,vz:0,grounded:!0,jumpWas:!1,stance:0,aim:0,sprint:0,eye:1.6,height:1.78,hp:100,shield:50,shieldHit:0,protection:e?1.15:1.8,hurt:0,dead:!1,deathAge:0,respawn:0,reload:0,inspect:0,swap:0,kick:0,land:0,travel:0,surface:"concrete",stepOffset:0,since:0,age:0,charges:a,ammo:a[t.weapon],cooldown:0,reloadAlt:!1,heldReload:!1,heldInspect:!1}),t.id&&U1(t,this),e||this.event(t,"spawn")}setupTargets(){let t=this.map.targets?.length?this.map.targets:this.map.spawns;for(let e=0;e<t.length;e++){let n=t[e],i=n.x,r=n.y+(this.map.targets?.length?0:1.6),o=n.z,a=n.radius||.35,c=e%2,l=1-c,h=sn(0,ko(1.4,this.ray(i,r,o,c,0,l,2)-a-.12,this.ray(i,r,o,-c,0,-l,2)-a-.12));this.targets.push({id:e,x:i,y:r,z:o,bx:i,by:r,bz:o,phase:this.random()*6.28,period:1.25+this.random()*.9,amp:e%4===0?0:h,dx:c,dz:l,radius:a,bonus:e%5===2,active:!0,delay:0})}}targetsStep(t){let e=.56+this.options.difficulty*.147;for(let n of this.targets){n.active||(n.delay=sn(0,n.delay-t),n.delay||(n.active=!0));let i=n.amp*ru(this.time*n.period*e+n.phase);n.x=n.bx+n.dx*i,n.z=n.bz+n.dz*i,n.y=n.by+.105*ru(this.time*2.7+n.phase)}this.time>this.comboUntil&&(this.combo=1)}event(t,e,n={}){this.emit({type:e,actor:t,x:t.x,y:t.y+t.eye-.14,z:t.z,weapon:t.weapon,...n})}equipment(t,e,n){let i=Vo[t.weapon],r=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<4?e.slot:t.weapon;if(r!==t.weapon&&!t.swap&&(t.swap=.001,t.requested=r,t.inspect=t.reload=0,this.event(t,"swap",{to:r})),t.swap){let o=t.swap;t.swap+=n/.56,o<.5&&t.swap>=.5&&(t.weapon=t.requested,t.ammo=t.charges[t.weapon]),t.swap>=1&&(t.swap=0);return}if(t.reload){t.reload+=n/(i.charge*(t.reloadAlt?1.04:1)),t.reload>=1&&(t.reload=0,t.ammo=t.charges[t.weapon]=i.capacity);return}if(e.reload&&!t.heldReload&&t.ammo<i.capacity||!t.ammo&&t.cooldown<=0){t.reload=.001,t.inspect=0,t.reloadAlt=!!(t.chargeCount++%2),this.event(t,"reload",{alt:t.reloadAlt});return}e.inspect&&!t.heldInspect&&!e.shoot&&!t.inspect&&(t.inspect=.001,this.event(t,"inspect")),t.inspect&&(t.inspect+=n/1.9,(e.shoot||e.sprint||e.aim||t.inspect>=1)&&(t.inspect=0)),e.shoot&&t.cooldown<=0&&t.ammo>0&&!t.inspect&&t.sprint<.62&&(t.protection=0,t.cooldown=sn(0,t.cooldown+n)+i.period-n,t.kick=1,t.shots++,t.charges[t.weapon]=--t.ammo,this.fire(t,i))}fire(t,e){let{x:n,z:i}=t,r=t.y+t.eye,o=e.spread*(t.grounded?1:2.45)*(1-.86*t.aim)*(1-.34*t.stance)*(.33+.15*Gf(t.vx,t.vz)),a=t.yaw+(this.random()-.5)*2*o,c=t.pitch+(this.random()-.5)*2*o,l=-ru(a)*Hf(c),h=ru(c),d=-Hf(a)*Hf(c),{distance:u,box:f,nx:p,ny:x,nz:g}=this.space.cast(n,r,i,l,h,d),m=u,v=null;if(this.challenge)for(let y of this.targets){if(!y.active)continue;let b=qf(n-y.x,r-y.y,i-y.z,l,h,d,y.radius);b<m&&(m=b,v=y)}else for(let y of this.actors){if(y===t||y.dead)continue;let b=K3(n,r,i,l,h,d,y);b<m&&(m=b,v=y)}let _={x:n+l*m,y:r+h*m,z:i+d*m};if(this.event(t,"shot",{x:n,y:r,z:i,dx:l,dy:h,dz:d,distance:m}),this.challenge||O1(this,t),!v){f&&(this.space.impact(f,_.x,_.y,_.z,l,h,d,e.impulse),this.event(t,"impact",{..._,nx:p,ny:x,nz:g,mat:f.mat,prop:!!f.dynamic,glass:!!f.breakable,surface:f}));return}if(this.challenge){t.hits++,v.active=!1,v.delay=2.2+this.random()*1.6;let y=this.combo,b=y*(v.bonus?2:1);this.combo=ko(5,this.combo+1),this.comboUntil=this.time+2.7,t.score+=b,this.event(t,"target",{..._,points:b,combo:y,bonus:v.bonus,target:v});return}if(!this.hostile(t,v)||v.protection>0)return;t.hits++;let w=v.shield,A=ko(e.damage,w+v.hp);v.shield=sn(0,w-A),v.hp=sn(0,v.hp-sn(0,A-w)),v.since=0,v.hurt=1,w&&(v.shieldHit=1),this.event(t,"hit",{..._,victim:v,damage:A,shield:w>0,broke:w>0&&!v.shield}),v.hp||(v.dead=!0,v.deaths++,v.streak=0,v.deathAge=0,v.respawn=this.options.respawn,v.reload=v.inspect=v.swap=0,v.vx=v.vz=0,t.kills++,t.score++,t.streak++,t.maxStreak=sn(t.streak,t.maxStreak),this.scores[t.team]++,t.score>this.leader.score&&(this.leader=t),this.event(t,"kill",{..._,victim:v}))}finish(){let t=!1,e,n,i=this.player;if(this.challenge)t=i.score>=this.options.limit,e=t?"Challenge complete":"Time expired",n=i.score+" / "+this.options.limit+" points";else if(this.team){let[r,o]=this.scores;t=r>o,e=r===o?"Draw":t?"Team victory":"Team defeat",n=r+" \u2013 "+o}else{let r=this.actors.filter(o=>o.score===this.leader.score).length>1;t=!r&&this.leader===i,e=r?"Draw":t?"Victory":"Defeat",n=r?"Tied on "+this.leader.score:this.leader.name+" \xB7 "+this.leader.score+" points"}this.result={won:t,title:e,reason:n},this.ended=!0,this.emit({type:"end",result:this.result,x:i.x,y:i.y,z:i.z})}step(t,e={}){if(this.ended||t<=0)return;this.time+=t;let n=this.options.limit;this.challenge&&this.targetsStep(t),this.space.run(t,this.options.physics);for(let r of this.actors){if(r.dead){r.hurt=sn(0,r.hurt-t/.34),r.shieldHit=sn(0,r.shieldHit-t/.42),r.deathAge+=t,r.respawn=sn(0,r.respawn-t),r.respawn||this.spawn(r);continue}$3(r,t);let o=r.id?k1(this,r,t):e;I1(r,o,this.space,t),this.equipment(r,o,t),r.heldReload=!!o.reload,r.heldInspect=!!o.inspect,(!Number.isFinite(r.x+r.y+r.z)||r.y<-8)&&this.spawn(r)}P1(this.actors,this.space),((this.team?sn(...this.scores):this.leader.score)>=n||this.time>=this.options.duration-1e-7)&&this.finish()}dispose(){this.space.dispose()}};function q1(s){let t=[],e=0,n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let[h,d]of Object.entries(s))if(["metal","wood","poly","cloth","leather"].includes(h)){t.push([d,e]),e+=d.p.length/3;for(let u=0;u<d.p.length;u+=3)for(let f=0;f<3;f++)n[f]=Math.min(n[f],d.p[u+f]),i[f]=Math.max(i[f],d.p[u+f])}if(e<50)return;let r=Math.min(940,640/Math.max(i[0]-n[0],i[1]-n[1],i[2]-n[2])),o=n.map((h,d)=>Math.ceil((i[d]-h)*r)+4),a=new Float32Array(e),c=new Float32Array(Math.max(o[0]*o[1],o[2]*o[1],o[2]*o[0])),l=new Float32Array(c.length);for(let h=0;h<3;h++){let d=(h+1)%3,u=(h+2)%3,f=o[d];c.fill(-1/0),l.fill(1/0);for(let[{p,i:x}]of t)for(let g=0;g<x.length;g+=3){let m=x[g]*3,v=x[g+1]*3,_=x[g+2]*3,w=(p[m+d]-n[d])*r+2,A=(p[m+u]-n[u])*r+2,y=p[m+h],b=(p[v+d]-p[m+d])*r,M=(p[v+u]-p[m+u])*r,T=p[v+h]-y,S=(p[_+d]-p[m+d])*r,E=(p[_+u]-p[m+u])*r,I=p[_+h]-y,C=b*E-M*S;if(Math.abs(C)<.2)continue;let z=Math.ceil(w+Math.min(0,b,S)),N=Math.floor(w+Math.max(0,b,S)),L=Math.ceil(A+Math.min(0,M,E)),G=Math.floor(A+Math.max(0,M,E));for(let F=L;F<=G;F++)for(let k=z;k<=N;k++){let X=((k-w)*E-(F-A)*S)/C,j=((F-A)*b-(k-w)*M)/C;if(X<0||j<0||X+j>1)continue;let Z=y+X*T+j*I,Q=k+F*f;Z>c[Q]&&(c[Q]=Z),Z<l[Q]&&(l[Q]=Z)}}for(let[{p,n:x},g]of t)for(let m=0;m<p.length;m+=3){let v=Math.round((p[m+d]-n[d])*r+2)+f*Math.round((p[m+u]-n[u])*r+2),_=x[m+h],w=p[m+h],A=c[v]-w,y=w-l[v],b=_*_,M=A>.0014?Math.min(1,A*265):0,T=y>.0014?Math.min(1,y*265):0;a[g+m/3]+=b*(_>0?M:T)*.28+(1-b)*(M+T)*.066}}for(let[{c:h},d]of t)for(let u=0;u<h.length;u+=3){let f=1-a[d+u/3];h[u]*=f,h[u+1]*=f,h[u+2]*=f}}function ou(s){return s.customProgramCacheKey=()=>"RF-finish-v1",s.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 rfLocal,rfHalf; varying vec3 vLocalPart,vHalfPart;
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
  `)},s}var _c=new V;function ni(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;_c.copy(t),_c[n]=0,_c.normalize();let l=.5*o/(o+a),h=1-_c.angleTo(s)/c;return Math.sign(_c[e])===1?h*l:a/(o+a)+l+l*(1-h)}var au=class s extends Ii{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new V,g=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[v+0]=ni(x,l,"z","y",r,n),f[v+1]=1-ni(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-ni(x,l,"z","y",r,n),f[v+1]=1-ni(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-ni(x,l,"x","z",r,t),f[v+1]=ni(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-ni(x,l,"x","z",r,t),f[v+1]=1-ni(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-ni(x,l,"x","y",r,t),f[v+1]=1-ni(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=ni(x,l,"x","y",r,t),f[v+1]=1-ni(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var he=(s=0,t=0,e=0)=>new V(s,t,e),jf=he(0,1,0),{abs:Er,min:Cr,max:vi,sin:jt,cos:fe,sqrt:hu,PI:qn}=Math,ii=qn*2,$t=qn/2,Rr=s=>vi(0,Cr(1,s)),Tn=(s,t,e)=>s+(t-s)*e,Ho=s=>Rr(s)**2*(3-2*Rr(s)),si=(s,t,e,n)=>Tn(s,t,1-Math.exp(-e*n)),cs=(s,t,e,n,i)=>Ho((s-t)/(e-t))*(1-Ho((s-n)/(i-n))),cu=new Xt;function J3(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}var Ve=512;function Xf(s,t=!1){let e=new di(s,Ve,Ve,qe);return e.wrapS=e.wrapT=Ci,e.anisotropy=4,e.generateMipmaps=!0,e.magFilter=xn,e.minFilter=ti,t&&(e.colorSpace=xe),e.needsUpdate=!0,e}function lu(s){let t=s==="alloy",e=s==="wood",n=s==="hide",i=(u,f)=>(u&511)+((f&511)<<9),r=new Uint8ClampedArray(Ve*Ve*4),o=new Float32Array(Ve*Ve),a=new Uint8ClampedArray(Ve*Ve*4),c=new Uint8ClampedArray(Ve*Ve*4),l=J3(t?8246:e?7417:n?598:2246),h=new Float32Array(Ve*Ve);for(let u=0;u<h.length;u++)h[u]=l()-.5;let d=(u,f,p)=>{let x=Math.floor(u/p)*p,g=Math.floor(f/p)*p,m=(u-x)/p,v=(f-g)/p;return Tn(Tn(h[i(x,g)],h[i(x+p,g)],m),Tn(h[i(x,g+p)],h[i(x+p,g+p)],m),v)};for(let u=0;u<Ve;u++)for(let f=0;f<Ve;f++){let p=i(f,u),x=h[p],g=d(f,u,32)*.67+d(f,u,8)*.33,m,v,_;if(t){let w=d(9*f,u,16),A=d(3*f,u,4),y=d(f,u,64)*.55+d(f,u,16)*.45;m=.055*x+.025*w+.015*A,v=224+x*17+g*22+w*9+A*11+y*29,_=135+82*y+44*g+36*x+28*w,c[4*p]=120+88*g+158*y+110*x+55*A}else if(e){let w=ii*u/Ve,A=jt(w)+.67*jt(2*w+2.18*d(f,u,128)),y=f+A*5.4+d(f,u,128)*32+d(f,u,32)*3.4,b=ii*18*y/Ve,M=jt(b)-.48*fe(b*2)+.24*jt(b*3),T=d(y*7,u,8),S=d(y*3,u,4),E=M*.49+T+S*.57;m=.049*E+x*.091,v=215+E*29+x*21+g*27+d(f,u,128)*33,_=143-E*21+x*28+g*35}else if(n){let w=d(f,u,2),A=d(2*f+u,u,16),y=Math.max(0,.22-Math.abs(.6*(w+.5*x)+g));m=.22*w+.098*x-.34*y+.17*A,v=211+31*g+32*x+19*A-80*y+18*w,_=174+45*g+31*x+44*y+37*A}else{let w=jt($t*f+.6*x),A=fe($t*u-.5*x),y=fe((f-u)*qn/4)>0?w:A;m=.45*y+.29*x+.11*g,v=212+25*y+x*54+g*46,_=220+30*y+x*15}o[p]=m,r[4*p]=v,r[4*p+1]=v,r[4*p+2]=v,r[4*p+3]=255,a[4*p+3]=_}if(t)for(let u=0;u<218;u++){let f=l()*Ve,p=l()*Ve,x=2+l()**3*84,g=l()*ii,m=fe(g),v=jt(g),_=30+225*l()**2;for(let w=0;w<x;w++){let A=i(Math.round(f+m*w),Math.round(p+v*w+.5*jt(w*.3)));if(l()<.11)continue;o[A]-=.14;let y=l()*28;c[4*A+2]=_*(.6+.4*l()),r[4*A]+=y,r[4*A+1]+=y,r[4*A+2]+=y,a[4*A+3]-=24}}for(let u=0;u<Ve;u++)for(let f=0;f<Ve;f++){let p=i(f,u),x=o[i(f-1,u)]-o[i(f+1,u)],g=o[i(f,u-1)]-o[i(f,u+1)],m=127/hu(x*x+g*g+1);c[4*p+3]=255,c[4*p+1]=a[4*p+3],a[4*p]=128+m*x,a[4*p+1]=128+m*g,a[4*p+2]=128+m,a[4*p+3]=255}return{map:Xf(new Uint8Array(r.buffer),!0),roughnessMap:Xf(new Uint8Array(c.buffer)),normalMap:Xf(new Uint8Array(a.buffer))}}function Y1(){let s=lu("fabric"),t=lu("alloy"),e=lu("wood"),n=lu("hide"),i=(o,a,c,l)=>new vn({vertexColors:!0,roughness:a,metalness:c,normalScale:new yt(l,l),...o});return{cloth:i(s,1.01,.008,.6),leather:i(n,.95,.035,.82),metal:ou(i(t,.78,.69,.68)),poly:ou(i(t,1.35,.044,1.21)),glass:new vn({vertexColors:!0,metalness:.47,roughness:.15,envMapIntensity:1.55}),wood:ou(i(e,.92,.031,.47)),lit:new On({vertexColors:!0,toneMapped:!1}),coating:new vn({vertexColors:!0,roughness:.16,metalness:.63,transparent:!0,opacity:.115,depthWrite:!1}),marker:new vn({color:16777215,roughness:.75,metalness:.05}),paint:new vn({vertexColors:!0,roughness:.63,metalness:.25})}}function X1(s,t){return Math.sign(s)*Math.pow(Er(s),t)}var ve=he(),ki=he(),Q3=new Je,Yf=new cn;function tS(){return{p:[],n:[],u:[],c:[],i:[],s:[],local:[],half:[]}}var eS={cloth:.177,leather:.187,poly:.182,wood:.32,metal:.179,glass:.3},_i=class{constructor(t=!1,e=!1){this.pool={},this.simple=t,this.skin=e,this.joint=0}section(t){return this.joint=t,this}push(t,e,n,i,r,o,a=0,c=0,l=0,h=1){var S;let d=this.simple&&e!=="marker"&&e!=="glass"?this.skin?"cloth":"paint":e,u=(S=this.pool)[d]??(S[d]=tS()),f=u.p.length/3,p=1/(eS[e]||.22),{position:x,normal:g}=t.attributes,m=t.index?.array,v=t.attributes.uv,_=t.userData.grey,w=a||c||l;w&&Yf.setFromEuler(Q3.set(a,c,l));let A=d==="metal"||d==="wood"||d==="poly",y,b,M,T;A&&(t.computeBoundingBox(),y=t.boundingBox.getCenter(he()),b=t.boundingBox.getSize(he()).multiplyScalar(.5),t.type==="ExtrudeGeometry"&&(M=he().fromBufferAttribute(g,0)),t.type==="CylinderGeometry"&&(T=t.parameters)),cu.setHex(n);for(let E=0;E<x.count;E++){ve.fromBufferAttribute(x,E),ki.fromBufferAttribute(g,E);let I,C;if(t.userData.scale)I=v.getX(E)*p,C=v.getY(E)*p;else{let N=Er(ki.x),L=Er(ki.y),G=Er(ki.z);N>=vi(L,G)?(I=ve.y*p,C=ve.z*p):L>G?(I=ve.x*p,C=ve.z*p):(I=ve.x*p,C=ve.y*p)}if(A){let N=M?Er(ki.dot(M)):0;if(N>.27&&N<.94)u.local.push(0,0,0),u.half.push(25e-5,25e-5,25e-5);else if(T){let L=ve.y>0?T.radiusTop:T.radiusBottom;u.local.push(hu(ve.x*ve.x+ve.z*ve.z),ve.y,0),u.half.push(L,b.y,1)}else u.local.push(ve.x-y.x,ve.y-y.y,ve.z-y.z),u.half.push(b.x,b.y,b.z)}w&&(ve.applyQuaternion(Yf),ki.applyQuaternion(Yf));let z=h*(_?_[E]:1);u.c.push(cu.r*z,cu.g*z,cu.b*z),u.p.push(ve.x+i,ve.y+r,ve.z+o),u.n.push(ki.x,ki.y,ki.z),u.u.push(I+i*.7,C+o*.5),this.skin&&u.s.push(this.joint,0,0,0)}if(m)for(let E=0;E<m.length;E++)u.i.push(f+m[E]);else for(let E=0;E<x.count;E++)u.i.push(f+E);t.dispose()}box(t,e,n,i,r,o,a,c,l=0,h=0,d=0,u=0){let f=this.fitted&&Cr(o,a,c)>.029?.006:l&&!this.simple?l:0,p=f?new au(o,a,c,1,f):new Ii(o,a,c);this.push(p,t,e,n,i,r,h,d,u)}oval(t,e,n,i,r,o,a,c,l=0,h=0,d=0,u=12){this.simple&&(u=this.fitted?10:8);let f=new nr(1,u,vi(4,u>>1)).scale(o*.5,a*.5,c*.5);this.push(f,t,e,n,i,r,l,h,d)}cyl(t,e,n,i,r,o,a,c=0,l=0,h=0,d=16,u=o){let f=this.simple?Cr(d,8):d,p=new Ta(o,u,a,f);for(let x=0;x<2*f+2;x++){let g=p.attributes.uv;g.setXY(x,g.getX(x)*ii*o,g.getY(x)*a)}for(let x=2*f+2;x<p.attributes.position.count;x++){let g=p.attributes.position;p.attributes.uv.setXY(x,g.getX(x),g.getZ(x))}p.userData.scale=!0,this.push(p,t,e,n,i,r,c,l,h)}loft(t,e,n,i=1,r=16,o=!1,a=0){this.simple&&(r=Cr(r,this.fitted?12:10));let c=this.fitted&&a>0;if(c){let v=[];n.forEach((_,w)=>{if(v.push(_),w===n.length-1)return;let A=n[w+1],y=Math.ceil((A[0]-_[0])/.019);for(let b=1;b<y;b++)v.push([0,1,2,3,4,5].map(M=>Tn(_[M]??+(M===5),A[M]??+(M===5),b/y)))}),n=v}let l=[],h=[],d=[],u=[],f=n.reduce((v,_)=>v+_[1]+_[2],0)/n.length*.25,p=0,x=o?1:0;for(let[v,[_,w,A,y=0,b=0,M=1]]of n.entries()){for(let T=0;T<=r;T++){let S=ii*(T%r)/r,E=c?jt(3.3*fe(S)+_*148+1.6*jt(S*2+_*51)):0,I=1+a*(.44*jt(S*3+v*2)+.33*fe(S*5+v*.6)+.66*E),C=w*X1(fe(S),i)*I*.5,z=A*X1(jt(S),i)*I*.5;if(x?l.push(C+y,b-z,_):l.push(C+y,_,b+z),d.push(M*(1+.02*jt(S+v)+.16*E)),h.push(ii*f*T/r,_),v&&T){let N=p+T;u.push(N-r-2,N-1,N,N-r-2,N,N-r-1)}}p+=r+1}for(let v of[0,n.length-1]){let _=l.length/3;for(let w=0;w<r;w++){let A=3*(v*(r+1)+w);l.push(l[A],l[A+1],l[A+2]),d.push(n[v][5]??1),h.push(l[A],l[A+(x?1:2)]),w>1&&(v?u.push(_,_+w,_+w-1):u.push(_,_+w-1,_+w))}}let g=new Ae;g.setAttribute("position",new Zt(l,3)),g.setAttribute("uv",new Zt(h,2)),g.userData={scale:!0,grey:d},g.setIndex(u),g.computeVertexNormals();let m=g.attributes.normal;for(let v=0;v<n.length;v++){let _=v*(r+1),w=_+r;ve.fromBufferAttribute(m,_).add(ki.fromBufferAttribute(m,w)).normalize(),m.setXYZ(_,ve.x,ve.y,ve.z),m.setXYZ(w,ve.x,ve.y,ve.z)}this.push(g,t,e,0,0,0)}tube(t,e,n,i,r=6,o=1){let a=new bs(n.map(d=>he(...d)),!1,"centripetal"),c=new Ba(a,vi(2,(n.length-1)*o),i,r,!1),l=c.attributes.uv,h=a.getLength();for(let d=0;d<l.count;d++)l.setXY(d,l.getX(d)*h,l.getY(d)*ii*i);c.userData.scale=!0,this.push(c,t,e,0,0,0)}geo(){let t={};!this.skin&&!this.simple&&q1(this.pool);for(let[e,n]of Object.entries(this.pool)){let i=t[e]=new Ae;for(let[r,o,a]of[["position",n.p,3],["normal",n.n,3],["uv",n.u,2],["color",n.c,3]])i.setAttribute(r,new Zt(o,a));if(n.local.length&&(i.setAttribute("rfLocal",new Zt(n.local,3)),i.setAttribute("rfHalf",new Zt(n.half,3))),this.skin){i.setAttribute("skinIndex",new Ks(n.s,4));let r=new Float32Array(n.s.length);for(let o=0;o<r.length;o+=4)r[o]=1;i.setAttribute("skinWeight",new nn(r,4))}i.setIndex(n.i),i.computeBoundingSphere()}return t}};function Vi(s,t,e=!1){let n=new Ue;for(let[i,r]of Object.entries(s)){let o=new Fe(r,t[i]);e?o.layers.set(1):o.castShadow=o.receiveShadow=!0,n.add(o)}return n}var le=.001,bi=Math.PI/2,wi=[-1,1],{sin:Go,cos:wc}=Math,vt="metal",_e="poly",Ir="wood",we=1448218,bc=2369064,An=3751231,He=5396055,Mi=6316124,Mc=8881275,Zf=2631978,Pr=12356947;function j1(s,t){return s.map(([n,i])=>new yt(t?-n:n,i))}function Lr(s,t,e,n,i,r=4){let o=[];for(let a=0;a<4;a++){let c=s+(e/2-i)*(a===1||a===2?-1:1),l=t+(n/2-i)*(a>=2?-1:1);for(let h=0;h<=r;h++){let d=(a+h/r)*bi;o.push([c+i*wc(d),l+i*Go(d)])}}return o}function nS(s,t){function e(h,d,u,f,p,x,g,m=[],v=1,_=!0){let w=new mo(j1(g,_));for(let b of m){let M=j1(b,_);Kn.isClockWise(M)&&M.reverse(),w.holes.push(new Qs(M))}let A=s.simple?0:Math.min(v,.42*x),y=new Da(w,{depth:x-2*A,bevelEnabled:A>0,bevelSize:A,bevelThickness:A,bevelSegments:1});y.translate(0,0,-x*.5+A).scale(le,le,le),_&&y.rotateY(bi),s.push(y,h,d,u*le,f*le,p*le)}let n=(h,d,u,f,p,x,g)=>e(h,d,u,0,0,f,p,x,g),i=(h,d,u,f,p,x,g,m)=>e(h,d,0,u,f,p,x,g,m,!1),r=(h,d,u,f,p,x,g,m,v=0,_=0,w=0,A=0)=>s.box(h,d,u*le,f*le,p*le,x*le,g*le,m*le,v*le,_,w,A),o=(h,d,u,f,p,x,g,m="z",v=16,_=x)=>s.cyl(h,d,u*le,f*le,p*le,x*le,g*le,m==="z"?bi:0,0,m==="x"?bi:0,v,_*le);return{b:s,side:n,across:i,box:r,disc:o,rivet:(h,d,u,f=3.4,p=Mi,x="x")=>{if(s.simple)return;let g=(m,v,_,w,A)=>o(vt,_,h+(x==="x"?m*Math.sign(h):0),d+(x==="y"?m:0),u+(x==="z"?m:0),v,A,x,w);g(0,f*1.24,we,12,1.1),g(.45,f,p,12,1.1),g(1,f*.49,we,6,.4)},ink:(h,d,u,f,p,x,g,m)=>t(s,h,d*le,u*le,f*le,p*le,x*le,g,m),long:(h,d,u,f=.65,p=18)=>s.loft(h,d,u.map(([x,g,m,v,_])=>[x*le,g*le,m*le,0,v*le,_??1]),f,p,!0),high:!s.simple}}function iS(s,t){let{disc:e,box:n,across:i,ink:r,rivet:o,high:a}=s,c=-48,l=[[-37,-24],[-37,11],[-34,18],[-21,28],[21,28],[34,18],[37,11],[37,-24],[30,-31],[-30,-31]],h=[[-29,-14],[-29,10],[-27,13],[-19,21],[19,21],[27,13],[29,10],[29,-14],[24,-20],[-24,-20]],d=(u,f)=>u.map(([p,x])=>[f*p,f*x]);if(n(vt,An,0,t-35,c,80,17,75,2.6),i(vt,4540489,t,c,47,l,[h],1.35),!!a){i(_e,2434857,t,c+20,10,d(l,1.023),[d(h,.952)],.76),i(vt,Mi,t,c+25.15,1.45,d(l,.983),[d(h,1.076)],.29),i(vt,we,t,c-23,4,d(l,.995),[d(h,.918)],.72),i("coating",7053226,t,c-15,1.3,h,[],.1),e("lit",16728610,0,t,c-11,1.46,.65,"z",14),e("lit",16767402,0,t,c-10.56,.74,.43,"z",14);for(let u of wi){n(_e,we,35*u,t-40,c,13,9,72,1.4);for(let p=0;p<2;p++)o(41.4*u,t-39,c+23-p*46,3.5);n(vt,He,u*29,t-33,c+37.5,14,14,5,1.8),o(29*u,t-33,c+40,3,Mc,"z");let f=u===1?10:20;e(vt,we,37*u,t-7,c-1,12,6,"x",20),e(vt,An,42*u,t-7,c-1,10,8,"x",24);for(let p=0;p<f;p++){let x=4*bi*p/f;n(vt,He,43*u,t-7+10*wc(x),c-1+10*Go(x),6,1.1,1,0,x)}e(vt,Mi,46*u,t-7,c-1,8,1,"x",16),e(_e,we,46.55*u,t-7,c-1,6,1,"x",16),n(vt,11448746,47.1*u,t-7,c-1,1,1.2,7,0,.3);for(let p=0;p<4;p++)n(vt,3751228,34*u,t-12+p*5,c+25.5,4.4,.6,.3)}n(_e,we,0,t-32,c+37,42,13,4,1.5);for(let u of wi)n(_e,4408131,10*u,t-32,c+39,18,10,2,1),n(vt,13355195,10*u,t-32,c+40.12,5,.96,.5);n(vt,13355195,10,t-32,c+40.09,1,5,.6),r(4,0,t-26,c+25.95,37,5.5,0,11579559);for(let u=-2;u<=2;u++)n(vt,He,u*6,t+25,c+25.78,1,u===0?3.2:1.7,.46);for(let u of wi)o(31*u,t+15,c+25.95,1.88,He,"z")}}function sS(s){let{side:t,box:e,disc:n,rivet:i,high:r,long:o}=s;t(_e,3422263,0,45,[[91,64],[130,59],[174,8],[180,2],[201,0],[201,54],[165,73],[110,78],[87,71]],[[[130,52],[175,42],[183,37],[183,15],[170,16],[148,38]]],2.7),n(vt,An,0,66,97,22,64,"z",24);for(let l=0;l<3;l++)n(vt,[bc,Mi,we][l],0,66,91+l*5,26,4,"z",20);if(t(_e,Zf,0,63,[[185,52],[196,74],[208,74],[214,68],[211,-14],[216,-33],[206,-39],[184,-34],[178,-29],[189,2]],[],4),o(_e,3948608,[[114,44,30,67],[120,55,34,67],[134,62,40,64],[165,65,46,60],[189,63,51,55],[201,55,52,50]],.57),!!r){o(_e,2106405,[[122,49,25,74],[129,55,27,74],[174,61,32,69],[193,54,32,65],[198,49,32,62]],.52);for(let l of wi){t(_e,An,31*l,3,[[137,52],[145,69],[183,61],[190,52],[173,45]],[],1);for(let h of[147,180])i(33*l,56,h,2.84,Mi);for(let h=0;h<3;h++)e(_e,we,l*32.8,50,158+6*h,1.8,11,2,0,-.38);for(let h=0;h<11;h++)e(_e,2171941,l*31.3,38-6*h,201,2.7,2,17,.5);n(vt,we,l*30,15,196,9,9,"x"),n(vt,Mi,l*34.55,15,196,7,1,"x",20),n(vt,we,l*35.2,15,196,5,1,"x"),i(24*l,54,110,3);for(let h=111;h<=117;h+=3)e(vt,we,l*10,85.5,h,1,2,1)}}}function rS(s,t){let{side:e,across:n,box:i,disc:r,ink:o,rivet:a,long:c,high:l}=s;e(vt,4541001,0,69,[[81,89],[74,101],[-176,101],[-196,95],[-201,73],[-192,44],[-86,43],[-76,49],[73,49],[83,58]],[],4),e(_e,5395275,0,65,[[38,43],[-174,44],[-181,15],[-176,-5],[-116,-10],[-92,1],[-78,22],[-47,23],[-29,11],[22,9],[38,22]],[],2.7),i(vt,bc,0,105,-171,39,10,506,2.2),c(vt,4672330,[[-425,61,60,70],[-408,71,75,67],[-392,74,81,65],[-231,75,80,65],[-205,73,82,65],[-191,65,71,68]],.37,20);for(let u of wi){let f=[[-191,72],[-181,92],[40,92],[68,83],[68,57],[-40,53],[-72,58],[-176,58]];if(e(vt,3553850,36*u,6,f,[],1.5),e(vt,5527122,34*u,6,[[-177,42],[-99,42],[-90,34],[-104,16],[-107,0],[-176,3]],[],1.1),!l)continue;i(_e,we,u*36.5,68,-310,3.5,41,193,1.25);let p=Lr(-308,68,204,43,7,2),x=[];for(let g=0;g<6;g++){let m=-387+g*31.2;x.push(Lr(m,76.5,22,9,4,3)),x.push(Lr(m+2,58,21,7,3,3))}e(vt,4540746,u*39,4,p,x,.9);for(let g of[-402,-353,-258,-211])a(41*u,67,g,2.6,He);for(let g=0;g<2;g++){let m=94-g*54;i(vt,An,u*31,m,-304,8,4,180,.75,0,0,.55*u*(g?-1:1))}e(vt,2698286,u*40,3,[[-34,59],[38,60],[52,69],[50,82],[-28,82],[-35,75]],[],1.1),i(vt,we,u*42,72,9,3,14,68,1.3),i(vt,Mi,u*43.5,73,21,2,7,37,.88),i(vt,3948350,u*44.6,73,23,1.3,4,31);for(let g=0;g<3;g++)i(vt,He,u*42,72,2-g*8,2,14,2.4,0,-.25);i(vt,Mi,u*35.7,89,-65,3,4,190,.82),i(vt,we,u*35.6,47,-63,3,2,207);for(let g of[-168,-39,60])a(u*39.1,69,g,g===60?4:3.1);for(let g of[-157,-110])a(u*36.5,35,g,3.3);for(let g of[-45,16])a(32.5*u,34,g,4);r(vt,we,u*34,34,-60,10,7,"x"),r(vt,He,u*38,34,-60,7.7,3,"x"),i(vt,An,u*40,31,-69,5,8,31,1.2,.22);for(let g=0;g<6;g++)i(_e,we,u*42.5,31.5-g*.7,-67-g*3,1.25,4,.8);i(_e,2764076,u*39.4,74,-102,1.8,24,98,.6),o(2,40.36*u,78,-106,66,9,u*bi,13026744),o(6,40.36*u,69,-105,57,4.5,u*bi,9934728);for(let g=0;g<3;g++)i(vt,g===0?Pr:Mc,u*40.36,76,-63-g*3,1,8,1.4,0,.4);for(let g=0;g<7;g++)i(_e,bc,u*34.3,20,-35+g*8,1.8,8,2,0,.28)}if(l){let u=[[-23,4],[-18,7],[18,7],[23,4],[23,1],[17,-4],[-17,-4],[-23,1]];for(let f=0;f<40;f++){let p=74-f*12.5;p<-12&&p>-86||n(vt,f%5===0?5461589:4869453,110,p,7.7,u,[],.68)}for(let f of wi){i(vt,we,f*22,102,-38,7,4,229,.95),i(vt,He,f*25,65,80,11,23,12,1.6),i(_e,bc,f*32,94,71,10,16,31,2),a(33*f,90,86.6,3.2,Mc,"z");for(let p=64;p<=80;p+=3)i(vt,He,36.9*f,95,p,1.5,8,.9)}n(vt,He,75,84,7,Lr(0,0,63,43,9),[],1.5),n(vt,4211520,102,81.5,8,[[-29,0],[-19,10],[19,10],[29,0],[24,-5],[-24,-5]],[],1.25),i(vt,4804174,0,104,85.5,23,6,1.9,.65);for(let f=-9;f<=9;f+=3)i(_e,we,f,104,86.5,1.2,4.4,.5);for(let f=0;f<4;f++)i(_e,we,0,88.3-f*.36,128+f*5,22,1.25,1.5,.46);i(_e,we,0,97,88,50,12,5,2),o(2,0,97,90.6,37,5,0,12039847)}sS(s),iS(s,t.sight/le)}function oS(s,t){let{disc:e,rivet:n,across:i,box:r,ink:o,high:a}=s,c=-492,l=56,h=[],d=[];for(let f=0;f<30;f++){let p=4*bi*f/30;h.push([21*wc(p),22*Go(p)]),d.push([18*wc(p),19*Go(p)])}i(vt,An,t,c,9,h,[d],.45),e(vt,An,0,t-50,c,21,26,"z",18),r(vt,He,0,t-32,c,21,24,17,1),i(vt,2961459,t,c,6,[[-6,-20],[-3,-2],[3,-2],[6,-20]],[],.58),e("lit",16362848,0,t,c+3,2.55,2,"z",10);let u=[[-28,-12],[-26,4],[-20,8],[-13,8],[-10,-4],[-6,-8],[6,-8],[10,-4],[13,8],[20,8],[26,4],[28,-12],[17,-18],[-17,-18]];if(i(vt,4408901,t,l-3,17,u,[],1.15),r(vt,An,0,t-19,l-15,43,12,47,1),!!a){i(_e,2698026,t,l+5,4,u.map(([f,p])=>[f*.95,p*.94]),[],.68);for(let f of wi)r("lit",12894101,16*f,t,l+7.2,3.5,5,1,.33),e(vt,An,f*27,t-10,l-3,8,7,"x"),n(30*f,t-10,l-3,5.4,He),r(vt,Mc,f*21,t-13,l+6,3,1,2);for(let f=0;f<8;f++)r(vt,5461587,0,t-17,l-15-f*3,28,11,1.7);o(6,0,t-13,l+7.22,24,3.6,0,11511956)}}function aS(s,t){let{b:e,side:n,long:i,disc:r,ink:o,rivet:a,box:c,high:l,across:h}=s,d=7881515,u=6436384;n(vt,4408906,0,65,[[-213,65],[-177,80],[72,80],[85,68],[86,36],[59,31],[41,26],[27,15],[-46,12],[-55,18],[-85,18],[-99,5],[-170,3],[-184,22],[-202,31]],[],3),i(vt,3750974,[[-219,43,45,75],[-213,56,53,76],[-184,62,57,78],[-169,58,56,79],[41,58,55,79],[70,58,52,78],[85,48,45,76],[88,38,35,76]],.83,24),i(Ir,d,[[-421,38,31,41],[-413,51,42,43],[-398,62,46,40],[-360,70,49,38],[-325,75,50,36],[-283,74,53,35],[-240,73,54,36],[-213,76,57,39],[-197,74,56,41],[-188,60,49,44]],.61,24),i(Ir,u,[[-389,48,27,80],[-384,54,33,80],[-361,56,33,82],[-295,58,34,83],[-254,52,35,83],[-241,42,30,83]],.62,20),i(vt,An,[[-248,48,51,76],[-242,59,54,76],[-213,62,57,77],[-192,56,57,75]],.55,16),i(Ir,7552294,[[64,43,48,53],[80,55,53,54],[98,53,49,53],[115,51,46,52],[132,56,54,51],[147,62,76,46],[167,65,86,35],[185,66,92,28],[202,67,96,21],[213,67,98,19]],.72,26),i(vt,5985616,[[207,67,98,21],[210,69,100,20],[214,69,100,19]],.73,20),i(_e,Zf,[[213,68,98,19],[218,67,98,19],[223,61,93,19]],.72,24),i(vt,He,[[72,58,67,57],[82,61,66,56],[88,60,58,56],[92,56,56,56]],.69,18),r(vt,3750716,0,76,-409,14.1,313,"z",22),r(vt,An,0,55,-420,9.2,110,"z"),r(vt,3750716,0,73,-400,22,33,"z");for(let f of wi){if(n(vt,An,33*f,5,[[-185,70],[-173,75],[45,75],[78,59],[76,35],[42,33],[5,39],[-80,34],[-173,30]],[],1.62),n(vt,3882300,31*f,7,[[-170,4],[-102,7],[-87,17],[-92,30],[-176,30]],[],1.55),!l)continue;n(vt,2829099,f*36,2,[[-173,52],[-166,65],[-49,65],[-43,55],[-51,47],[-167,47]],[],.8),o(3,f*37.18,58,-109,78,10,bi*f,13746590),o(6,f*37.18,51,-110,49,4.7,bi*f,12036758),n(vt,we,36*f,3,[[-32,67],[13,67],[30,58],[25,49],[-34,49]],[],.8),n(vt,Mi,37*f,3,[[-29,62],[13,62],[22,55],[-30,53]],[],.9);for(let x of[45,64,-177,-38,-79])a(35.3*f,x===-79?43:55,x,3.12,x>60?Pr:Mi);for(let x of[-160,-102,-140])a(f*34.6,19,x,3.4);a(f*29.3,54,81,4.5,Pr),c(vt,we,f*27,62,-310,4,8,145,1.1),c(vt,Z1,f*28,64,-310,4,1.4,144);for(let x=0;x<6;x++){let g=-372+x*21;c(vt,1447704,f*29,69,g,3,9,13,1.48),c(vt,2566439,f*29.6,71,g,2.9,3,13,1)}let p=[[-349,44],[-336,48],[-231,49],[-224,46],[-230,41],[-341,39]];n(Ir,5517090,f*36,3,p,[],1);for(let x=0;x<11;x++){let g=-319+x*7;c(Ir,7620659,f*36,29,g,2,12,1.55,0,.44)}r(vt,2172195,f*31,51,160,9,3.6,"x",20),r(vt,Pr,f*32.8,51,160,7,2,"x",20),r(vt,4797990,f*34.1,51,160,4,1,"x",5),a(30*f,47,190,3.3,Pr),e.tube(Ir,11891781,[[f*.029,.05,.145],[f*.025,.056,.116],[f*.027,.06,.092]],85e-5,6,4)}if(l){h(_e,2763820,20,223,3,Lr(0,0,53,83,21,6),[],1),a(0,53,224.55,3.6,He,"z");for(let f=0;f<14;f++){let p=45-f*3.7;c(_e,2039841,0,p,225,43+Math.min(6,4*Go(f*.25)),2.15,1.85,.78)}for(let f=-2;f<=2;f++){let p=f*8,x=106.8-f*f*1.43;r(vt,f===0?5855575:He,p,x,-65,2.25,175,"z",8)}for(let f=0;f<4;f++)i(vt,f===0?He:An,[[-185+f*8,58,57,78],[-182+f*8,61,60,78],[-178+f*8,61,60,78],[-177+f*8,56,55,78]],.85,18);for(let f of[-241,-391]){i(vt,3947320,[[f-6,63,82,57],[f-3,68,88,57],[f+6,68,88,57],[f+9,64,80,57]],.43,20);for(let p of wi)a(34*p,71,f,3.5)}for(let f=0;f<3;f++)r(vt,f===0?Mc:He,0,76,-518-f*4,16,3,"z",24);r(vt,Z1,35,63,29,8,31,"x",16),n(vt,He,50,12,[[20,64],[29,70],[57,43],[54,33],[43,33]],[],3),e.oval(vt,4604732,.055,.035,.052,.028,.025,.032,0,0,0,16),a(67,35,52,5,Pr),h(vt,4342597,78,84,15,Lr(0,0,51,42,13),[],2),h(vt,2369062,78,92,3,Lr(0,1,37,24,9),[],1);for(let f=0;f<5;f++)c(vt,He,0,74+f*3,94,26,1.5,2,.41);for(let f of wi)a(18*f,90,91,2.6,Pr,"z")}oS(s,t.sight/le)}var Z1=5461078;function cS(s,t,e){let{box:n,disc:i,high:r}=s,o=e.core/le+(t===3?10:0),a=-e.long/le,c=t===2?20:17;if(i(vt,An,0,o,a+58,c*.79,116,"z",20),i(vt,3816250,0,o,a+34,c,65,"z",20),i(vt,bc,0,o,a+6,c+1.4,12,"z",20),!!r){for(let l=0;l<3;l++)i(vt,l===2?Mi:we,0,o,a+12+l*5,c+1,2,"z",24);i(vt,we,0,o,a-.5,c*.83,1.5,"z",24),i(vt,6315606,0,o,a-1.5,c*.55,1,"z",16),i("coating",9808030,0,o,a-2.3,c*.41,1,"z",18);for(let l=0;l<12;l++){let h=l*bi/3;n(vt,we,c*Go(h),o+c*wc(h),a+40,5,1.4,24,.6,0,0,-h)}if(t===2){i(vt,2566956,0,o,a+93,21,21,"z",22);for(let l=0;l<4;l++)i(vt,He,0,o,a+74+l*5,22,3,"z",20)}}}function lS(s,t){let{b:e,side:n,box:i,high:r,rivet:o}=s,a=t===3?Ir:_e;if(e.loft(a,t===3?6963244:Zf,[[-.094,.049,.058,0,.034],[-.088,.054,.065,0,.033],[-.057,.05,.065,0,.025],[-.015,.045,.061,0,.012],[.003,.043,.058,0,.004],[.02,.05,.074,0,0],[.035,.052,.079,0,0]],.75),!!r){i(_e,1776669,0,-92,33,51,9,62,3);for(let c of wi){o(c*25,-63,25,3);for(let l=0;l<5;l++)i(a,t===3?4664098:3421750,23.3*c,-23-8*l,13+2*l,2,2,27,0,-.26)}}}function $1(s,t,e,n){let i=nS(s,n);t===2?rS(i,e):aS(i,e),cS(i,t,e),lS(i,t)}var Ce=1316633,Ze=2632750,ri=4343626,Dr=5593691,Nr=7369846,K1=10921116,hS=13880765,uS=6447950,$f=2435110,Hi=[-1,1],Ps=.001;function Xn(s,t,e,n,i,r=!1,o=0){let a=[],c=[],l=[],h=[],d=n.length,u=(v,[_,w=1,A=1,y=0,b=1,M=0])=>{let[T,S]=n[v];return[T*w*Ps,(S*A+y)*Ps,(_+S*M)*Ps,b]},f=(v,_,w)=>{a.push(v[0],v[1],v[2]),c.push(_,w),h.push(v[3])},p;for(let v of i){let _=0;if(p)for(let w=0;w<d;w++){let A=l.length/6*4,y=(w+1)%d,b=u(w,p),M=u(w,v),T=u(y,v),S=u(y,p),E=_+Math.hypot(S[0]-b[0],S[1]-b[1]);f(b,_,b[2]),f(S,E,S[2]),f(T,E,T[2]),f(M,_,M[2]),l.push(A,A+1,A+2,A,A+2,A+3),_=E}p=v}let x=n.map(([v,_])=>new yt(v,_)),g=Kn.triangulateShape(x,[]);for(let v=0;v<2;v++){let _=i[v?i.length-1:0],w=a.length/3;for(let A=0;A<d;A++){let y=u(A,_);f(y,y[0],y[1])}for(let[A,y,b]of g)l.push(w+A,w+(v?y:b),w+(v?b:y))}let m=new Ae;m.setAttribute("position",new Zt(a,3)),m.setAttribute("uv",new Zt(c,2)),m.setIndex(l),m.computeVertexNormals(),m.userData={grey:h,scale:!0},s.push(m,t,e,0,0,o*Ps,0,r?$t:0,0)}function Sc(s,t,e,n,i,r,o){let a=o.reduce((u,[f,p])=>[u[0]+f/o.length,u[1]+p/o.length],[0,0]),c=o.map(([u,f])=>[-u,f]);Kn.isClockWise(c.map(([u,f])=>new yt(u,f)))&&c.reverse();let l=s.simple?1:.965,h=[[-r*.5,1,1,0,.48],[r*.25,1,1,0,1.15],[r*.5,l,l,a[1]*(1-l),.91]].map(([u,...f])=>[t*(i+u),...f]),d=c.map(([u,f])=>[u+a[0],f]);Xn(s,e,n,d,t<0?h.reverse():h,!0,a[0])}function fn(s,t,e,n,i,r=.0034){if(s.simple)return;let o=t===0,a=(c,l,h,d,u,f)=>s.cyl(c,l,o?e:e+t*u,n,o?i+u:i,h,d,o?$t:0,0,o?0:$t,f);a("poly",Ce,r*1.21,.0012,0,16),a("metal",Nr,r,.0012,53e-5,16),a("metal",Ze,r*.73,5e-4,.001,14),a("poly",Ce,r*.42,5e-4,.00128,6)}function dS(s,t){let e=t?3685695:3159095;if(s.loft("poly",e,[[-.09,.046,.063,0,.028],[-.086,.051,.068,0,.027],[-.078,.049,.061,0,.026],[-.056,.045,.058,0,.017],[-.012,.046,.055,0,.006],[.017,.052,.061,0,.002],[.029,.057,.081,0,.007],[.045,.051,.093,0,.01]],.65,20),s.loft("poly",Ce,[[-.094,.051,.059,0,.026],[-.09,.054,.07,0,.027],[-.086,.053,.068,0,.027]],.44,16),!s.simple)for(let n of Hi){Sc(s,n,"poly",Ze,21.9,4.6,[[-18,10],[-9,-34],[6,-76],[41,-79],[52,-69],[31,-8],[22,5]]);for(let i=0;i<7;i++)s.box("poly",$f,n*.0242,-.012-i*.009,.006+i*.0027,.0019,.0021,.033,6e-4,.14);fn(s,n,n*.024,-.066,.019,.003)}}function fS(s,t,e){let n=t.core,i=t.sight,r=[[-20,-19],[20,-19],[24,-15],[24,9],[21,15],[16,20],[12,21],[-12,21],[-16,20],[-21,15],[-24,9],[-24,-15]],o=[[-176,.8,.76,79,.72],[-170,.95,.96,79,1.22],[-161,1,1,79]];if(!s.simple){for(let h=0;h<5;h++){let d=-154+h*6.5;o.push([d,1,1,79,1,.27],[d+1,.935,.969,79,.43,.27],[d+3.2,.935,.969,79,.69,.27],[d+4.5,1,1,79,1.22,.27])}o.push([-103,1,1,79],[-61,1,1,79],[-26,1,1,79]);for(let h=0;h<9;h++){let d=-13+h*5.8;o.push([d,1,1,79,.98,.155],[d+.86,.925,.983,79,.47,.155],[d+2.85,.925,.983,79,.62,.155],[d+4.05,1,1,79,1.23,.155])}}o.push([44,1,1,79],[49,.91,.97,79,1.2],[51,.805,.895,79,.92]),Xn(s,"metal",4475472,r,o),Xn(s,"poly",2501421,[[-19,-10],[19,-10],[24,-4],[25,5],[24,11],[-24,11],[-25,5],[-24,-4]],[[-159,.7,.53,51,.72],[-154,.93,.93,47,1.05],[-86,1,1,46],[-77,1.02,1.18,44],[-32,1.07,1.84,36],[23,1.08,1.85,36],[45,.99,1,46],[58,.68,.37,50]]),s.box("metal",Ce,0,.057,-.054,.046,.003,.199,.0012),s.cyl("metal",Ze,0,n,-t.long+.007,.016,.016,$t,0,0,24),s.cyl("metal",Nr,0,n,-t.long,.0128,.003,$t,0,0,20),s.cyl("glass",1516337,0,n,-t.long-.0018,.0101,.0011,$t),s.cyl("metal",Ce,0,.046,-.155,.008,.016,$t);let a=[[-12,-15],[12,-15],[15,-12],[15,9],[11,14],[-11,14],[-15,9],[-15,-12]];if(Xn(s,"metal",Ce,a,[[50,1.11,1.11,78],[51.8,1.11,1.11,78]]),Xn(s,"metal",3751492,a,[[51.2,1,1,78],[52.4,1,1,78,1.3],[53.3,.92,.96,78,.83]]),!s.simple){s.box("metal",2237994,0,.0998,-.076,.024,.0019,.061,65e-5),s.box("metal",Nr,0,.1008,-.075,.021,.0015,.054,72e-5),s.box("metal",3817799,0,.1017,-.074,.019,.001,.051,4e-4);for(let h=0;h<18;h++)s.box("metal",ri,0,.1003,-.035+h*.002,.021,86e-5,.0012);for(let h of Hi){s.box("poly",1316892,h*.0256,.05,-.008,.007,.008,.038,.0011),s.box("metal",Dr,h*.029,.051,-.012,.003,.009,.024,.0016);for(let d=0;d<5;d++)s.box("poly",Ce,h*.0305,.051,-.018+d*.0036,.001,.006,.001,2e-4);s.box("metal",K1,h*.0237,.086,-.075,99e-5,58e-5,.072),s.box("metal",Ze,h*.0244,.069,-.065,.001,.002,.08),fn(s,h,h*.025,.047,-.051,.0032),fn(s,h,h*.0247,.047,-.114,.0026)}e(s,0,-.02416,.078,-.082,.047,.0078,-$t,11645351),e(s,6,-.02416,.078,-.035,.034,.0045,-$t,8750978),e(s,4,.02418,.078,-.069,.051,.0065,$t,K1);for(let h=0;h<6;h++)s.box("poly",Ce,0,.081-h*.0024,.05348,.023,87e-5,67e-5);fn(s,0,0,.086,.0533,.0045);for(let h of Hi)fn(s,0,h*.008,.066,.0533,.002);s.box("poly",Ze,0,.0938,.051,.018,.005,.002),s.box("metal",Nr,0,.094,.0522,.009,.0013,55e-5)}Xn(s,"metal",Ze,[[-20,0],[20,0],[20,4],[16,6],[-16,6],[-20,4]],[[13,.77,.55,99],[21,.97,1,99,1.14],[38,1,1,99],[40,.96,1,99,.83]]);let l=i*1e3-104;for(let h of Hi){let d=[[6.5,0],[19,0],[19,l-2],[16.8,l+3.1],[15.3,l+4.1],[7,l+4.1]].map(([u,f])=>[h*u,f]);if(Xn(s,"metal",2369580,h>0?d:d.reverse(),[[20,.95,.24,104],[33,1,1,104,1.12],[42,1,1,104],[43,.966,.95,104,.82]]),!s.simple){s.cyl("poly",Ce,h*.0119,i,.0432,.0032,.001,$t,0,0,18),s.cyl("lit",15394509,h*.0119,i,.0438,.00214,8e-4,$t,0,0,16);for(let u=5;u<l;u+=2)s.box("metal",ri,h*.012,i-u*Ps,.0433,.009,65e-5,6e-4)}}s.box("metal",Ze,0,.099,-.152,.019,.007,.021,.002),s.box("metal",Ce,0,(i+.104)/2,-.151,.0076,i-.098,.013,.0013),s.simple||s.cyl("lit",16760928,0,i,-.144,.00245,.0012,$t)}function Fr(s,t,e,n,i){let r=i.concat([i[0]]).map(([c,l])=>new yt(c*Ps,l*Ps)),o=new Na(r,s.simple?14:44),a=o.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*ii*i[0][0]*Ps,a.getY(c)*.074);o.userData.scale=!0,s.push(o,"metal",t,0,e,n,$t)}function pS(s,t,e){if(s.box("poly",Ze,0,.108,-.019,.059,.013,.074,.0028),s.box("metal",3685180,0,.117,-.019,.045,.017,.051,.0026),Fr(s,3422525,t,-.019,[[31,-46],[33,-43],[33,-35],[31,-33],[31,21],[33,23],[33,28],[31.5,30],[26,30],[26,-46]]),Fr(s,$f,t,-.019,[[33,-6],[33,13],[31.1,15],[30.5,15],[30.5,-8],[32,-8]]),Fr(s,2369065,t,-.019,[[32,28],[34,30],[34,35],[32,37],[26.5,37],[25,35],[25,31],[26,28]]),s.cyl("metal",Ze,-.033,t,-.019,.0148,.014,0,0,$t,20),s.cyl("metal",ri,-.041,t,-.019,.0155,.011,0,0,$t,28),s.cyl("poly",Ze,0,t+.031,-.019,.011,.009,0,0,0,18),!s.simple){Fr(s,Nr,t,-.019,[[31.2,36.8],[31.3,37.2],[31,37.8],[30.3,37.8],[30,36.6]]),Fr(s,Ce,t,-.019,[[26,34],[26,36],[25.8,36],[24.5,33],[24.5,-33],[26,-37]]),Fr(s,5264725,t,-.019,[[32.4,-33],[32.5,-31.5],[30.5,-31.5],[30.5,-33]]);for(let i=0;i<44;i++){let r=ii*i/44;s.box("metal",2632750,.0338*jt(r),t+.0338*fe(r),-.019+.0325,.00195,.00175,.005,0,0,0,-r),i%4||s.box("metal",i===0?hS:Dr,.0289*jt(r),t+.0289*fe(r),-.019+.0371,93e-5,.00226,28e-5,0,0,0,-r)}s.cyl("metal",ri,-.0471,t,-.019,.012,.002,0,0,$t,24),s.cyl("metal",Ce,-.0485,t,-.019,.0103,.001,0,0,$t,24),s.box("metal",Nr,-.0492,t,-.019,.001,.0021,.012,4e-4,.49);for(let i=0;i<21;i++){let r=ii*i/21;s.box("poly",Ce,-.042,t+.0155*fe(r),-.019+.0155*jt(r),.0082,.002,.00165,0,r)}s.cyl("metal",Dr,0,t+.037,-.019,.0116,.005,0,0,0,24),s.cyl("poly",Ze,0,t+.0398,-.019,.009,.0014,0,0,0,24),s.box("poly",Ce,0,t+.0408,-.019,.011,7e-4,.002,2e-4,0,-.56);for(let i of Hi){s.box("metal",ri,i*.021,.118,-.019,.008,.018,.04,.002,0,0,i*.22),s.box("metal",Ze,i*.029,.109,-.019,.009,.015,.062,.002);for(let r of[-.04,.002])fn(s,i,i*.033,.109,r,.003);fn(s,0,i*.021,.108,-.019+.037,.0026)}s.oval("coating",5147282,0,t,-.019-.032,.051,.051,.005,0,0,0,28),s.oval("coating",4545132,0,t,-.019+.027,.05,.05,.0025,0,0,0,28),s.cyl("lit",16729380,0,t,-.019-.027,.00154,68e-5,$t,0,0,16);for(let i of Hi)s.box("lit",13525288,i*.008,t,-.019-.027,.0054,44e-5,4e-4);s.box("lit",13525288,0,t-.008,-.019-.027,44e-5,.0054,4e-4),e(s,4,0,.113,-.019+.0375,.033,.0045,0,10066057)}}function mS(s){let t=[[-27,-22],[27,-22],[34,-14],[34,10],[29,21],[21,26],[-21,26],[-29,21],[-34,10],[-34,-14]];Xn(s,"metal",3290680,t,[[43,.85,.95,60],[48,1.02,1,60],[65,.99,1,60],[68,.85,.93,60,1.21]]),Xn(s,"poly",Ce,t,[[68,.86,.91,60],[69,.8,.88,60]]),s.loft("poly",2435884,[[-.04,.055,.025,0,.178],[-.034,.062,.032,0,.175],[.018,.064,.035,0,.17],[.065,.069,.046,0,.165],[.081,.066,.041,0,.161],[.085,.059,.032,0,.159]],.49,16),s.loft("poly",$f,[[.021,.059,.052,0,.059],[.037,.06,.051,0,.071],[.052,.061,.043,0,.088],[.068,.062,.042,0,.084],[.075,.057,.035,0,.076]],.54);for(let e of Hi)if(s.cyl("metal",5264212,e*.023,.054,.116,.009,.114,$t,0,0,14),s.cyl("poly",Ze,e*.023,.054,.089,.012,.046,$t),s.cyl("metal",ri,e*.023,.054,.144,.011,.028,$t),!s.simple){s.cyl("metal",Dr,e*.023,.054,.112,.0121,.003,$t),s.box("metal",2369321,e*.029,.068,.119,.006,.006,.08,.001),fn(s,e,.033*e,.061,.16);for(let n=0;n<4;n++)s.box("poly",Ce,e*.032,.039-n*.009,.169,.001,.003,.024,4e-4,.28)}if(!s.simple){s.box("poly",3685436,0,.073,.065,.04,.021,.016,.003),s.box("metal",ri,0,.073,.074,.033,.017,.002,.001),s.box("poly",Ce,0,.073,.0752,.031,.014,.0013,52e-5);for(let e of Hi)fn(s,0,e*.011,.076,.0755,.002);s.box("metal",ri,0,.077,.0758,.012,.002,8e-4,36e-5);for(let e of Hi)fn(s,0,e*.022,.075,.0689,.003),s.box("metal",1382683,e*.031,.075,.056,.007,.01,.036,.0019);for(let e=0;e<5;e++)s.box("poly",1514010,0,.0848,.148+e*.005,.041,.0019,.0021,46e-5);s.loft("poly",1514268,[[.001,.059,.015,0,.187],[.047,.063,.017,0,.182],[.064,.065,.016,0,.182],[.074,.064,.014,0,.181],[.081,.055,.013,0,.175],[.083,.04,.009,0,.172]],.61);for(let e=0;e<7;e++)s.box("poly",2698027,0,.036+.005*e,.1909,.041,.002,.002,9e-4);fn(s,0,0,.075,.187,.0035)}}function gS(s,t,e){let n=t.sight,i=t.core,r=-t.long;Xn(s,"metal",3554367,[[-27,-30],[27,-30],[33,-24],[33,7],[28,13],[27,24],[20,31],[-20,31],[-27,24],[-28,13],[-33,7],[-33,-24]],[[-263,.72,.75,68,.7],[-252,.88,.86,68,1.28],[-228,.99,.98,68],[-154,1,1,68],[-147,1.037,1.01,68],[-137,1,1,68],[42,1,1,68],[52,.91,.91,68,.95]]),Xn(s,"poly",3751225,[[-22,-16],[22,-16],[31,-10],[31,8],[29,16],[-29,16],[-31,8],[-31,-10]],[[-196,.91,.48,28],[-173,1,1,27],[-164,1.06,1.32,24],[-106,1.09,1.35,24],[-96,1,.82,32],[-67,1,.65,32],[-37,1,1,32],[32,.95,.9,36],[54,.73,.64,42]]),Xn(s,"poly",Ze,[[108,22],[99,-9],[91,-15],[67,-16],[46,-13],[17,-11],[14,-3],[47,-6],[69,-9],[88,-8],[92,-4],[95,26]].reverse(),[[-12,.99,.9,0,.86],[-9,1,1,0,1.22],[9,1,1],[12,.99,.9,0,.86]],!0),Xn(s,"poly",uS,[[-25,-33],[25,-33],[34,-25],[36,-18],[36,10],[33,16],[31,23],[22,30],[-22,30],[-31,23],[-33,16],[-36,10],[-36,-18],[-34,-25]],[[-264,.75,.94,67,.48],[-257,.96,.99,67,1.15],[-248,1,1,67],[-179,1,1,67],[-170,.9,.95,67,.85]]),s.cyl("metal",2238250,0,i,r+.049,.016,.106,$t,0,0,24),s.cyl("metal",Dr,0,i,-.267,.024,.017,$t,0,0,28),s.cyl("metal",Ce,0,i,-.278,.021,.012,$t),s.cyl("metal",3423037,0,i,r+.024,.021,.043,$t,0,0,24),Fr(s,Ze,i,r+.012,[[20,-14],[21,-12],[21,12],[20,14],[18,13],[18,-14]]),s.cyl("metal",Ce,0,i,r,.016,.001,$t),s.cyl("glass",2042932,0,i,r-.001,.011,.0012,$t),s.box("metal",Ze,0,.099,-.092,.042,.008,.264,.0012);for(let l of Hi)if(Sc(s,l,"metal",Ce,33.8,3.4,[[-164,70],[-154,80],[-65,80],[-53,73],[-54,48],[-64,42],[-158,42],[-164,49]]),Sc(s,l,"metal",4409675,35,3.3,[[-160,70],[-153,77],[-67,77],[-57,69],[-57,48],[-63,45],[-155,45],[-160,50]]),Sc(s,l,"poly",5199179,32.5,4.5,[[-47,68],[-39,78],[34,78],[42,73],[42,43],[25,30],[-39,34],[-47,39]]),s.box("poly",Ce,l*.036,.062,-.215,.0014,.026,.072,4e-4),!s.simple){for(let h=0;h<5;h++){let d=-246+h*13.8;Sc(s,l,"poly",5001541,36.65,1.56,[[d,47],[d+5,78],[d+10,78],[d+5,47]]),s.box("metal",3685952,l*.031,.084,d*.001,.003,.005,.009,65e-5,.29)}for(let h=0;h<3;h++)s.box("metal",Nr,l*.0367,.056,-.148+h*.006,6e-4,.011,.002,26e-5,.29);s.box("poly",1646110,l*.0346,.066,.002,.0018,.013,.056,78e-5),s.box("metal",Dr,l*.036,.066,.001,.002,.009,.053,94e-5),s.box("poly",Ze,l*.0371,.066,-.004,.001,.005,.037,48e-5),s.cyl("metal",ri,l*.037,.044,-.026,.011,.008,0,0,$t,22),s.box("metal",Ze,l*.042,.044,-.014,.005,.009,.03,.002,-.19),fn(s,l,l*.0445,.044,-.026,.0032),fn(s,l,l*.0348,.048,.026,.0041),fn(s,l,l*.0364,.066,-.067,.0029),fn(s,l,l*.0364,.068,-.148,.0029),fn(s,l,l*.0351,.066,-.175,.0024),s.cyl("poly",Ce,l*.034,.025,-.12,.008,.004,0,0,$t),s.cyl("metal",ri,l*.036,.025,-.12,.006,.001,0,0,$t),s.box("metal",ri,l*.031,.054,.043,.008,.016,.024,.003),s.box("metal",Ce,l*.03,.081,.002,.006,.005,.071,7e-4);for(let h=0;h<7;h++)s.box("metal",Dr,l*.031,.081,.001+h*.004,.006,.006,.0015)}if(!s.simple){for(let l=0;l<24;l++){let h=.033-l*.0108;h<.018&&h>-.061||s.box("metal",4474954,0,.104,h,.042,.005,.006,9e-4)}for(let l=0;l<14;l++){let h=l*ii/14;s.box("poly",Ce,.02095*jt(h),i+.02095*fe(h),r+.019,.004,89e-5,.016,42e-5,0,0,-h)}s.cyl("metal",ri,0,i,r+.043,.022,.004,$t,0,0,28),s.cyl("metal",Ze,0,i,r+.035,.0217,.003,$t,0,0,28),e(s,1,-.03675,.066,-.105,.054,.009,-$t,12171180),e(s,6,-.03675,.055,-.106,.055,.0055,-$t,9934219),e(s,4,.03675,.059,-.111,.053,.008,$t,10000007)}mS(s),pS(s,n,e)}function J1(s,t,e,n){dS(s,t===1),t===0?fS(s,e,n):gS(s,e,n)}var Ls=[{name:"VELA / 09",body:6646379,trim:10132888,long:.184,sight:.113,core:.078,hand:-.049,tag:16232756,cap:3157545},{name:"KESTREL",body:5396808,trim:7041634,long:.344,sight:.152,core:.068,hand:-.177,tag:9026236,cap:3422774},{name:"AXIS // C",body:5330522,trim:6776415,long:.522,sight:.163,core:.072,hand:-.259,tag:14594416,cap:3881525},{name:"MERIDIAN",body:6709077,trim:8476220,long:.611,sight:.126,core:.066,hand:-.302,tag:14452806,cap:4407611}],Q1=2632493,Tc=1316890,tg=5198933,xS=3487544,yS=[-1,1];function ig(){if(typeof document>"u")return null;let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d"),e=[...Ls.map(o=>o.name),"RF / SERIES 07","R  A  W  F  R  A  M  E","INDEX  05      \u25C7      REV. 2","ION // 33"];for(let o=0;o<8;o++)t.save(),t.translate(0,o*128),t.fillStyle="#f3f1d9",t.font="900 italic 86px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e[o],512,66,924),t.fillRect(14,20,9,88),t.fillRect(25,20,12,88),t.fillRect(987,20,16,88),t.restore();let n=t.getImageData(0,0,1024,1024),i=91;for(let o=3;o<n.data.length;o+=4){i=i*1664525+1013904223>>>0;let a=i>>10&255;n.data[o]&&a<90&&(n.data[o]=a*2)}t.putImageData(n,0,0);let r=new fi(s);return r.anisotropy=4,r.colorSpace=xe,new vn({map:r,roughness:.61,metalness:.16,vertexColors:!0,alphaTest:.25})}function vS(s,t,e,n,i,r,o,a=0,c=10986903){if(s.simple||typeof document>"u")return;let l=new Vn(r,o),h=l.attributes.uv;for(let d=0;d<4;d++)h.setXY(d,(h.getX(d)-e*.7)*.22,((7-t+h.getY(d))/8-i*.5)*.22);l.userData.scale=!0,s.push(l,"print",c,e,n,i,0,a,0)}function eg(s,t){return(t<2?J1:$1)(s,t,Ls[t],vS)}function ng(s,t){let e=Ls[t];if(!t){if(s.loft("metal",4277834,[[-.147,.027,.023,0,.029],[-.142,.04,.031,0,.029],[-.101,.04,.031,0,.029],[-.095,.031,.022,0,.029]],.6,14,!0),s.cyl("poly",Tc,0,.027,-.144,.014,.009,$t,0,0,16),s.cyl("metal",tg,0,.027,-.149,.011,.003,$t),s.simple)return;for(let f=0;f<4;f++){let p=-.134+.0095*f;s.cyl("metal",Q1,0,.027,p,.0182,.006,$t),s.box("poly",Tc,-.02,.027,p,.002,.01,.008,6e-4),s.box("lit",e.tag,-.021,.027,p,.0015,.0024,.004)}return}let n=t===3,i=t===1,r=n?"metal":"poly",o=i?.094:n?.151:.131,a=i?.008:n?.055:.026,c=f=>-.129-a*f*(.32+.68*f),l=i?.048:n?.051:.058,h=i?.057:n?.081:.079,d=(f,p=1,x=1,g=1)=>[-o*f,l*p,h*x,0,c(f),g];s.loft(r,e.cap,[d(1,.91,.93,.61),d(.96),d(.72),d(.48),d(.27),d(.1),d(-.08,.985,.98,.72),[.038,l,h,0,-.127,.63]],.31,16);let u=Math.atan(a*1.65/o);if(s.box("poly",Q1,0,-o,c(1),l+.005,.016,h+.007,.003,u),s.box("metal",tg,0,.012,-.128,l+.008,.016,h+.011,.003,.01),!s.simple){s.box("poly",Tc,0,-o-.008,c(1),l-.002,.006,h+.002,.002,u);for(let f of yS){let p=f*(l*.5);for(let x=-1;x<=1;x++){let g=[];for(let m of[.095,.25,.5,.75,.965])g.push([p,-o*m,c(m)+h*x*.32]);s.tube(r,x===0?Tc:4868936,g,x===0?.0018:.00235,7,2)}for(let x=0;x<6;x++){let g=.29+x*.076,m=c(g),v=-o*g,_=Math.atan((.32+1.36*g)*a/o);s.box("poly",Tc,p+f*.0015,v,m,.002,.07*o,.012,8e-4,_),s.box("lit",e.tag,p+f*.0026,v,m,6e-4,.022*o,.0045,0,_)}if(!n)for(let x of[.203,.76,.82,.88])s.box("poly",x===.203?xS:3158578,p,-o*x,c(x),.0045,.004,h*.78,.001,Math.atan((.32+1.36*x)*a/o))}}}var Kf=(s,t)=>{let e=new _i(s);return t(e),e.geo()};function sg(){return Ls.map((s,t)=>({high:Kf(!1,e=>eg(e,t)),cell:Kf(!1,e=>ng(e,t)),low:Kf(!0,e=>{eg(e,t),ng(e,t)}),tip:he(0,s.core+(t===3?.01:0),-s.long-.008)}))}function rg(s,t,e){let n=Vi(t[s].high,e,!0),i=Vi(t[s].cell,e,!0);n.add(i);let r=t[s].cell.lit.attributes.color,o=r.array.slice(),a=s===0?4:6,c=r.count/(s===0?4:12),l=-1;return{group:n,cell:i,indicator:d=>{let u=Math.ceil(d*a);if(l!==u){l=u;for(let f=0;f<r.count;f++){let x=Math.floor(f/c)%a<u?1:.075;for(let g=0;g<3;g++)r.array[3*f+g]=o[3*f+g]*x}r.needsUpdate=!0}}}}var Yn=2304042,og=1514012,zr=3422265,uu=6382174,hg=5132881,du=4671561,_S=10130306,fu=5921105;function pu(s,t,e){s.tube("leather",zr,t,e,12,4);for(let n=0;n<t.length;n++){let i=he(...t[n]);if(s.oval("leather",n===t.length-1?Yn:zr,i.x,i.y,i.z,2*e,2.14*e,2.04*e),n===t.length-1)continue;let r=he(...t[n+1]),o=r.clone().sub(i),a=o.length(),c=new cn().setFromUnitVectors(jf,o.normalize()),l=new Je().setFromQuaternion(c);i.lerp(r,.5),s.cyl("poly",Yn,...i.toArray(),e*1.02,a*.37,l.x,l.y,l.z,12)}}function bS(){let s=new _i;s.loft("leather",du,[[-.075,.032,.047,.019,.039],[-.064,.063,.071,.026,.03],[-.049,.066,.091,.028,.023],[-.012,.07,.109,.027,.016],[.012,.059,.116,.024,.012],[.025,.039,.082,.021,.022]],.79,16,!1,.02);for(let t=0;t<4;t++){let e=.014-t*.023,n=.006*t;pu(s,[[.049,e,.002+n],[.037,e+.001,-.029+n],[.008,e-.001,-.043+n],[-.017,e-.003,-.031+n],[-.028,e-.005,-.01+n]],t===3?.0112:.0126),s.oval("poly",Yn,.057,e-.003,.001+n,.027,.022,.031,0,.2),s.oval("poly",uu,.064,e,.003+n,.014,.014,.024,0,.15),s.tube("leather",6907999,[[-.024,e+.003,-.039+n],[-.034,e+.002,-.027+n],[-.039,e+.002,-.011+n]],67e-5,5,2),s.oval("leather",Yn,-.037,e-.005,-.016+n,.006,.012,.019,0,-.32);for(let i of[-.004,0,.004])s.box("leather",du,-.04-i*.28,e-.005,-.016+n+i,.002,.008,.0017,5e-4,0,-.32)}pu(s,[[.012,.002,.05],[-.011,.005,.043],[-.031,.011,.027],[-.042,.017,.005],[-.04,.016,-.018]],.015),s.tube("leather",fu,[[-.021,.02,.043],[-.041,.02,.028],[-.054,.022,.005],[-.053,.022,-.017]],69e-5,5,3);for(let t=0;t<4;t++)s.oval("leather",2697771,-.051,.014,.009-.004*t,.009,.016,.003,0,.1,-.18);s.oval("leather",Yn,-.024,.007,.024,.043,.051,.062,.18,.21),s.oval("leather",zr,-.019,-.02,.008,.045,.092,.054,.17,.12),s.oval("leather",Yn,.042,-.016,.046,.067,.089,.08,.26,.17),s.box("cloth",uu,.068,-.017,.035,.018,.067,.055,.008,.2,.25,-.09),s.box("leather",zr,.071,-.018,.037,.018,.055,.047,.007,.2,.25,-.09);for(let t=0;t<4;t++)s.box("poly",Yn,.08,-.001-t*.01,.039,.003,.004,.037,.001,.2,.25,-.09);return s.tube("cloth",fu,[[.066,.007,.009],[.071,.012,.041],[.062,.009,.062],[.048,.003,.076]],.0013,5,3),s.geo()}function wS(){let s=new _i;s.oval("leather",zr,-.01,-.006,-.004,.119,.058,.106),s.loft("cloth",du,[[-.061,.044,.029,-.02,-.012],[-.048,.081,.045,-.014,-.012],[-.015,.11,.056,-.017,-.01],[.015,.119,.061,-.012,-.01],[.038,.111,.056,-.014,-.009],[.061,.074,.051,-.033,-.021]],.73,16,!0,.03);for(let t=0;t<4;t++){let e=-.046+t*.025;pu(s,[[.003-t*.005,-.027,e],[.036-t*.003,-.014,e],[.049-t*.001,.011,e],[.047,.038-t*.004,e],[.032,.056-t*.004,e+.005]],.012),s.oval("poly",Yn,.022,-.018,e,.034,.031,.023,0,0,.21)}pu(s,[[-.053,.002,.024],[-.057,.026,.016],[-.056,.045,-.004],[-.051,.062,-.028],[-.047,.069,-.053]],.014),s.oval("leather",du,-.057,.002,.013,.066,.081,.098,.16,0,-.25),s.oval("leather",zr,-.054,.028,.001,.042,.042,.065,.67,.12,-.19),s.oval("cloth",Yn,-.062,.022,.012,.033,.065,.04,.48),s.tube("leather",_S,[[-.074,.02,.018],[-.074,.033,.011],[-.071,.044,-.004],[-.065,.057,-.027],[-.058,.066,-.053]],66e-5,5,4),s.box("poly",Yn,-.079,.006,.003,.019,.058,.067,.009,.25,-.13,-.23);for(let t=0;t<4;t++)s.box("leather",hg,-.087,.007-t*.002,.022-t*.014,.011,.041,.009,.003,.19,-.13,-.23);return s.tube("cloth",fu,[[-.073,.028,.036],[-.076,.035,.018],[-.067,.042,-.012],[-.065,.055,-.045]],.00125,6,3),s.geo()}function MS(){let s=new _i;s.loft("leather",zr,[[-.039,.068,.067],[-.017,.09,.089],[.008,.094,.089],[.05,.112,.109],[.067,.104,.107]],.89),s.cyl("poly",og,0,.023,0,.056,.046),s.cyl("cloth",hg,0,.023,0,.0569,.038);for(let t of[0,.58,1.74,2.32,3.48,4.06,5.22,5.8])s.box("poly",Yn,.0555*jt(t),.022,.0555*fe(t),.025,.029,.005,.002,0,t),s.box("leather",uu,.0585*jt(t),.022,.0585*fe(t),.01,.019,.002,.001,0,t);for(let t=0;t<20;t++)for(let e of[.005,.04]){let n=t*qn/10;s.box("cloth",fu,.0567*jt(n),e,.0567*fe(n),.009,.0013,.001,0,0,n)}return s.box("poly",og,.05,.024,.029,.034,.036,.01,.003,0,1.04),s.box("metal",uu,.054,.024,.031,.03,.029,.006,.002,0,1.04),s.box("poly",Yn,.058,.024,.033,.023,.022,.003,.001,0,1.04),s.geo()}function SS(){let s=new _i,t=[],e=[],n=[],i=[],r=34,o=48,a=(l,h,d=0)=>{let u=fe(h),f=jt(h),p=Math.min(1,l*4.1),x=17.7*l+2.2*fe(2*h+l*7)+.86*fe(5*h+2*l)+1.06*Math.sin(7*l),g=.55*jt(x)+.31*fe(2*x+.55)+.18*jt(46*l-1.24*jt(h*3+l*5)),m=.049+.014*p+.013*l+.003*jt(h+l*6)+.009*g*p+d;return[m*u+.004*jt(l*9),.363*l,m*f+.004*jt(l*7),.83+.24*g]};for(let l=0;l<=o;l++)for(let h=0;h<=r;h++){let d=2*qn*h/r,u=l/o,f=a(u,d);if(t.push(f[0],f[1],f[2]),i.push(f[3]),e.push(d*.069,u*.363),l&&h){let p=l*(r+1)+h;n.push(p-r-2,p-1,p,p-r-2,p,p-r-1)}}let c=new Ae;c.setAttribute("position",new Zt(t,3)),c.setAttribute("uv",new Zt(e,2)),c.setIndex(n),c.computeVertexNormals(),c.userData={scale:!0,grey:i},s.push(c,"cloth",4803397,0,0,0);for(let l of[.85,3.36]){let h=Array.from({length:39},(d,u)=>a(.188+u*.02,l,6e-4).slice(0,3));s.tube("cloth",2698279,h,.0025,6);for(let d=0;d<29;d++){let u=.198+.016*d,f=l+.012;s.tube("cloth",6842719,[a(u,f,.003).slice(0,3),a(u+.009,f,.003).slice(0,3)],42e-5,4)}}return s.cyl("cloth",Yn,0,.048,0,.063,.024,0,0,0,30,.058),s.cyl("cloth",4277307,0,.049,0,.0635,.017,0,0,0,30,.058),s.geo()}function ug(){return{left:wS(),right:bS(),cuff:MS(),sleeve:SS()}}var TS=he(),ag=he();function cg(s,t){let e=new Ue,n=Vi(s.sleeve,t,!0),i=Vi(s.cuff,t,!0);return e.add(i,n),{base:e,sleeve:n}}function lg(s,t,e,n,i,r){ag.copy(e).applyQuaternion(t.quaternion).add(t.position),s.base.position.copy(ag).applyQuaternion(n.quaternion).add(n.position);let o=TS.copy(i).sub(s.base.position),a=o.length();s.base.quaternion.setFromUnitVectors(jf,o.normalize()),s.base.rotateY(r),s.sleeve.scale.y=a/.333}var mu=class{constructor(t,e,n,i){this.camera=t;let r=this.group=new Ue,o=this.holder=new Ue,a=this.left=Vi(i.left,n,!0),c=this.right=Vi(i.right,n,!0),l=this.foreL=cg(i,n),h=this.foreR=cg(i,n);this.wristL=he(-.065,-.028,.04),this.wristR=he(.042,-.022,.06),this.elbowL=he(),this.elbowR=he(),this.models=e.map((d,u)=>rg(u,e,n));for(let d of this.models)o.add(d.group);o.add(a,c),r.add(o,l.base,h.base),t.add(r),this.sprint=0,this.move=0,this.aim=0,this.reload=0,this.inspect=0,this.swap=0,this.kick=0,this.hurt=0,this.last=-1,this.lastTime=0,this.leftTarget=he(),this.rightTarget=he(),this.glint=new Fe(new er(.017),new On({color:16765587,toneMapped:!1})),this.glint.layers.set(1),o.add(this.glint)}update(t,e,n,i,r,o,a){let{holder:c,foreL:l,foreR:h,left:d,right:u}=this;if(this.group.visible=!t.dead,this.group.userData.swapping=!!t.swap,t.dead){this.last=-1;return}let f=t.weapon,p=Ls[f],x=this.models[f],g=t.reload||0,m=a?Rr(t.ammo/a):1;x.indicator(Tn(m,1,cs(g,.22,.78,1,1.05)));let v=i.intensity??1,_=o.reduced?.53:1;this.move=si(this.move,i.pace||0,12,e),this.sprint=si(this.sprint,t.sprint||0,14,e),this.aim=si(this.aim,t.aim||0,53,e),this.reload=si(this.reload,cs(g,0,.21,.76,1),34,e),this.inspect=si(this.inspect,cs(t.inspect||0,0,.23,.73,1),28,e),this.swap=jt(qn*(t.swap||0))**2,this.kick=si(this.kick,t.kick||0,49,e),this.hurt=si(this.hurt,t.hurt||0,28,e);let w=this.last<0||this.lastTime>n;w&&(this.kick=this.hurt=this.move=this.reload=this.inspect=0,this.aim=t.aim||0,this.sprint=t.sprint||0),this.lastTime=n;for(let R=0;R<4;R++)this.models[R].group.visible=f===R;this.last=f;let A=this.reload,y=g*qn*2,b=t.reloadAlt?1:-1,M=this.inspect,T=t.inspect||0,S=jt((T-.126)*qn*2.4),E=[.69,.96,1.1,1.24][f],I=b>0?jt(y*1.5):jt(y*2.5)*.63,C=this.swap,z=this.kick*_,N=this.hurt*_,L=this.sprint*(1-M)*(1-A),G=this.aim*(1-C)*(1-L)*(1-M)*(1-A),F=1-G,k=t.stance||0,X=(t.land||0)*_,j=v*this.move*(1-.88*G)*(1-.35*k),Z=jt(n*2.38)*v*(1-.85*G),Q=i.stride||0,ut=j*fe(Q*2),W=j*jt(Q),O=Math.min(.085,Math.max(-.085,i.swayX||0))*v*F,H=Math.min(.085,Math.max(-.085,i.swayY||0))*v*F,q=[-.376,-.408,-.445,-.453][f],nt=f===0?.011:.054,it=this.camera.fov,mt=Math.min(1,this.camera.aspect/.92),bt=Math.min(1.25,Math.max(.65,Math.tan(it*qn/360)/Math.tan(74*qn/360))),U=1-.81*M-.5*A,et=[.097,.143,.152,.157][f]*mt*bt*U*F+.009*W+.002*Z+.47*O-L*.043+.009*L*W-C*.017+.018*M*S+A*b*.023+N*.015+z*.002,tt=-Tn((f===0?.235:.254)*bt,p.sight,G)+.006*ut+.0025*Z+.27*H+k*.015*F-L*.034+.016*L*ut-.04*X-C*.39+(.055+.017*I)*A+.107*M+z*.012-.006*N,lt=q+nt*G+.036*L-.011*ut+z*.035+.014*M+.014*A-C*.026,xt=-.035*F+.055*L*ut+.25*L-.024*X+.012*ut+.004*Z-.49*H+z*(f===0?.114:.082)+A*(.283+.102*b*fe(y)+.058*E*I)+M*(.177+.122*fe(T*5.72))+C*.68+N*.039,dt=.147*F+L*.51+W*.027+Z*.003+.57*O+A*(.64+.13*b*jt(y)*E-.06*I)+M*(.6+.55*S)+C*.21+N*.015,gt=-.024*F+.015*W-.4*L+.17*N-.035*k*F+.045*L*ut+A*(-.59+.182*b*jt(y)*E)+M*(-.41+.16*fe(T*5.74))-.49*C-z*.015;c.position.set(et,tt,lt),c.rotation.set(xt,dt,gt,"YXZ");let Dt=x.cell;Dt.rotation.set(.073*jt(2*y)*A,b*.12*A*jt(2*y),-.13*A*jt(y)),Dt.position.set(.003*jt(2*y)*A,-.014*A*(1+.3*fe(2*y)),0);let Ft=b<0?cs(g,.12,.37,.61,.84):cs(g,.08,.29,.66,.89)*(1-.33*cs(g,.32,.41,.45,.6)),B=f===0?-.056:f===1?-.015:-.004;this.leftTarget.set(f===0?.006:.004,B,p.hand),this.leftTarget.x-=Ft*(.025+.015*b),this.leftTarget.y-=Ft*(f===0?.016:.057),this.leftTarget.z+=Ft*(f===0?-.031:-.134-p.hand),this.leftTarget.y-=M*.006,f===0&&(this.leftTarget.y-=M*.182,this.leftTarget.z-=M*.081,this.leftTarget.x-=M*.066),w||C>.87?d.position.copy(this.leftTarget):d.position.lerp(this.leftTarget,1-Math.exp(-e*38)),d.rotation.set((f===0?-.25:-.06)+Ft*.17,Ft*.1-.017,Ft*.43+(f===0?-.22+.63*M:0),"YXZ"),u.position.set(0,0,0),u.rotation.set(0,0,0),this.elbowL.set(-.204+et*.16,-.343-.061*C,-.025),this.elbowR.set(.261+et*.21,-.348-.092*C,.04),lg(h,u,this.wristR,c,this.elbowR,.21+gt*.6),lg(l,d,this.wristL,c,this.elbowL,-.5+gt*.65),this.glint.visible=!o.safe&&!o.reduced&&t.kick>.61,this.glint.visible&&(this.glint.position.copy(r[f].tip),this.glint.position.z-=.021,this.glint.scale.set(.61,.61,1.6).multiplyScalar(Rr((t.kick-.61)*3)),this.glint.rotation.z=n*32)}dispose(){this.group.removeFromParent(),this.glint.geometry.dispose(),this.glint.material.dispose()}};var gu=6513761,Br=4605765,pn=3488059,Re=1842977,En=5197897,Fs=7631721,Ct="cloth",Ds="marker",Ns=16777215;function AS(s,t){s.section(0),s.loft(Ct,gu,[[-.072,.273,.22],[.04,.315,.224],[.06,.305,.215,0,0,.6],[.138,.284,.214],[.175,.322,.23],[.318,.356,.234],[.44,.433,.23],[.478,.404,.21],[.526,.221,.177]],.81,10,!1,.063),s.oval(Ct,Re,0,.553,0,.166,.185,.164),s.loft(Ct,En,[[.461,.229,.218],[.505,.24,.227],[.528,.235,.214],[.546,.211,.204]],.9),s.loft(Ct,pn,[[.126,.296,.251],[.154,.329,.278],[.353,.371,.286],[.401,.337,.275],[.44,.286,.244]],.55),s.loft(Ct,Re,[[.025,.344,.258],[.089,.352,.264]],.59),s.box(Ct,Fs,0,.055,-.137,.079,.046,.015),s.box(Ct,Re,0,.055,-.148,.04,.022,.01),s.loft(Ct,pn,[[.139,.208,.106,0,.163],[.2,.276,.14,0,.16],[.428,.246,.139,0,.146],[.46,.205,.11,0,.147]],.46),s.box(Ct,Re,0,.371,.217,.213,.106,.023),s.box(Ds,Ns,0,.37,.231,.176,.065,.005),s.box(Ct,Re,0,.392,-.133,.149,.065,.027),s.box(Ds,Ns,0,.393,-.15,.112,.036,.013);for(let e of[-1,1])if(s.loft(Ct,En,[[.341,.062,.047,e*.123,-.131],[.45,.057,.079,e*.129,-.108],[.487,.063,.137,e*.128,-.059],[.499,.065,.21,e*.124,.01],[.517,.061,.133,e*.124,.034]],.46),s.box(Ct,Re,e*.13,.391,-.155,.065,.073,.021),s.box(Ct,Fs,e*.13,.399,-.168,.061,.014,.009),s.box(Ct,Re,e*.165,.044,.058,.083,.121,.088,0,0,-e*.37),t){s.box(Ct,En,e*.18,.084,.063,.081,.041,.082,0,0,-e*.37),s.box(Ct,En,e*.15,.342,.183,.039,.142,.057),s.box(Ct,Fs,e*.143,.357,.213,.031,.015,.011),s.box(Ct,Fs,e*.084,.04,-.128,.014,.078,.015),s.box(Ct,pn,e*.012,.37,.236,.014,.056,.006,0,0,0,-e*.49),s.box(Ct,pn,e*.009,.392,-.158,.011,.034,.004,0,0,0,e*.49);for(let n=0;n<4;n++)s.box(Ct,En,e*.159,.173+.039*n,.02,.03,.018,.185)}if(t){for(let e=-1;e<=1;e++){s.box(Ct,Re,e*.086,.237,-.166,.081,.17,.077),s.box(Ct,En,e*.086,.221,-.172,.08,.123,.072),s.box(Ct,Br,e*.086,.282,-.185,.078,.069,.069,0,.026),s.box(Ct,pn,e*.086,.242,-.219,.024,.052,.01),s.cyl(Ct,Fs,e*.086,.229,-.227,.007,.009,$t),s.box(Ct,En,e*.071,.243,.216,.065,.142,.063);for(let n=0;n<3;n++)s.box(Ct,pn,e*.071,.19+n*.039,.253,.059,.011,.012)}s.tube(Ct,Re,[[-.134,.255,.172],[-.187,.357,.129],[-.176,.472,.084],[-.157,.529,.007],[-.143,.508,-.068],[-.139,.385,-.18]],.012,6,2),s.box(Ct,Re,-.171,.303,.16,.059,.138,.072),s.cyl(Ct,Re,-.178,.41,.171,.005,.14),s.cyl(Ct,Fs,-.178,.484,.171,.006,.029)}}function ES(s,t){s.section(1),s.loft(Ct,Re,[[-.168,.114,.12,0,-.015],[-.134,.156,.187,0,-.024],[-.091,.191,.225,0,-.011],[.03,.207,.248],[.107,.162,.201]],.89),s.loft(Ct,pn,[[-.153,.104,.089,0,-.091],[-.119,.142,.137,0,-.084],[-.064,.18,.15,0,-.084],[-.012,.194,.127,0,-.078]],.59),s.oval(Ct,Re,0,-.007,-.076,.246,.14,.165),s.loft("glass",4740185,[[-.056,.14,.081,0,-.095],[-.026,.213,.124,0,-.103],[.013,.213,.131,0,-.1],[.038,.188,.122,0,-.1]],.74),s.loft(Ct,En,[[-.055,.218,.083,0,.093],[.01,.272,.215,0,.033],[.043,.271,.313,0,0],[.09,.25,.29],[.132,.194,.244],[.15,.111,.141]],.83),s.loft(Ct,Re,[[.027,.253,.269,0,-.024],[.04,.278,.332,0,-.003],[.057,.277,.316]],.77),s.box(Ds,Ns,0,.076,.152,.119,.026,.017),s.box(Ct,pn,0,.079,-.145,.07,.065,.025,0,.32),s.box(Ds,Ns,0,.08,-.16,.043,.014,.007,0,.32);for(let e of[-1,1])if(s.oval(Ct,Re,e*.113,-.03,.006,.055,.126,.105),s.oval(Ct,En,e*.129,-.025,.008,.046,.109,.089),s.box(Ds,Ns,e*.15,-.027,.011,.007,.022,.05),!!t){s.oval(Ct,pn,e*.068,-.082,-.122,.046,.086,.043,0,0,e*.27);for(let n=0;n<4;n++)s.box(Ct,Re,e*.042,-.068-.013*n,-.158+n*.001,.029,.007,.014,0,0,e*.134);s.tube(Ct,Re,[[e*.127,-.037,.039],[e*.145,.015,.034],[e*.141,.065,.021],[e*.099,.104,-.085]],.008),s.box(Ct,pn,e*.123,.072,.019,.019,.042,.137,0,0,0,e*.15),s.box(Ct,En,e*.057,.155,.004,.029,.009,.118)}t&&s.tube(Ct,Re,[[.135,-.038,.034],[.119,-.085,-.05],[.087,-.121,-.13],[.024,-.124,-.173]],.007,6,2)}function CS(s,t,e,n){if(s.section(2+t),s.loft(Ct,gu,[[-.073,.108,.127],[0,.179,.191],[.116,.158,.164],[.213,.134,.158],[.294,.137,.136],[.333,.106,.114]],.85,10,!1,.087),s.loft(Ds,Ns,[[.084,.176,.185],[.148,.164,.183]],.88),s.oval(Ct,pn,e*.03,.012,0,.157,.163,.193),s.box(Ds,Ns,e*.108,.012,0,.01,.053,.081),n&&(s.oval(Ct,En,e*.064,.017,0,.105,.117,.163),s.box(Ds,Ns,e*.119,.012,0,.009,.044,.073),s.loft(Ct,Br,[[.177,.138,.15],[.191,.163,.169],[.205,.141,.161]],.86,8,!1,.08)),s.section(4+t),s.loft(Ct,Br,[[-.018,.109,.123],[.035,.143,.148],[.112,.133,.129],[.182,.109,.128],[.205,.117,.118],[.25,.102,.114],[.274,.088,.081]],.86,10,!1,.087),s.oval(Ct,pn,e*.028,.021,0,.121,.144,.132),s.loft(Ct,Re,[[.209,.127,.131],[.257,.114,.119],[.29,.105,.108]],.88),n&&(s.box(Ct,pn,e*.049,.247,.005,.037,.064,.074),s.box(Ct,Fs,e*.069,.254,.005,.008,.012,.063)),s.section(6+t),s.oval(Ct,pn,0,0,.009,.094,.105,.13),s.oval(Ct,Re,e*.017,.003,-.009,.091,.084,.11),n){s.oval(Ct,En,-e*.028,.032,.014,.038,.036,.095,.17);for(let i=0;i<4;i++)s.oval(Ct,Br,0,-.033+i*.022,-.042,.071,.028,.041)}}function RS(s,t,e,n){if(s.section(8+t),s.loft(Ct,gu,[[-.069,.147,.157],[.059,.167,.219],[.156,.182,.211],[.248,.173,.18],[.308,.149,.174],[.354,.16,.152],[.422,.14,.148],[.437,.127,.138]],.78,10,!1,.074),s.loft(Ct,Br,[[.143,.196,.22],[.177,.194,.22]],.85),s.box(Ct,En,e*.091,.189,0,.054,.17,.121),n&&(s.box(Ct,pn,e*.096,.142,0,.066,.07,.13),s.box(Ct,Re,e*.122,.206,0,.01,.085,.035),s.box(Ct,Fs,e*.13,.215,0,.009,.028,.03),s.loft(Ct,En,[[.288,.16,.171],[.297,.168,.179],[.31,.153,.171]],.83,8,!1,.068)),s.section(10+t),s.loft(Ct,gu,[[-.059,.136,.135],[.038,.157,.162],[.145,.153,.15],[.178,.134,.15],[.221,.141,.152],[.298,.132,.137],[.387,.103,.11]],.82,10,!1,.091),s.loft(Ct,Re,[[.051,.168,.179],[.087,.171,.179]],.8),s.oval(Ct,pn,0,.024,.074,.139,.173,.068),s.oval(Ct,En,0,.02,.091,.108,.129,.059),s.loft(Ct,Re,[[.249,.141,.147],[.268,.152,.163],[.304,.132,.153],[.42,.11,.143]],.77),s.section(12+t),s.loft(Ct,Re,[[-.088,.136,.276,0,-.057],[-.064,.14,.28,0,-.057],[-.043,.136,.275,0,-.057],[-.006,.135,.241,0,-.04],[.038,.12,.158],[.068,.117,.14]],.56),n){s.loft(Ct,Br,[[-.089,.138,.282,0,-.057],[-.065,.143,.287,0,-.057]],.59);for(let i=0;i<4;i++)s.box(Ct,Br,0,.012+i*.014,-.121+i*.012,.076,.009,.016,0,0,.21*(i%2?1:-1))}}function dg(s){let t=new _i(!0,!0);t.fitted=s,AS(t,s),ES(t,s);for(let e=0;e<2;e++)CS(t,e,e*2-1,s),RS(t,e,e*2-1,s);return t.geo()}function gg(){return[dg(!1),dg(!0)]}var Ec=he(),Dn=he(),Cc=he(),Ac=he(),xg=he(),Jf=he(),yg=he(),fg=new ie;function pg(s,t,e,n){let i=yg.copy(e).sub(t);s.scale.y=i.length()/n,i.normalize(),Jf.set(1,0,0).addScaledVector(i,-i.x).normalize(),fg.makeBasis(Jf,i,xg.crossVectors(Jf,i)),s.position.copy(t),s.quaternion.setFromRotationMatrix(fg)}function mg(s,t,e,n){let i=xg.copy(Dn).sub(Ec),r=vi(.001,i.length());i.divideScalar(r);let o=Cr(r,(r*r+e*e-n*n)/(2*r)),a=hu(vi(1e-4,e*e-o*o));Cc.addScaledVector(i,-Cc.dot(i)).normalize(),Ac.copy(Ec).addScaledVector(i,o).addScaledVector(Cc,a),Ac.y=vi(.091,Ac.y),pg(s,Ec,Ac,e),pg(t,Ac,Dn,n)}var xu=class{constructor(t,e,n,i){this.geos=e;let r=this.root=new Ue,o=this.bones=Array.from({length:14},()=>new uo),a=this.skeleton=new wa(o,o.map(()=>new ie));r.add(...o),this.parts={};for(let[l,h]of Object.entries(e[1])){let d=this.parts[l]=new ba(h,i[l]);d.bind(a,new ie),d.boundingSphere=new Qn(he(0,.91,0),1.32),d.castShadow=d.receiveShadow=l==="cloth",r.add(d)}let c=this.mount=new Ue;this.models=n.map(l=>Vi(l.low,i)),c.add(...this.models),r.add(c),t.add(r),this.phase=0,this.weight=0,this.forward=1,this.slide=0,this.refresh=0}update(t,e,n,i,r,o){let{root:a,bones:c,mount:l,models:h,parts:d}=this,u=t.dead&&t.deathAge||0;a.visible=u<1.52;let f=t!==this.actor||this.lastDead!==t.dead||this.weapon!==t.weapon||d.marker.material!==o;if(this.actor=t,this.lastDead=t.dead,this.weapon=t.weapon,!a.visible)return;let p=r.distanceToSquared(t),x=i.geometry??2,g=p<[6,10,17,27][x]**2,m=p<484&&x>0,v=this.geos[+g];d.marker.material=o;for(let q in d)d[q].geometry=v[q];d.cloth.castShadow=m;for(let q=0;q<h.length;q++)h[q].visible=q===t.weapon;a.position.set(t.x,t.y,t.z);let _=t.id%2?1:-1,w=Ho(u/.58),A=Ho(u/.32),y=Ho((u-1.27)/.25);a.rotation.set(0,t.yaw,0),a.scale.setScalar(1-y*.997);let b=Math.hypot(t.vx,t.vz),M=t.vx*fe(t.yaw)-t.vz*jt(t.yaw),T=-(t.vx*jt(t.yaw)+t.vz*fe(t.yaw));this.weight=si(this.weight,t.grounded?Rr(b/3.4):0,13,e),b>.1&&(this.forward=si(this.forward,T/b,12,e),this.slide=si(this.slide,M/b,12,e)),this.phase+=e*(b*1.58+5.1)*this.weight,this.refresh-=e;let S=i.animation??2;if(this.refresh>0&&!f&&!g&&!t.dead&&t.kick<.3)return this.syncBones();this.refresh=g?0:1/[10,18,35,120][S];let E=t.grounded?0:1,I=this.weight*(1-A),C=t.stance,z=t.sprint,N=jt(this.phase),L=(.038*Er(N)-.02)*I-.056*t.land+.004*jt(3.8*n+t.id),G=z*.168+C*.17+.11,F=c[0],k=c[1],X=1.56*w*_,j=Tn(t.eye-.681+L,.43,A),Z=t.hurt*.066*_-.063*this.slide*I;F.position.set(.014*N*I,0,0),F.position.y=Tn(j,.211,w),F.rotation.set(-G+A*.22,-.23+N*I*.059,Z+X,"ZXY"),k.position.set(0,.664,-.043).applyQuaternion(F.quaternion).add(F.position),k.rotation.set(t.pitch*.88-.06+t.hurt*.126,0,Z+X,"ZXY");let Q=cs(t.reload,0,.21,.75,1),ut=jt(qn*t.swap),W=Cr(.86,vi(-.86,t.pitch)),O=.082*t.aim-.043*z-.06*ut,H=(t.weapon===0?.435:.339)-.043*t.kick-.039*Q;l.position.set(.089,.489+O+H*jt(W),-H*fe(W)+Q*.06),l.position.applyAxisAngle(yg.set(0,0,1),X).add(F.position),l.position.z-=G*.42,l.position.y=vi(.149,l.position.y),l.rotation.set(W+.101*t.kick-.23*z+.17*Q-.71*ut-.35*w,.032+.35*Q+.164*z,.054-.44*Q-.21*ut+X,"ZXY");for(let q=0;q<2;q++){let nt=q*2-1,it=c[6+q],mt=c[12+q];Ec.set(nt*.189,.431,0).applyQuaternion(F.quaternion).add(F.position),q?Dn.set(.019,-.019,.044):Dn.set(-.038,-.033-.087*Q,Tn(Ls[t.weapon].hand,-.121,Q)),Dn.applyQuaternion(l.quaternion).add(l.position),Cc.set(nt*.76,-1,.43).applyQuaternion(F.quaternion),mg(c[2+q],c[4+q],.305,.28),it.position.copy(Dn),it.quaternion.copy(l.quaternion),Ec.set(nt*.093,0,0).applyQuaternion(F.quaternion).add(F.position);let bt=nt*fe(this.phase)*I,U=vi(0,nt*N)*I,ot=.28+z*.093-C*.095;Dn.set(nt*(.129+.053*C)+bt*this.slide*ot*.72+.024*C,.09+U*(.107+.09*z)+E*(.107+.067*nt),-bt*this.forward*ot+.091*nt+.074*C+.35*A),w>0&&(Dn.x=Tn(Dn.x,_*(.59-.104*nt),w),Dn.y=Tn(Dn.y,.113+.131*(1+_*nt)*.5,w),Dn.z=Tn(Dn.z,.343+.166*nt,w)),Cc.set(nt*(.13+.44*C),w*.13,-1),mg(c[8+q],c[10+q],.421,.407),mt.position.copy(Dn),mt.rotation.set(-U*.38-.27*A,-nt*.145,X-nt*.026)}this.syncBones()}syncBones(){this.root.updateMatrixWorld(!0),this.skeleton.update()}dispose(){this.skeleton.dispose(),this.root.removeFromParent()}};var IS=new Je;function PS(s,t,e){let n=t.x-e.x,i=t.y+.9-e.y,r=t.z-e.z;if(n*n+r*r<144||!s.space)return!1;let o=Math.hypot(n,i,r),c=s.space.cast(e.x,e.y,e.z,n/o,i/o,r/o,o).box;if(!c||c.dynamic||c.breakable||c.mat==="glass"||c.slope||c.hy<1.2)return!1;let l=c.hx<c.hz,h=l?(c.x-e.x)/n:(c.z-e.z)/r;if(h<=.035||h>=.95||!Number.isFinite(h)||Math.abs(e.y+i*h-c.y)+h*1.2>=c.hy)return!1;let d=1.5*h*o/Math.max(.01,Math.abs(l?n:r));return l?Math.abs(e.z+r*h-c.z)+d<c.hz:Math.abs(e.x+n*h-c.x)+d<c.hx}var yu=class{constructor(t,e){this.scene=t,this.camera=e;let n=this.mats=Y1(),i=ig();i&&(n.print=i),this.lib=sg(),this.hands=ug(),this.bodies=gg(),this.rig=new mu(e,this.lib,n,this.hands),this.view=this.rig.group,this.view.visible=!1,this.view.traverse(r=>{r.isMesh&&(r.receiveShadow=!0,r.frustumCulled=!1,r.layers.set(1))}),this.bots=[],this.bands=[n.marker.clone(),n.marker.clone()]}update(t,e,n={},i={}){let{rig:r,lib:o,bots:a,camera:c,bands:l}=this,h=!!n.teamColors;if(this.alt!==h){this.alt=h;let u=h?[4629503,16773673]:[6090239,16751396];l.forEach((f,p)=>{f.color.setHex(u[p]),f.emissive.copy(f.color).multiplyScalar(h?.59:.24)})}this.player=t?.player,this.player?r.update(t.player,e,t.time,i,o,n,t.weapons?.[t.player.weapon]?.capacity):this.view.visible=!1;let d=t?.actors.length-1||0;for(let u=0;u<d;u++){let f=a[u]??(a[u]=new xu(this.scene,this.bodies,o,this.mats)),p=t.actors[u+1];if(PS(t,p,c.position)){f.root.visible=!1,f.actor=null;continue}f.update(p,e,t.time,n,c.position,l[p.team===0?0:1])}for(let u=Math.max(0,d);u<a.length;u++)a[u].actor=null,a[u].root.visible=!1}muzzle(t,e=he()){let n=t===this.player?this.rig.holder:this.bots.find(i=>i.actor===t)?.mount;return n?(n.updateWorldMatrix(!0,!1),e.copy(this.lib[t.weapon].tip).applyMatrix4(n.matrixWorld)):(e.set(0,0,-.62).applyEuler(IS.set(t.pitch,t.yaw,0,"YXZ")),e.x+=t.x,e.y+=t.y+t.eye-.14,e.z+=t.z,e)}dispose(){this.rig.dispose();for(let n of this.bots)n.dispose();this.bots.length=0;let t=new Set;for(let n of[...Object.values(this.mats),...this.bands]){for(let i of Object.values(n))i?.isTexture&&t.add(i);n.dispose()}for(let n of t)n.dispose();let e=n=>Object.values(n).forEach(i=>i.dispose());for(let n of Object.values(this.hands))e(n);for(let n of this.bodies)e(n);for(let{high:n,cell:i,low:r}of this.lib)e(n),e(i),e(r)}};var{sin:LS,min:Or,max:ep,abs:Wo,random:rn,floor:np}=Math,oi=()=>rn()*2-1,vg=s=>Or(ep(s,0),1),qo=new V(0,0,1),Qf=new V(0,1,0),$e=new V,Cn=new V,Si=new cn,Bs=new We,_u=new Xt,zs=class{constructor(t,e,n,i,r){let o=this.mesh=new Ma(e,n,i);o.name=r,o.frustumCulled=!1,o.visible=!1,o.count=0,o.instanceMatrix.setUsage(Ja),o.setColorAt(0,_u.set(16777215)),o.instanceColor.setUsage(Ja),this.tint=new Js(new Float32Array(i*2),2).setUsage(Ja),e.setAttribute("params",this.tint),this.slots=Array.from({length:i},()=>({p:new V,v:new V,color:new Xt,age:0,life:0,rot:new cn,link:null})),this.n=0,this.i=0,this.limit=i,t.add(o)}next(){this.i>=this.limit&&(this.i=0);let t=this.slots[this.i++];return t.age=0,t.roll=rn()*6.28,t.turn=oi()*12,t.link=null,t.v.set(0,0,0),t}cap(t){let e=Or(t,this.slots.length);for(let n=e;n<this.limit;n++)this.slots[n].life=0,this.slots[n].link=null;this.limit=e}draw(t,e,n=1,i=0){let r=this.mesh;r.setMatrixAt(this.n,t),r.setColorAt(this.n,e),this.tint.setXY(this.n++,n,i)}flush(){let t=this.mesh,e=this.n;t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,this.tint.needsUpdate=!0),this.n=0}reset(){this.n=this.i=0,this.cap(0),this.flush()}dispose(){let t=this.mesh;t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose()}},FS=`
 attribute vec2 params;
 varying vec3 pos, shade;
 varying vec2 state;
 void main(){
  pos=position;
  state=params;
  shade=instanceColor;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }
`,DS=`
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
`,vu=(s,t={})=>new yn({vertexShader:FS,fragmentShader:DS+s,...t}),NS=`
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
 }`,_g=`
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
 }`,zS=`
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
 }`,bg=16494936,tp=3794431,Ur={metal:[10858171,7433829,.14],wood:[13478009,11833702,.17],dirt:[10519909,12428672,.25],glass:[13497855,13230312,.1],tiles:[15196893,13685209,.14],concrete:[11905951,12236721,.19],plaster:[14209725,13354167,.2]};function BS(){let s=new er(1),t=s.attributes.position,e=[];for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n);t.setXYZ(n,i+.18*r-.12*o,.64*r+.14*i,1.32*o+.1*r);let a=[.7,.43,1,.69,.81,.61,.5,.97][np(n/3)];e.push(a,a,a)}return s.setAttribute("color",new Zt(e,3)),s}function Rc(s,t,e,n=e,i=e){return Bs.position.copy(s),Bs.quaternion.copy(t),Bs.scale.set(e,n,i),Bs.updateMatrix(),Bs.matrix}var US=[0,36,112,256],OS=[0,24,64,128],kS=[0,18,40,64],bu=class{constructor(t){let e=this.root=new Ue;e.name="Arena feedback",t.add(e);let n={transparent:!0,depthWrite:!1};this.marks=new zs(e,new Vn,vu(NS,{...n,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),256,"Surface chips"),this.dust=new zs(e,new Vn,vu(_g,n),128,"Contact dust"),this.light=new zs(e,new Vn,vu(_g,{...n,blending:Wa}),64,"Transient glow"),this.chips=new zs(e,BS(),new On({vertexColors:!0}),240,"Fragments"),this.targets=new zs(e,new nr(1,40,24),vu(zS),64,"Timing beacons"),this.frame=new zs(e,new za(1.028,.041,7,44),new vn({roughness:.36,metalness:.6}),64,"Sensor rings"),this.all=[this.marks,this.dust,this.light,this.chips,this.targets,this.frame],this.marks.mesh.renderOrder=1,this.dust.mesh.renderOrder=2,this.light.mesh.renderOrder=3}budget(t){let e=t.particles??2;this.chips.cap(e?np(t.debris??90):0),this.dust.cap(OS[e]),this.light.cap(kS[e]),this.marks.cap(US[t.decals??2])}mark(t,e){if(!this.marks.limit||t.glass)return;let n=t.surface,i=e[2]*(.67+.48*rn());if(Cn.set(t.nx,t.ny,t.nz),$e.copy(t).addScaledVector(Cn,.002),n){$e.sub(n),t.prop&&(Si.copy(n.body.quaternion).invert(),$e.applyQuaternion(Si),Cn.applyQuaternion(Si));let o=n.base||n;Wo(Cn.x)<.999&&(i=Or(i,(o.hx-Wo($e.x))*2.1)),Wo(Cn.y)<.999&&(i=Or(i,(o.hy-Wo($e.y))*2.1)),Wo(Cn.z)<.999&&(i=Or(i,(o.hz-Wo($e.z))*2.1)),t.prop||$e.add(n)}if(i<.028)return;let r=this.marks.next();r.link=t.prop&&n?n.body:null,r.life=1/0,r.p.copy($e),r.color.set(e[0]),r.rot.setFromUnitVectors(qo,Cn).multiply(Si.setFromAxisAngle(qo,r.roll)),r.width=i}haze(t,e,n,i,r,o){if(this.dust.limit)for(let a=0;a<n;a++){let c=this.dust.next();c.p.copy(t).addScaledVector(e,.035),c.v.set(oi()*.28,.18+oi()*.24,oi()*.28).addScaledVector(e,.22+.6*rn()),c.width=r*(.71+.66*rn()),c.life=.39+rn()*.5,c.turn*=.12,c.color.set(i).multiplyScalar(.58+.31*rn()),c.strength=o}}glow(t,e,n,i,r,o=1){if(!this.light.limit)return;let a=this.light.next();a.p.copy(t),a.life=n,a.width=e,a.kind=o,a.color.set(i).multiplyScalar(r)}fragments(t,e,n,i,r,o,a){if(!this.chips.limit)return;let c=i==="glass",l=i==="metal"||i==="energy",h=i==="wood";for(let d=0;d<n;d++){let u=this.chips.next();u.p.copy(t).addScaledVector(e,.025),c&&a&&d%2===0&&u.p.set(a.x+oi()*a.hx,a.y+oi()*a.hy,a.z+oi()*a.hz),u.v.set(oi(),oi()+.33,oi()).addScaledVector(e,.75+rn()).normalize(),u.v.multiplyScalar((l?5.5:c?2.6:3.3)*(.25+.83*rn())),u.color.set(l&&i==="metal"?d%2?16751411:16768134:r),u.color.multiplyScalar(l?o?1:2.5+rn()*4:.56+.77*rn()),u.width=(l?.006:c?.045:h?.014:.024)*(.5+.92*rn()),u.length=l?5+rn()*5:h?1.4+rn()*2:1.11,u.flat=c?.13:.72,u.life=l?.16+.18*rn():.49+.68*rn(),u.spinX=oi()*11,u.spinY=oi()*7,u.bounces=0,u.rot.setFromUnitVectors(qo,Cn.copy(u.v).normalize()),u.spark=l}}event(t,e,n,i){if(this.budget(n),t.type==="impact"){let l=Ur[t.mat]||Ur.concrete;this.mark(t,l)}if(!this.dust.limit)return;let r=(t.x-e.player.x)**2+(t.z-e.player.z)**2;if(r>45**2)return;let o=(r>16**2?.51:1)*(n.particles??2),a=l=>ep(1,np(l*o)),c=n.safe||n.reduced;if(t.type==="shot"){if(!i||c)return;let l=t.actor===e.player,h=(l?.15:.34)*(.85+.32*rn())*(1-.47*t.actor.aim);$e.copy(i),$e.x+=t.dx*.05,$e.y+=t.dy*.05,$e.z+=t.dz*.05,this.glow($e,h,.071,16760952,l?.94:1.7)}else if(t.type==="impact"){let l=Ur[t.mat]||Ur.concrete,h=new V(t.nx,t.ny,t.nz),d=t.mat==="metal";this.haze(t,h,a(t.glass?1.4:.82),l[1],t.glass?.83:d?.22:.55,d?.23:.49),this.fragments(t,h,a(t.glass?12:d?4:3.1),t.mat,l[0],c,t.surface),d&&!c&&this.glow($e.copy(t).addScaledVector(h,.034),.26,.11,16757849,.82)}else if(t.type==="hit"&&t.victim!==e.player){let l=new V().subVectors(t.actor,t);l.y+=t.actor.eye,l.normalize();let h=t.shield?tp:16767381;this.fragments(t,l,a(t.broke?6:2),"energy",h,c),t.shield&&this.glow(t,t.broke?.91:.45,.17,h,c?.38:1.24,2)}else if(t.type==="target"){let l=t.bonus?bg:tp;this.fragments(t,Qf,a(6),"energy",l,c),this.glow(t,1.48,.24,l,c?.48:1.81,2)}else t.type==="collision"&&t.speed>2.7?this.haze(t,Qf,a(.56),(Ur[t.mat]||Ur.concrete)[1],.41,.29):t.type==="land"&&t.mat==="dirt"&&this.haze(t,Qf,a(.95),Ur.dirt[1],.47,.31)}drawMarks(){let t=this.marks;for(let e=0;e<t.limit;e++){let n=t.slots[e];if(n.life)if(n.link){let i=n.link;$e.copy(n.p).applyQuaternion(i.quaternion).add(i.position),Si.copy(i.quaternion).multiply(n.rot),t.draw(Rc($e,Si,n.width),n.color)}else t.draw(Rc(n.p,n.rot,n.width),n.color)}t.flush()}particles(t,e,n,i){let r=e===this.chips,o=e===this.light;for(let a=0;a<e.limit;a++){let c=e.slots[a];if(c.age>=c.life)continue;let l=c.age/c.life;if(c.age+=n,r){let h=c.width*vg(4*(1-l));if(c.bounces<2){c.v.y-=9.81*n;let d=c.v.length(),u=d*n;Cn.copy(c.v).normalize();let f=c.p,p=t.space.cast(f.x,f.y,f.z,Cn.x,Cn.y,Cn.z,u+h);p.box?($e.set(p.nx,p.ny,p.nz),f.addScaledVector(Cn,ep(0,p.distance-h)).addScaledVector($e,.002),c.v.reflect($e).multiplyScalar(.38),c.bounces++,c.spark&&(c.life=Or(c.life,c.age+.031))):f.addScaledVector(c.v,n)}c.spark?c.rot.setFromUnitVectors(qo,Cn.copy(c.v).normalize()):c.bounces<2&&c.rot.setFromEuler(Bs.rotation.set(c.spinX*c.age,c.roll+c.spinY*c.age,c.turn*c.age)),e.draw(Rc(c.p,c.rot,h,h*c.flat,h*c.length),c.color)}else{c.p.addScaledVector(c.v,n),Si.copy(i.quaternion),Bs.quaternion.setFromAxisAngle(qo,c.roll+c.turn*c.age),Si.multiply(Bs.quaternion);let h=o?(1-l)**1.85:c.strength*(1-l),d=c.width*(o?c.kind===2?.41+.76*l:1+.29*l:.25+l);e.draw(Rc(c.p,Si,d),c.color,h,o?c.kind:0)}}e.flush()}drawTargets(t,e,n){let i=this.targets,r=this.frame,o=t.time;t!==this.last&&(this.last=t,this.lastActive=new Float32Array(t.targets.length));for(let a of t.targets){if(!a.active){this.lastActive[a.id]=o;continue}let c=vg((o-this.lastActive[a.id])*9),l=a.radius*(.3+.7*c*c*(3-2*c)),h=Cn.subVectors(e.position,a).normalize();Si.setFromUnitVectors(qo,h);let d=Rc(a,Si,l),u=n.safe?1:1.18+.18*LS(4*o+a.id);_u.set(a.bonus?bg:tp),i.draw(d,_u,u,+a.bonus),r.draw(d,_u.set(a.bonus?16761966:8884888))}i.flush(),r.flush()}update(t,e,n,i){if(!t){this.last&&this.reset();return}this.budget(n),e=Or(e,.09),this.drawMarks();for(let r of[this.chips,this.light,this.dust])this.particles(t,r,e,i);this.drawTargets(t,i,n)}reset(){for(let t of this.all)t.reset();this.last=null}dispose(){this.reset();for(let t of this.all)t.dispose();this.root.removeFromParent()}};var VS={0:"jump",1:"crouch",2:"reload",3:"inspect",4:"prev",5:"next",6:"aim",7:"shoot",8:"score",9:"pause",10:"sprint"},Xo=s=>({Mouse0:"LMB",Mouse1:"MMB",Mouse2:"RMB",WheelUp:"Wheel \u2191",WheelDown:"Wheel \u2193"})[s]||s.replace(/^Key|^Digit/,"").replace("Control","Ctrl").replace(/(Right|Left)$/," $1"),wu=class{constructor(t,e,n){this.app=n,this.canvas=t,this.s=e,this.slot=2,this.pressedPad=[],this.reset();let i=(o,a,c,l)=>o.addEventListener(a,c,l),r=(o,a,c)=>{if(this.binding){if(o.preventDefault(),!a||o.repeat)return;if(c!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(c)){let h=e.bind,d=Object.keys(Ai).find(u=>h[u]===c);d&&(h[d]=h[this.binding]),h[this.binding]=c}this.binding=null,n.bound();return}if(!n.playing){a&&c==="Escape"&&!o.repeat&&n.escape();return}if((o.ctrlKey&&["KeyR","KeyW","KeyT","KeyF","KeyS"].includes(c)||!o.metaKey)&&o.preventDefault(),o.repeat)return;if(c==="Escape"&&a){n.pause();return}let l=Object.keys(Ai).find(h=>e.bind[h]===c);l&&this.set(l,a,c)};for(let o of["keydown","keyup"])i(window,o,a=>r(a,o==="keydown",a.code));for(let o of["mousedown","mouseup"])i(window,o,a=>r(a,o==="mousedown","Mouse"+a.button));i(window,"wheel",o=>{if(!o.deltaY)return;let a=o.deltaY>0?"WheelDown":"WheelUp";r(o,!0,a),r(o,!1,a)},{passive:!1}),i(window,"contextmenu",o=>o.preventDefault()),i(window,"mousemove",o=>{!n.playing||!this.fallback&&document.pointerLockElement!==t||this.turn(o.movementX,o.movementY)}),i(t,"click",()=>{n.playing&&this.fallback&&this.lock()}),i(document,"pointerlockchange",()=>{document.pointerLockElement===t?(this.fallback=!1,n.playing||this.release()):n.playing&&!this.fallback&&n.pause()}),i(document,"pointerlockerror",()=>{this.fallback=!0}),i(document,"visibilitychange",()=>{document.hidden&&n.pause(),n.audio.sync()}),i(window,"blur",()=>n.pause())}lock(){if(this.fallback=!1,!this.canvas.requestPointerLock){this.fallback=!0;return}try{this.canvas.requestPointerLock()?.catch(()=>{this.fallback=!0})}catch{this.fallback=!0}}release(){this.reset(),document.pointerLockElement===this.canvas&&document.exitPointerLock()}reset(){this.down={},this.tap={},this.run=this.duck=!1,this.x=this.y=0}sync(t){this.yaw=t.yaw,this.pitch=t.pitch,this.slot=t.weapon}turn(t,e){let n=this.s,i=22e-6*(1-(this.app.game?.player.aim||0)*.37);this.yaw-=t*i*n.xSens,this.pitch=Math.max(-1.48,Math.min(1.48,this.pitch-e*i*n.ySens*(n.invert?-1:1)))}set(t,e,n){var r;if(!this.app.playing)return;let i=(r=this.down)[t]??(r[t]=new Set);if(!e){i.delete(n);return}i.has(n)||(i.add(n),this.tap[t]=!0,t==="pause"&&this.app.pause(),t==="next"&&(this.slot=(this.slot+1)%4),t==="prev"&&(this.slot=(this.slot+3)%4),t.startsWith("slot")&&(this.slot=+t[4]-1),t==="sprint"&&(this.run=!this.run),t==="crouch"&&(this.duck=!this.duck))}pad(t){let e=navigator.getGamepads&&Array.from(navigator.getGamepads()).find(Boolean);if(!e&&!this.hasPad)return;this.hasPad=!!e;let n=this.s.padDead*.01,i=r=>Math.sign(r)*Math.max(0,Math.abs(r)-n)/(1-n);this.x=i(e?.axes[0]||0),this.y=i(e?.axes[1]||0),this.turn(i(e?.axes[2]||0)*t*1480,i(e?.axes[3]||0)*t*1230);for(let[r,o]of Object.entries(VS)){let a=e?.buttons[r]?.pressed||!1;a!==this.pressedPad[r]&&this.set(o,a,"Pad"+r),this.pressedPad[r]=a}}held(t){return!!this.down[t]?.size||!!this.tap[t]}input(){let t=i=>this.held(i),e=this.s,n={yaw:this.yaw,pitch:this.pitch,forward:t("forward")-t("back")-this.y,right:t("right")-t("left")+this.x,sprint:e.runToggle?this.run:t("sprint"),crouch:e.duckToggle?this.duck:t("crouch"),jump:t("jump"),shoot:t("shoot"),aim:t("aim"),reload:t("reload"),inspect:t("inspect"),slot:this.slot};return this.tap={},n}};var{min:wg,max:HS,random:Us,sin:ip,cos:Mu,hypot:GS}=Math,Mg=["equipment","footsteps","ambience","music","interface"],Sg={metal:[3020,628],glass:[6460,1810],wood:[1410,213],dirt:[835,88],tiles:[2460,364],concrete:[1920,124]},Su=class{constructor(t){this.s=t,this.play=!1,this.voices=0,this.timer=0,this.limit=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}if(!window.AudioContext)return;let t=this.ctx=new AudioContext({latencyHint:"interactive"});this.out=t.createGain();let e=this.compressor=t.createDynamicsCompressor();this.out.connect(e).connect(t.destination),this.bus={};for(let n of Mg)this.bus[n]=this.gain(0,this.out);this.music=new Audio("assets/score.mp3"),this.music.loop=!0,t.createMediaElementSource(this.music).connect(this.bus.music),this.music.play().catch(()=>{}),this.noise=this.buffer(2.5,()=>2*Us()-1),this.send=this.gain(.24),this.rooms=[1.9,.71,.34].map((n,i)=>{let r=t.createConvolver();r.buffer=this.buffer(n,(a,c)=>(2*Us()-1)*Math.pow(1-c,3.7)*(a<.016*t.sampleRate?0:1),2);let o=this.gain(i?0:1,this.out);return this.send.connect(r).connect(o),o});for(let n=0;n<3;n++){let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=[.75,.38,1][n];let r=t.createBiquadFilter();r.type=n===2?"bandpass":"lowpass",r.frequency.value=[192,54,1400][n],r.Q.value=[.7,5,1][n];let o=t.createStereoPanner();o.pan.value=[-.52,.16,.72][n];let a=this.gain([.18,.2,.017][n],o),c=t.createOscillator();c.frequency.value=.058+n*.09,c.connect(this.gain(a.gain.value*.45,a.gain)),c.start(),i.connect(r).connect(a),o.connect(this.bus.ambience),i.start(0,n*.3)}this.sync()}gain(t,e){let n=this.ctx.createGain();return n.gain.value=t,e&&n.connect(e),n}sync(t=this.play){if(this.play=t,!this.ctx)return;let e=this.ctx.currentTime,n=this.s;this.out.gain.setTargetAtTime(document.hidden?0:n.master*.01,e,.04),this.compressor.threshold.setTargetAtTime(n.compression?-22:-5,e,.03),this.compressor.ratio.setTargetAtTime(n.compression?5:2,e,.03);for(let i of Mg)this.bus[i].gain.setTargetAtTime(n[i]*.01*(i==="music"?t?0:.43:1),e,.12)}buffer(t,e,n=1){let i=this.ctx,r=i.createBuffer(n,Math.floor(i.sampleRate*t),i.sampleRate);for(let o=0;o<n;o++){let a=r.getChannelData(o);for(let c=0;c<a.length;c++)a[c]=e(c,c/a.length)}return r}listen(t,e){if(!this.ctx)return;let n=t.player,i=this.ctx.listener,r=n.x,o=n.y+n.eye,a=n.z;i.positionX?(i.positionX.value=r,i.positionY.value=o,i.positionZ.value=a,i.forwardX.value=-ip(n.yaw)*Mu(n.pitch),i.forwardY.value=ip(n.pitch),i.forwardZ.value=-Mu(n.yaw)*Mu(n.pitch)):(i.setPosition(r,o,a),i.setOrientation(-ip(n.yaw),0,-Mu(n.yaw),0,1,0)),this.limit=0;let c=t.map.room(r,o,a),l=c==="Track Hall"||c==="North Gallery"?0:c==="South Arcade"||c==="Storage"?1:2;this.room!==l&&(this.room=l,this.rooms.forEach((h,d)=>h.gain.setTargetAtTime(d===l?1:0,this.ctx.currentTime,.19))),(this.timer-=e)<0&&(this.timer=5+Us()*9,this.playEvent({type:"room",x:r+Us()*18-9,y:3,z:a+Us()*18-9},t))}click(){this.playEvent({type:"click"})}playEvent(t,e){let n=this.ctx;if(!n||n.state!=="running")return;let i=e?.player,r=t.type,o=!e||r==="end"||r==="target"||i===t.actor&&r!=="impact"||i===t.victim;if(r==="hit"&&!o||r==="kill"&&!o||!o&&r==="inspect"||!o&&(this.limit++>=9||this.voices>84))return;let a=r==="click"||r==="end"||r==="target"||r==="spawn"||r==="kill"||r==="hit",c=a?"interface":r==="step"||r==="jump"||r==="land"?"footsteps":r==="room"?"ambience":"equipment",l=this.bus[c],h=this.gain(1),d=n.currentTime,u=h;if(!o){let _=t.x-i.x,w=t.y-i.y-i.eye,A=t.z-i.z,y=GS(_,w,A)||.01;if(y>36||(r==="step"||r==="collision")&&y>18)return;let b=e.ray(i.x,i.y+i.eye,i.z,_/y,w/y,A/y,y)<y-.36,M=n.createBiquadFilter();M.frequency.value=b?640:HS(2300,15e3-y*350),M.Q.value=.6,h.gain.value=b?.29:.86;let T=n.createPanner();T.panningModel=this.s.hrtf?"HRTF":"equalpower",T.refDistance=2.7,T.rolloffFactor=1.18,T.setPosition(t.x,t.y,t.z),u=h.connect(M).connect(T)}u.connect(l),a||u.connect(this.gain(this.s[c]*.01,this.send));let f=.915+Us()*.17,p=(_,w,A,y,b,M=0,T=.002)=>{let S=d+M,E,I;_?(E=I=n.createOscillator(),E.type=_):(E=n.createBufferSource(),E.buffer=this.noise,I=n.createBiquadFilter(),I.type="lowpass",I.Q.value=.8,E.connect(I)),I.frequency.setValueAtTime(w*f,S),I.frequency.exponentialRampToValueAtTime(A*f,S+y);let C=this.gain(1e-5,h);C.gain.setValueAtTime(1e-5,S),C.gain.linearRampToValueAtTime(b,S+T),C.gain.exponentialRampToValueAtTime(1e-5,S+y),I.connect(C),E.start(S,_?0:Us()),E.stop(S+y+.01),this.voices++,E.onended=()=>{this.voices--,E.disconnect(),C.disconnect()}},x=(_=152,w=.17,A=0)=>p("sine",_,_*.45,.135,w,A),g=(_,w,A,y=0,b=.002)=>p(null,_,_*.31,w,A,y,b),[m,v]=Sg[t.mat]||Sg.concrete;switch(r){case"click":g(2680,.05,.11),x(570,.05);break;case"shot":{let _=[374,510,259,180][t.weapon];g(11400,.085,.58),g(2450,.38,.84,.005),p("triangle",_,43,.25,.44),p("sine",_*4.1,146,.092,.125),g(910,.68,.48,.038,.021),g(6500,.08,.155,.058);break}case"impact":case"collision":{let _=r==="collision"?wg(.35,.048*t.speed):.45;if(g(m*2,.14,_),p("sine",v,v*.88,t.mat==="metal"?.48:.155,.28*_),t.glass)for(let w=0;w<6;w++){let A=1780+Us()*3300;p("sine",A,A*.88,.34,.095,.034*w),g(8200,.19,.24,.052*w)}break}case"step":case"land":case"jump":{let _=r==="land"?1.15:r==="jump"?.45:wg(.88,.15+t.speed*.105);x(v*.24+89,.18*_),g(m,.19,.45*_,0,.006),g(1120,.29,.31*_,.046,.014),t.mat==="metal"&&p("sine",350,318,.42,.073*_);break}case"reload":case"swap":case"inspect":g(1600,.37,.28,0,.04),g(5780,.092,.19,.105),x(340,.1,.12),r==="reload"&&(p("sine",172,610,.63,.051,.28,.29),g(4010,.16,.26,.8),x(310,.15,.85));break;case"hit":{let _=t.victim===i;g(_?610:3230,.14,.26),p("sine",_?215:1050,_?52:820,.11,_?.27:.088),t.broke&&p("triangle",1900,124,.24,.125);break}case"target":case"kill":case"spawn":case"end":{let _=r==="kill"&&t.victim===i||r==="end"&&!t.result.won,w=r==="target"?580+t.combo*92:_?280:680;p("sine",w,_?84:w*1.5,.28,.13),g(1880,.32,.11),r==="end"&&p("sine",_?138:840,_?66:910,.86,.12,.21);break}case"room":p("sine",367,282,1.12,.08,0,.12),g(2700,.5,.21)}}};var re=s=>document.getElementById(s),WS={arrow:"M3 12h17m-7-7 7 7-7 7",back:"M21 12H4m7 7-7-7 7-7",rules:"M5 5h14l3 7-3 7H5l-3-7 3-7Z M7 12h5m-2.5-2.5v5 M15 13h.5m1.5-2h.5",controls:"M2 5h20v14H2zM5 9h.5M9 9h.5M13 9h.5M17 9h.5M5 12h.5M9 12h.5M13 12h.5M17 12h.5M8 15.3h8",visual:"M2 4h20v13H2zM12 17v3m-5 0h10",audio:"M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",stats:"M4 19V9m6 10V4m6 15v-7m5 7H2",exit:"M10 5H4v14h6m-1-7h12m-5 5 5-5-5-5",benchmark:"M4 18a10 10 0 1 1 16 0M12 14l5-6M4 13h2m12 0h2M12 6v1M6 8l1 1",close:"M5 5 19 19M19 5 5 19",full:"M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"},kr=s=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+WS[s]+'"/></svg>',Tu={rules:"Game modes",visual:"Graphics",controls:"Controls",audio:"Audio",benchmark:"Benchmark",stats:"Statistics"},Ic={ffa:"Free-for-all",team:"Team arena",target:"Target challenge"},qS={ffa:"Every player scores individually. Reach the score limit first or lead when time runs out.",team:"You are on the blue team. Your side has one more player. Tags score for the whole team.",target:"Hit moving orbs within 2.7 seconds of each other for up to 5\xD7 points. Gold orbs score double. Beat your goal before time runs out."},Tg={size:"Display",texture:"Materials",tracing:"Light and shadows",particles:"Effects and simulation",grain:"Camera processing",xSens:"Input",fov:"Body camera",reduced:"Accessibility"},XS={shoot:"Fire",aim:"Focus",reload:"Recharge",inspect:"Inspect",score:"Scoreboard",slot1:"Vela 9",slot2:"Kestrel",slot3:"Axis C",slot4:"Meridian",prev:"Previous",next:"Next"},Yo=(s,t)=>'<button class="primary" data-do="'+s+'">'+t+kr("arrow")+"</button>",Au=(s,t)=>'<button class="quiet" data-do="'+s+'">'+t+"</button>",Ag=(s,t,e)=>'<div class="segment">'+Object.entries(t).map(([n,i])=>"<button data-"+s+'="'+n+'" class="'+(String(e)===n?"selected":"")+'">'+i+"</button>").join("")+"</div>",Eu=s=>'<div class="data">'+Object.entries(s).map(([t,e])=>"<div><span>"+t+"</span><strong>"+e+"</strong></div>").join("")+"</div>",Rg=s=>Math.floor(s/60)+"m "+Math.floor(s%60)+"s",sp=s=>s.shots?Math.round(100*s.hits/s.shots)+"%":"\u2014",Ru=s=>[Math.floor(s/60),s%60].map(t=>String(t).padStart(2,"0")).join(":"),Pc=s=>s.preset===0?4:s.preset===1?8:12,Cu=re("menu"),Gi=re("panel"),Eg=re("hud");function YS(s,t){let[e,n,i]=hs.visual[s]||hs.rules[s]||hs.controls[s]||hs.audio[s],r=t[s],o;if(n===!0)o='<input type="checkbox" '+(r?"checked":"")+">";else if(Bu(n))o='<div class="slider"><input type="range" min="'+n[0]+'" max="'+n[1]+'" step="'+n[2]+'" value="'+r+'"><output>'+r+"</output></div>";else{let a=zu(s,n);o="<select>"+n.map((c,l)=>{let h=a==null?c:l+a;return'<option value="'+h+'" '+(r===h?"selected":"")+(s==="bots"&&c>Pc(t)?" disabled":"")+">"+(s==="duration"?Rg(c):c)+"</option>"}).join("")+"</select>"}return(Tg[s]?"<h2>"+Tg[s]+"</h2>":"")+'<label class="row"><div>'+e+(i?"<small>"+i+"</small>":"")+"</div>"+o.replace(/<(input|select) /,'<$1 data-setting="'+s+'" ').replace("<select>",'<select data-setting="'+s+'">')+"</label>"}function rp(s){return"<table><tr><th>Player</th><th>Points</th><th>Outs</th><th>Accuracy</th></tr>"+[...s.actors].sort((t,e)=>e.score-t.score||t.deaths-e.deaths).map(t=>'<tr class="'+(t.id?"":"me")+'"><td>'+(s.team?t.team?"B / ":"A / ":"")+t.name+"</td><td>"+t.score+"</td><td>"+t.deaths+"</td><td>"+sp(t)+"</td></tr>").join("")+"</table>"}var Cg;function op(s){re("toast").textContent=s,clearTimeout(Cg),Cg=setTimeout(()=>{re("toast").textContent=""},3300)}var Iu=class{constructor(t){this.app=t,this.s=t.s,document.addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;t.audio.unlock(),t.audio.click();let{do:i,mode:r,tier:o,bind:a}=n.dataset;if(a){t.keys.binding=a,n.textContent="Press a key",n.classList.add("wait");return}if(r){this.s.mode=r,this.draw("rules"),t.store();return}if(o){Object.assign(this.draft,Hs(+o)),this.draw("visual");return}i in Tu?this.draw(i):i==="close"?t.escape():i==="apply"?(Object.assign(this.s,this.draft),this.discard(),t.apply(),this.home()):i==="play"?t.start():i==="leave"?t.main():i==="run"?t.measure():i==="reset"?(this.s.bind={...Ai},this.draw("controls"),t.store()):i==="recommend"?(Object.assign(this.s,Hs(this.s.bench.tier)),t.apply(),this.home()):i==="full"&&(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>op("Full screen unavailable"))}),Gi.addEventListener("input",e=>{let n=e.target,i=n.dataset.setting;if(!i)return;let r=this.page==="visual"?this.draft:this.s;if(r[i]=n.type==="checkbox"?n.checked:isNaN(+n.value)?n.value:+n.value,n.type==="range"&&(n.nextElementSibling.textContent=n.value),this.page==="visual"&&i in Hs(3)&&(r.preset=-1,Gi.querySelector(".selected")?.classList.remove("selected")),this.page==="visual"){this.info();return}this.page==="audio"&&t.audio.sync(),i==="scaleUI"&&this.scale(),t.store()}),this.scale()}info(){let t=this.draft,e=Math.min(innerHeight*devicePixelRatio,t.size==="Native"?2160:t.size),n=Math.round(e*innerWidth/innerHeight),i=Math.min(t.scale*.01,Math.sqrt(96e5/(n*e)));re("spec").innerHTML="WebGL 2 \xB7 "+(this.app.caps.hdr?"HDR pipeline":"Standard range")+" \xB7 Display sync<br>Output "+n+" \xD7 "+Math.round(e)+" \xB7 Internal "+Math.round(n*i)+" \xD7 "+Math.round(e*i)+(t.dynamic?" maximum":"")}discard(){this.draft=null}scale(){document.documentElement.style.setProperty("--scale",this.s.scaleUI*.01)}home(){this.page="",this.hide(),Cu.hidden=!1;let t=this.s,e=this.app.game,n=Object.keys(Tu).filter(r=>!e||r!=="rules"&&r!=="benchmark"),i=e?"Paused":"Standby";Cu.innerHTML='<div class="top"><i class="lamp"></i>CAM 01 <b>/</b> '+i+'<time id="now"></time><button data-do="full" title="Full screen" aria-label="Full screen">'+kr("full")+'</button></div><div class="stack"><div class="kicker"><span class="mark"></span>Bodycam arena</div><div class="word">RAWFRAME</div><nav>'+Yo("play",e?"Resume":"Play")+n.map(r=>'<button data-do="'+r+'">'+kr(r)+Tu[r]+"</button>").join("")+(e?'<button data-do="leave">'+kr("exit")+"End match</button>":"")+'</nav></div><div class="foot"><a href="https://ptggergh.github.io/Gamez/">'+kr("back")+' Exit to Gamez</a></div><div class="place"><div>The Foundry</div><small>'+Ic[t.mode]+" <em>/</em> "+(t.mode==="target"?t.limit+" pts":Math.min(t.bots,Pc(t))+" AI")+" <em>/</em> "+Ru(t.duration)+"</small></div>",this.tick()}tick(){re("now")&&(re("now").textContent=new Date().toTimeString().slice(0,8))}hide(){Cu.hidden=Eg.hidden=Gi.hidden=!0,Gi.className="",this.page=""}draw(t){this.page=t,Gi.hidden=!1,Gi.className="",Cu.hidden=!0,Eg.hidden=!0;let e=this.app,n=e.game,i=t==="visual"?this.draft??(this.draft={...this.s}):this.s,r=Tu[t],o="",a=Au("close",kr("back")+" Back"),c=Yo("close","Done");if(t in hs){let l=Object.keys(hs[t]).filter(h=>h!=="mode"&&(i.mode!=="target"||!["bots","reaction","accuracy","respawn"].includes(h)));t==="rules"?(i.bots=Math.min(Pc(i),i.bots),o=Ag("mode",Ic,i.mode)+"<p>"+qS[i.mode]+"</p>",c=Yo("play","Play")):t==="visual"&&(o=Ag("tier",Zo,i.preset)+'<div id="spec">'+e.details()+"</div>",c=Yo("apply","Apply")),o+=l.map(h=>YS(h,i)).join(""),t==="visual"&&(o+="<p>Display sync follows the browser. Volumetric lighting needs shadows. Potato supports up to four bots, Low up to eight.</p>"),t==="controls"&&(a=Au("reset","Reset bindings"),o+="<h2>Key bindings</h2><p>Select an action, then press a key, mouse button or scroll the wheel. Assigning a key already in use swaps the two actions. Escape cancels.</p>"+Object.entries(Ai).map(([h])=>'<div class="row"><div>'+(XS[h]||h[0].toUpperCase()+h.slice(1))+'</div><button class="key" data-bind="'+h+'">'+Xo(i.bind[h])+"</button></div>").join("")+"<h2>Controller</h2><p>Left stick moves, right stick looks. Use the triggers to focus and fire, bumpers to cycle, A to jump, B to crouch, X to recharge and Y to inspect. Press the left stick to sprint, View for scores and Menu to pause.</p>")}else if(t==="benchmark"){c=Yo("run","Run benchmark");let l=i.bench;o='<p>A 12-second sweep of The Foundry at your current resolution and graphics settings. Keep this tab in focus. Dynamic scaling and the FPS cap are suspended during the test.</p><div id="spec">'+e.details()+"</div>",l&&(o+="<h2>Last run</h2>"+Eu({"Mean FPS":l.fps,"1% low":l.low,"95th percentile":l.p95+" ms",Resolution:l.width+"\xD7"+l.height,"Est. GPU use":l.mb+" MB",Suggested:Zo[l.tier]})+"<p>Approximate resource use includes mesh, texture and render buffers. Performance during matches can vary with bot count.</p>",a=Au("recommend","Use "+Zo[l.tier]))}else if(t==="stats"){let l=i.stats;o="<h2>Completed matches</h2>"+Eu({Matches:l.matches,Wins:l.wins,Time:Rg(l.seconds),Tags:l.kills,Outs:l.deaths,Accuracy:sp(l)})+"<h2>Best personal scores</h2>"+Eu({"Free-for-all":l.ffa,"Team arena":l.team,"Target challenge":l.target}),c=""}else t==="result"&&(r=n.result.title,a=Au("leave","Main menu"),c=Yo("play","Play again"),o="<p>"+Ic[i.mode]+" &nbsp; / &nbsp; "+n.result.reason+"</p>"+Eu({Points:n.player.score,Accuracy:sp(n.player),Time:Ru(Math.floor(n.time))})+(n.challenge?"":rp(n)));Gi.innerHTML='<div role="dialog" aria-label="'+r+'" class="sheet"><header><h1>'+r+'</h1><button class="back" data-do="'+(t==="result"?"leave":"close")+'" aria-label="Close">'+kr("close")+'</button></header><div class="body">'+o+"</div><footer>"+a+c+"</footer></div>",t==="visual"&&this.info()}measuring(){this.hide(),Gi.hidden=!1,Gi.className="running",Gi.innerHTML='<div class="bench"><h1>Benchmark</h1><div class="line"><i></i></div><div class="meta">Keep this window active \xB7 Esc cancels</div></div>'}};function Ig(s){let t=s.r,e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info");return{gpu:n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTexture:t.capabilities.maxTextureSize,aniso:t.capabilities.getMaxAnisotropy(),hdr:s.lens.hdr,parallel:!!e.getExtension("KHR_parallel_shader_compile")}}function jS({scene:s,r:t,lens:e,sun:n,probe:i}){let r=new Set,o=new Set;s.traverse(c=>{if(c.geometry&&r.add(c.geometry),c.material)for(let l of Array.isArray(c.material)?c.material:[c.material])for(let h of Object.values(l))h?.isTexture&&o.add(h)});let a=0;for(let c of r)for(let l of[...Object.values(c.attributes),c.index])a+=l?.array?.byteLength||0;for(let c of o)a+=(c.image?.width||0)*(c.image?.height||0)*4*(c.generateMipmaps?4/3:1);return a+=e.width*e.height*((e.hdr?8:4)*2.12+8),a+=e.width*e.height*e.main.samples*(e.hdr?12:8)+5400*108*4,a+=(e.bvh?.texture.image.data.byteLength||0)+e.rawRT.width*e.rawRT.height*(e.hdr?16:8),a+=t.domElement.width*t.domElement.height*8,a+=n.shadow.map?.width**2*8||0,i&&(a+=i.width*i.height*16),Math.round(a/1048576)}var ap=s=>Math.round(s*10)/10;function cp(s){let t=[...s].sort((i,r)=>i-r),e=i=>i.reduce((r,o)=>r+o,0)/i.length,n=1e3/e(t.slice(-Math.ceil(t.length*.01)));return{fps:ap(1e3/e(t)),low:ap(n),p95:ap(t[Math.floor((t.length-1)*.95)])}}function Pg(s,t){let e=cp(t),{width:n,height:i}=s.lens,r=s.s,o=jS(s),a=r.preset>=0?r.preset:r.geometry<2?1:r.geometry===2?3:4,c=Math.min(120,r.target),l=Math.min(e.fps/c,1350/(e.p95*c)),h=l<.35?-3:l<.62?-2:l<.83?-1:l>1.45&&e.low>c&&o<700?1:0,d=Math.min(5,Math.max(0,a+h-(o>1200?1:0)));return{...e,width:n,height:i,mb:o,tier:d,time:Date.now()}}var Os=(s,t)=>{let e=re(s);e.innerHTML!==t&&(e.innerHTML=t)},ZS={shot:"Discharge",step:"Footsteps",land:"Landing",reload:"Recharging",swap:"Equipment change",hit:"Shield hit",kill:"Player out",spawn:"Respawn",target:"Orb collected"},Pu=class{reset(){this.bearing=this.confirm=this.notice=this.caption=this.next=0,re("hud").hidden=!1,re("death").textContent="",re("board").hidden=!0,this.tip=5.8}event(t,e,n){let i=e.player,r=t.type,o=e.time;if(r==="hit"&&t.victim===i){let d=Math.atan2(t.actor.x-i.x,i.z-t.actor.z);this.angle=d,this.bearing=o+.72}if(t.actor===i&&((r==="hit"||r==="target")&&(this.confirm=o+.175,re("confirm").style.borderColor=t.shield?"#86eaff":"#fff"),(r==="kill"||r==="target"||t.broke)&&(this.notice=o+1.02,Os("notice",r==="kill"?"+1 &nbsp; "+t.victim.name:r==="target"?"+"+t.points+" &nbsp; "+(t.bonus?"Bonus":"Orb"):"Shield down"))),!n.subtitles)return;let a=t.actor===i||t.victim===i,c=Math.hypot(t.x-i.x,t.z-i.z);if(!a&&(c>14||this.caption>o+.5))return;let l=t.glass?"Glass break":r==="hit"&&!t.shield?"Hit":ZS[r];if(!l||a&&r==="step")return;let h=Math.cos(i.yaw)*(t.x-i.x)-Math.sin(i.yaw)*(t.z-i.z);this.caption=o+.95,re("caption").textContent=l+(a?"":Math.abs(h)<1?" \xB7 nearby":h>0?" \xB7 right":" \xB7 left")}update(t,e,n){let i=t.player,r=t.time,o=Ru(Math.ceil(Math.max(t.options.duration-r,0)));if(re("hud").classList.toggle("alt",e.teamColors),re("bearing").style.opacity=Math.max(0,Math.min(1,(this.bearing-r)*2)),re("bearing").style.transform="rotate("+((this.angle||0)+i.yaw)+"rad)",re("injury").style.opacity=i.hurt*(e.safe?.16:.75),re("confirm").style.opacity=+(r<this.confirm),re("notice").hidden=r>this.notice,re("caption").hidden=!e.subtitles||r>this.caption,re("aim").hidden=i.dead,re("dot").hidden=!e.cross,re("board").hidden=!n.held("score"),r<this.next)return;this.next=r+.067,re("board").hidden||Os("board","<div><h1>"+Ic[t.options.mode]+"</h1>"+rp(t)+"</div>"),Os("where",t.map.room(i.x,i.y,i.z));let a=t.options.limit,c=t.team?"<b>A "+t.scores[0]+"</b> &nbsp; "+o+" &nbsp; <em>"+t.scores[1]+" B</em><span>First to "+a+"</span>":o+"<span>"+i.score+" / "+a+(t.challenge?" &nbsp; \xD7"+t.combo:" &nbsp; Lead "+t.leader.score)+"</span>";Os("score",c),Os("health",t.challenge?"<small>Best</small><strong>"+Math.max(i.score,e.stats.target)+"</strong>":"<strong><u>+</u>"+Math.ceil(i.hp)+" &nbsp;<span>\u25C7 "+Math.ceil(i.shield)+"</span></strong><small>"+(i.protection>0?"Protected":t.team?"Team A":"Health / Shield")+"</small>"),Os("kit","<strong>"+String(i.ammo).padStart(2,"0")+"</strong><span> / "+Vo[i.weapon].capacity+"</span><small>"+(i.reload?"Recharging "+Math.floor(i.reload*100)+"%":Vo[i.weapon].name)+"</small>"),Os("death",i.dead?"Reconnecting &nbsp; "+i.respawn.toFixed(1)+" s":"");let l=e.bind;Os("hint",n.fallback?"Click to capture mouse \xB7 Esc to pause":r<this.tip?(t.challenge?"Chain orbs \xB7 Amber scores double":t.team?"Team A \xB7 Tag the warm-colored team":Xo(l.inspect)+" Inspect \xB7 "+Xo(l.reload)+" Recharge \xB7 "+Xo(l.score)+" Scores")+" \xB7 Esc Pause":"")}};var ls=(s,t)=>{re("status").textContent=s,document.querySelector("#load i").style.width=t+"%"},Lu=()=>new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),lp=1/120,Lc=re("screen"),hp=class{constructor(){this.s=yp(),this.hud=new Pu,this.audio=new Su(this.s),this.ui=new Iu(this),this.keys=new wu(Lc,this.s,this),this.muzzle=new V,this.playing=!1,this.game=null,this.bench=null,this.instant=!0,this.frames=[],this.accum=0,this.pan=0,this.last=0,this.lastClock=0,this.next=0,this.frame=this.frame.bind(this)}async launch(){let t=this.studio=new Fh(Lc,this.s);this.caps=Ig(t);let e=!1;try{e=!!localStorage.getItem("gamez.rawframe.1")}catch{}!e&&(!this.caps.hdr||/swiftshader|llvmpipe/i.test(this.caps.gpu))&&Object.assign(this.s,Hs(0),{size:540}),ls("Loading surfaces",8),await t.load(s1,r=>ls("Loading surfaces",8+50*r)),ls("Preparing the Foundry",67),await Lu(),this.actors=new yu(t.scene,t.cam),this.fx=new bu(t.scene),ls("Calibrating camera",81),await Lu();let n=new vc(t.map,{...this.s,bots:2});t.follow(n.player,.01,!0),this.actors.update(n,.016,this.s,t.motion),await t.warm(this.actors.view);let i=n.actors[1];Object.assign(i,{x:11,y:0,z:5.8,aim:.5,yaw:2.1});for(let r of[0,1,3,2]){n.player.weapon=i.weapon=r,n.player.kick=r===0?1:0,n.time+=.12,this.actors.update(n,.1,this.s,t.motion);for(let o of this.fx.all)o.mesh.visible=!0,o.mesh.count=1;t.render(.016,!0)}this.fx.reset(),this.actors.update(null,.016,this.s,t.motion),n.dispose(),t.hero(0),t.render(.02,!1),ls("Ready",100),await Promise.all([Lu(),document.fonts.ready]),re("load").hidden=!0,this.ui.home(),window.addEventListener("resize",()=>t.resize()),Lc.addEventListener("webglcontextlost",()=>{this.pause(),re("load").hidden=!1,ls("Graphics interrupted \xB7 Reload to reconnect",0)}),requestAnimationFrame(this.frame)}details(){let t=this.studio,e=this.caps;return"WebGL 2 \xB7 "+(e.hdr?"HDR pipeline":"Standard range")+" \xB7 "+e.aniso+"\xD7 max filtering<br>Output "+Lc.width+" \xD7 "+Lc.height+" \xB7 Internal "+t.lens.width+" \xD7 "+t.lens.height+" \xB7 Display sync"}store(){vp(this.s)||op("Local saving unavailable")}async apply(){this.store(),this.compiling=!0,re("load").hidden=!1,ls("Applying graphics",53),await Lu();try{this.studio.apply(),ls("Preparing shaders",84),await this.studio.warm()}finally{this.compiling=!1,re("load").hidden=!0}this.game&&(this.game.options.physics=this.s.physics),this.last=0,this.frames=[]}bound(){this.store();let t=document.querySelector("#panel .body"),e=t.scrollTop;this.ui.draw("controls"),document.querySelector("#panel .body").scrollTop=e}start(){if(this.compiling||this.playing||this.bench)return;let t=this.s,e=this.studio;if(this.audio.unlock(),this.keys.lock(),this.ui.hide(),!this.game||this.game.ended){this.clearGame();let n=this.game=new vc(e.map,{...t,bots:Math.min(t.bots,Pc(t))},i=>this.event(i));this.hud.reset(),this.keys.sync(n.player),this.audio.listen(n,0),this.instant=!0,this.store()}this.last=0,this.next=0,this.playing=!0,this.accum=0,re("hud").hidden=!1,this.audio.sync(!0)}clearGame(){this.fx.reset(),this.actors.update(null,.01,this.s,this.studio.motion),this.game?.dispose(),this.game=null}main(){this.playing=!1,this.audio.sync(!1),this.keys.release(),this.clearGame(),this.ui.home()}pause(){if(this.bench){this.stopBench(!1);return}this.playing&&(this.playing=!1,this.keys.release(),this.audio.sync(!1),this.studio.motion.turnX=this.studio.motion.turnY=0,this.ui.home())}escape(){if(this.bench)return this.stopBench(!1);if(this.ui.page==="result")return this.main();this.ui.page?(this.ui.page==="visual"&&this.ui.discard(),this.store(),this.ui.home()):this.game&&!this.game.ended&&this.start()}event(t){let e=this.game,n=e.player;t.type==="spawn"&&t.actor===n&&(this.keys.sync(n),this.instant=!0);let i;t.type==="shot"&&(i=this.actors.muzzle(t.actor,this.muzzle),t.actor===n&&this.studio.pulse(i)),this.fx.event(t,e,this.s,i),this.audio.playEvent(t,e),this.hud.event(t,e,this.s)}finish(){let t=this.game,e=this.s.stats;this.playing=!1,this.keys.release(),this.audio.sync(!1),e.matches++,e.wins+=+t.result.won,e.seconds+=Math.floor(t.time);for(let n of["kills","deaths","shots","hits"])e[n]+=t.player[n];e[t.options.mode]=Math.max(e[t.options.mode],t.player.score),this.store(),this.ui.draw("result")}measure(){this.studio.apply(),this.bench={times:[],elapsed:0},this.ui.measuring(),this.last=this.next=0}stopBench(t){t&&(this.s.bench=Pg(this.studio,this.bench.times),this.store()),this.bench=null,this.ui.draw("benchmark")}frame(t){if(requestAnimationFrame(this.frame),this.compiling||document.hidden){this.last=this.next=0;return}let e=this.s,n=this.studio,i=this.game,r=this.bench,o=r?0:typeof e.limitFPS=="number"?e.limitFPS:0,a=r?0:this.playing?o?1e3/o:0:1e3/Math.min(o||60,60);if(this.next>t+.75&&a)return;this.next=a?Math.max(this.next+a,t):0,a&&this.next===t&&(this.next+=a);let c=this.last?t-this.last:16.66;this.last=t;let l=Math.min(c*.001,.125);if(r)r.elapsed+=c,r.elapsed>1500&&r.times.push(c),n.hero(r.elapsed*.001,!0),document.querySelector(".bench i").style.width=Math.min(100,r.elapsed/135)+"%",r.elapsed>=13500&&r.times.length>1&&this.stopBench(!0);else if(this.playing){if(this.keys.pad(l),!this.playing)return;for(this.accum+=l;this.accum>=lp&&!i.ended;)i.step(lp,this.keys.input()),this.accum-=lp;n.follow(i.player,l,this.instant,this.accum,i.player.dead?i.player:this.keys),this.instant=!1,this.actors.update(i,l,e,n.motion),this.fx.update(i,l,e,n.cam),this.audio.listen(i,l),this.hud.update(i,e,this.keys),i.ended&&this.finish()}else i||(this.pan+=l,n.hero(this.pan));if(t-this.lastClock>480){this.lastClock=t,this.ui.tick();let h=cp(this.frames.length?this.frames:[c]);re("fps").textContent=e.overlay?Math.round(h.fps)+" FPS  /  "+(1e3/h.fps).toFixed(1)+" MS":"",this.frames=[]}this.frames.push(c),!r&&this.playing&&n.adapt(c),n.render(l,!!i&&!i.player.dead)}},$S=new hp;$S.launch().catch(s=>{console.error(s),ls("Unable to start \xB7 Check WebGL 2 and reload",0);let t=document.createElement("a");t.href="../../",t.textContent="Exit to Gamez",re("status").after(t)});})();
