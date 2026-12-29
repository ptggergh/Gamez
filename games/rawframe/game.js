(()=>{var So=["Potato","Low","Medium","High","Ultra","Cinematic"],On=["Off","Low","High","Ultra"],gg={size:["Display height",["Native",540,720,900,1080,1440,2160],"Canvas height, capped to the display. Lower values save fill rate."],scale:["Internal resolution scale",[50,150,5],"Percent of output resolution. Strong impact on GPU time."],dynamic:["Dynamic resolution",!0,"Vary internal scale to keep the selected frame rate."],target:["Target FPS",[30,45,60,90,120,144],"Higher targets trade detail for speed when adaptive options are on."],limitFPS:["FPS limit",["Display",30,45,60,90,120,144],"Browser display sync is always active. A lower cap saves power."],upsample:["Upscaling",["Linear","Bicubic"],"Bicubic reconstruction takes more texture samples."],aa:["Anti-aliasing",!0,"Edge-aware smoothing. Moderate cost at high resolutions."],sharp:["Sharpening",[0,100,5],"Recover fine detail after resampling. Low cost."],texture:["Texture size",[256,512,1024],"Maximum scanned surface resolution. Affects GPU memory."],aniso:["Anisotropy",[1,2,4,8,16],"Cleaner surfaces at grazing angles. Increases texture bandwidth."],geometry:["Geometry quality",On,"Distant mesh complexity and material relief. Ultra uses parallax."],detail:["Environmental detail",On,"Distance and density of small set dressing. Affects draw calls."],lighting:["Lighting",On,"Local lights, flashes and sky illumination. Affects shading cost."],shadows:["Shadow quality",On,"Filter softness and refresh frequency. High cost."],sizeShadow:["Shadow resolution",[512,1024,2048,4096],"Larger shadow maps sharpen edges and increase memory use."],shadowDistance:["Shadow distance",[14,42,2],"Shadow coverage in metres. Short distances give sharper nearby detail."],autoShadow:["Adaptive shadows",!0,"Lower shadow resolution under sustained GPU load."],ao:["Ambient occlusion",On,"Depth-based contact shading. Higher levels take more samples."],reflections:["Reflections",On,"Room capture probes, then screen-space floor rays on High and Ultra."],volume:["Volumetric lighting",On,"Light scattering sampled from sun visibility. High GPU cost."],particles:["Particles",On,"Dust, sparks and fragments per hit. CPU and GPU cost."],decals:["Impact marks",On,"Bounds the number of persistent marks. Small GPU cost."],debris:["Debris limit",[0,240,10],"Maximum moving chips and fragments. CPU cost."],physics:["Physics quality",On.slice(1),"Solver quality for loose props. High settings cost CPU time."],animation:["Animation quality",On.slice(1),"Distant animation frequency. Higher values cost CPU time."],grain:["Film grain",[0,100,5],"Time-varying sensor noise. Low cost."],chroma:["Color fringing",[0,100,5],"RGB separation near the border. Low cost."],distortion:["Lens distortion",[0,100,5],"Wide-angle barrel curve. Low cost."],vignette:["Lens shading",[0,100,5],"Darken the edges of the lens. Low cost."],blur:["Motion blur",[0,100,5],"Directional samples during rapid turns. Moderate GPU cost."],dof:["Depth of field",[0,100,5],"Focus on the center distance. Moderate GPU cost."],bloom:["Bloom",[0,100,5],"Glow from bright windows and lamps. Moderate GPU cost."],adaptation:["Exposure adaptation",!0,"Meter the scene and adjust gradually. Low GPU cost."],exposure:["Exposure",[50,165,5],"Sensor brightness. No performance cost."],grade:["Color grading",[0,100,5],"Restrained contrast and cooler shadows. Low cost."],tone:["Tone curve",["Neutral","Filmic","ACES"],"Highlight roll-off. Low cost."],overlay:["FPS and frame time",!0,"Show a small rolling performance readout."]},xg={xSens:["Horizontal sensitivity",[10,250,5]],ySens:["Vertical sensitivity",[10,250,5]],padDead:["Gamepad dead zone",[0,40,1]],invert:["Invert Y",!0],runToggle:["Toggle sprint",!0],duckToggle:["Toggle crouch",!0],fov:["Vertical field of view",[54,94,1]],bob:["Walking motion",[0,100,5]],sway:["Equipment sway",[0,100,5]],roll:["Camera rotation",[0,100,5]],stabilizer:["Stabilization",[0,100,5]],reduced:["Reduce camera motion",!0,"Damp bob, sway, roll, lens distortion and motion blur without changing your sliders."],safe:["Reduce flashes",!0],teamColors:["High-contrast teams",!0],subtitles:["Sound captions",!0],scaleUI:["HUD scale",[75,145,5]],cross:["Center dot",!0]},Hh=Object.fromEntries(["master","equipment","footsteps","ambience","music","interface"].map(s=>[s,[s[0].toUpperCase()+s.slice(1),[0,100,5]]]));Hh.compression=["Headphone compression",!0,"Tame loud peaks and bring out quiet sounds."];Hh.hrtf=["HRTF spatialization",!0,"Use a headphone spatial model for positional sounds."];var yg={mode:["Mode",["ffa","team","target"]],bots:["AI players",[2,4,6,8,12]],difficulty:["Difficulty",["Beginner","Casual","Normal","Advanced","Expert"]],duration:["Time limit",[60,120,180,300,480,600]],limit:["Score limit",[5,150,5]],respawn:["Respawn delay",[1,8,1]],reaction:["Bot reaction time",[50,150,5]],accuracy:["Bot accuracy",[50,150,5]]},ts={rules:yg,visual:gg,controls:xg,audio:Hh},pi={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",crouch:"KeyC",shoot:"Mouse0",aim:"Mouse2",reload:"KeyR",inspect:"KeyF",next:"WheelDown",prev:"WheelUp",slot1:"Digit1",slot2:"Digit2",slot3:"Digit3",slot4:"Digit4",score:"Tab",pause:"KeyP"},Gh=(s,t)=>["difficulty","physics","animation"].includes(s)?1:t===On?0:null,Wh=s=>Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&s[2]<s[1],Vh={scale:[65,75,85,100,110,125],texture:[256,512,512,1024,1024,1024],aniso:[1,2,4,8,12,16],geometry:[0,1,2,2,3,3],detail:[0,1,2,3,3,3],lighting:[0,1,2,3,3,3],shadows:[0,1,1,2,3,3],sizeShadow:[512,1024,2048,2048,4096,4096],shadowDistance:[18,22,28,34,36,40],ao:[0,0,1,2,3,3],reflections:[0,1,1,2,3,3],volume:[0,0,0,1,2,3],particles:[1,1,2,2,3,3],decals:[1,1,2,2,3,3],debris:[10,20,50,90,150,240],physics:[1,1,2,2,3,3],animation:[1,1,2,3,3,3],aa:[!1,!0,!0,!0,!0,!0],blur:[0,0,0,10,15,20],dof:[0,0,0,0,10,15],bloom:[0,0,15,25,30,35],sharp:[40,35,30,20,15,15],upsample:["Linear","Linear","Bicubic","Bicubic","Bicubic","Bicubic"]};Vh.aniso[4]=16;function Cs(s){let t={preset:s,dynamic:s<4,autoShadow:s<4};for(let e in Vh)t[e]=Vh[e][s];return t}var vg={...Cs(3),size:"Native",target:60,limitFPS:"Display",overlay:!1,adaptation:!0,exposure:100,grade:45,tone:"Filmic",grain:15,chroma:40,distortion:60,vignette:70,xSens:90,ySens:85,padDead:15,runToggle:!1,duckToggle:!1,invert:!1,reduced:!1,safe:!1,teamColors:!1,subtitles:!1,fov:74,bob:50,sway:65,roll:50,stabilizer:45,scaleUI:100,cross:!0,master:72,equipment:78,footsteps:80,ambience:55,music:50,interface:61,compression:!0,hrtf:!0,mode:"ffa",bots:6,difficulty:3,duration:180,limit:20,respawn:3,reaction:100,accuracy:100},_f="gamez.rawframe.1";function bf(){let s={...vg,bind:{...pi},stats:{matches:0,wins:0,kills:0,deaths:0,shots:0,hits:0,ffa:0,team:0,target:0,seconds:0},bench:null};try{let t=JSON.parse(localStorage.getItem(_f));if(t?.version!==1)return s;for(let e of Object.values(ts))for(let[n,[,i]]of Object.entries(e)){let r=t[n],o=Gh(n,i);(i===!0?typeof r=="boolean":Wh(i)?Number.isFinite(r)&&r>=i[0]&&r<=i[1]:o!=null?Number.isInteger(r)&&r>=o&&r<o+i.length:i.includes(r))&&(s[n]=r)}Number.isInteger(t.preset)&&t.preset>=-1&&t.preset<6&&(s.preset=t.preset),t.bind&&Object.keys(t.bind).length===Object.keys(pi).length&&Object.keys(pi).every(e=>typeof t.bind[e]=="string"&&t.bind[e]!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(t.bind[e]))&&new Set(Object.values(t.bind)).size===Object.keys(pi).length&&(s.bind=t.bind);for(let e of Object.keys(s.stats))Number.isFinite(t.stats?.[e])&&t.stats[e]>=0&&(s.stats[e]=t.stats[e]);t.bench&&["fps","low","p95","mb","width","height","tier","time"].every(e=>Number.isFinite(t.bench[e]))&&So[t.bench.tier]&&(s.bench=t.bench)}catch{}return s}function wf(s){try{return localStorage.setItem(_f,JSON.stringify({...s,version:1})),!0}catch{return!1}}var Qf=0,Cu=1,tp=2;var Ru=0,oa=1,aa=2,yi=3,zi=0,un=1,en=2,Vi=0,Ds=1,ca=2,Iu=3,Pu=4,ep=5,ls=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,mc=204,gc=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,xp=213,yp=214,Hc=0,Gc=1,Wc=2,Ns=3,qc=4,Xc=5,Yc=6,jc=7,Zc=0,vp=1,_p=2,Hi=0,bp=1,wp=2,Mp=3,Sp=4,Tp=5,Ep=6,Ap=7,vu="attached",Cp="detached",Lu=300,Xs=301,Ys=302,$c=303,Kc=304,la=306,gi=1e3,cs=1001,xc=1002,bn=1003,Rp=1004;var ha=1005;var cn=1006,Jc=1007;var Wn=1008;var dn=1009,Fu=1010,Du=1011,jr=1012,Qc=1013,vi=1014,qn=1015,_i=1016,tl=1017,el=1018,Zr=1020,Nu=35902,Bu=35899,Uu=1021,zu=1022,fn=1023,Br=1026,$r=1027,nl=1028,il=1029,Ou=1030,sl=1031;var rl=1033,ua=33776,da=33777,fa=33778,pa=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,dl=37496,fl=37808,pl=37809,ml=37810,gl=37811,xl=37812,yl=37813,vl=37814,_l=37815,bl=37816,wl=37817,Ml=37818,Sl=37819,Tl=37820,El=37821,Al=36492,Cl=36494,Rl=36495,Il=36283,Pl=36284,Ll=36285,Fl=36286;var Bo=2300,yc=2301,pc=2302,_u=2400,bu=2401,wu=2402;var Ip=3200,Pp=3201;var Dl=0,Lp=1,ai="",ge="srgb",Bs="srgb-linear",Uo="linear",ue="srgb";var Fs=7680;var Mu=519,Fp=512,Dp=513,Np=514,ku=515,Bp=516,Up=517,zp=518,Op=519,Su=35044,ma=35048;var Vu="300 es",si=2e3,zo=2001;var Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,Lo=Math.PI/180,Ur=180/Math.PI;function js(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Hu(s,t){return(s%t+t)%t}function _g(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function bg(s,t,e){return s!==t?(e-s)/(t-s):0}function Fo(s,t,e){return(1-e)*s+e*t}function wg(s,t,e,n){return Fo(s,t,1-Math.exp(-e*n))}function Mg(s,t=1){return t-Math.abs(Hu(s,t*2)-t)}function Sg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Tg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Eg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ag(s,t){return s+Math.random()*(t-s)}function Cg(s){return s*(.5-Math.random())}function Rg(s){s!==void 0&&(Mf=s);let t=Mf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(s){return s*Lo}function Pg(s){return s*Ur}function Lg(s){return(s&s-1)===0&&s!==0}function Fg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ng(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function an(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ga={DEG2RAD:Lo,RAD2DEG:Ur,generateUUID:js,clamp:Qt,euclideanModulo:Hu,mapLinear:_g,inverseLerp:bg,lerp:Fo,damp:wg,pingpong:Mg,smoothstep:Sg,smootherstep:Tg,randInt:Eg,randFloat:Ag,randFloatSpread:Cg,seededRandom:Rg,degToRad:Ig,radToDeg:Pg,isPowerOfTwo:Lg,ceilPowerOfTwo:Fg,floorPowerOfTwo:Dg,setQuaternionFromProperEuler:Ng,normalize:an,denormalize:Dr},Dt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=y;return}if(u!==y||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*y,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),x=Math.atan2(E,p*_);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E}let T=a*_;if(c=c*g+d*T,l=l*g+f*T,h=h*g+m*T,u=u*g+y*T,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new H,Sf=new tn,Yt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=i[0],g=i[3],p=i[6],_=i[1],b=i[4],T=i[7],E=i[2],x=i[5],v=i[8];return r[0]=o*y+a*_+c*E,r[3]=o*g+a*b+c*x,r[6]=o*p+a*T+c*v,r[1]=l*y+h*_+u*E,r[4]=l*g+h*b+u*x,r[7]=l*p+h*T+u*v,r[2]=d*y+f*_+m*E,r[5]=d*g+f*b+m*x,r[8]=d*p+f*T+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=d*y,t[4]=(h*e-i*c)*y,t[5]=(i*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new Yt;function Gu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kp(){let s=Oo("canvas");return s.style.display="block",s}var Tf={};function zr(s){s in Tf||(Tf[s]=!0,console.warn(s))}function Vp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let s={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=Nr(i.r),i.g=Nr(i.g),i.b=Nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Uo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bs]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),s}var se=Bg();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var br,vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Oo("canvas")),br.width=t.width,br.height=t.height;let i=br.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ug=0,Or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yh(i[o].image)):r.push(Yh(i[o]))}else r=Yh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zg=0,jh=new H,Be=class s extends Oi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=cs,i=cs,r=cn,o=Wn,a=fn,c=dn,l=s.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=js(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Lu;Be.DEFAULT_ANISOTROPY=1;var ae=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,T=(f+1)/2,E=(p+1)/2,x=(h+d)/4,v=(u+y)/4,M=(m+g)/4;return b>T&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=x/n,r=v/n):T>E?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=x/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=v/r,i=M/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Be(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends _c{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),ja.subVectors(this.max,To),wr.subVectors(t.a,To),Mr.subVectors(t.b,To),Sr.subVectors(t.c,To),es.subVectors(Mr,wr),ns.subVectors(Sr,Mr),Rs.subVectors(wr,Sr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Rs.z,Rs.y,es.z,0,-es.x,ns.z,0,-ns.x,Rs.z,0,-Rs.x,-es.y,es.x,0,-ns.y,ns.x,0,-Rs.y,Rs.x,0];return!Zh(e,wr,Mr,Sr,ja)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,wr,Mr,Sr,ja))?!1:(Za.crossVectors(es,ns),e=[Za.x,Za.y,Za.z],Zh(e,wr,Mr,Sr,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new H,new H,new H,new H,new H,new H,new H,new H],ei=new H,Ya=new ri,wr=new H,Mr=new H,Sr=new H,es=new H,ns=new H,Rs=new H,To=new H,ja=new H,Za=new H,Is=new H;function Zh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Is.fromArray(s,r);let a=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),c=t.dot(Is),l=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Og=new ri,Eo=new H,$h=new H,Hn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Og.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Eo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add($h)),this.expandByPoint(Eo.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fi=new H,Kh=new H,$a=new H,is=new H,Jh=new H,Ka=new H,Qh=new H,Vo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Kh.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=is.dot(this.direction),c=-is.dot($a),l=is.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Kh).addScaledVector($a,d),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,i,r){Jh.subVectors(e,t),Ka.subVectors(n,t),Qh.crossVectors(Jh,Ka);let o=this.direction.dot(Qh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let c=a*this.direction.dot(Ka.crossVectors(is,Ka));if(c<0)return null;let l=a*this.direction.dot(Jh.cross(is));if(l<0||c+l>o)return null;let h=-a*is.dot(Qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,m,y,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,y,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kg,t,Vg)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ss.crossVectors(n,Rn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ss.crossVectors(n,Rn)),ss.normalize(),Ja.crossVectors(Rn,ss),i[0]=ss.x,i[4]=Ja.x,i[8]=Rn.x,i[1]=ss.y,i[5]=Ja.y,i[9]=Rn.y,i[2]=ss.z,i[6]=Ja.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],_=n[3],b=n[7],T=n[11],E=n[15],x=i[0],v=i[4],M=i[8],w=i[12],S=i[1],A=i[5],I=i[9],C=i[13],B=i[2],N=i[6],L=i[10],G=i[14],D=i[3],k=i[7],Y=i[11],Z=i[15];return r[0]=o*x+a*S+c*B+l*D,r[4]=o*v+a*A+c*N+l*k,r[8]=o*M+a*I+c*L+l*Y,r[12]=o*w+a*C+c*G+l*Z,r[1]=h*x+u*S+d*B+f*D,r[5]=h*v+u*A+d*N+f*k,r[9]=h*M+u*I+d*L+f*Y,r[13]=h*w+u*C+d*G+f*Z,r[2]=m*x+y*S+g*B+p*D,r[6]=m*v+y*A+g*N+p*k,r[10]=m*M+y*I+g*L+p*Y,r[14]=m*w+y*C+g*G+p*Z,r[3]=_*x+b*S+T*B+E*D,r[7]=_*v+b*A+T*N+E*k,r[11]=_*M+b*I+T*L+E*Y,r[15]=_*w+b*C+T*G+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+y*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],g=t[14],p=t[15],_=u*g*l-y*d*l+y*c*f-a*g*f-u*c*p+a*d*p,b=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,T=h*y*l-m*u*l+m*a*f-o*y*f-h*a*p+o*u*p,E=m*u*c-h*y*c-m*a*d+o*y*d+h*a*g-o*u*g,x=e*_+n*b+i*T+r*E;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=_*v,t[1]=(y*d*r-u*g*r-y*i*f+n*g*f+u*i*p-n*d*p)*v,t[2]=(a*g*r-y*c*r+y*i*l-n*g*l-a*i*p+n*c*p)*v,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*v,t[4]=b*v,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*v,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*v,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*v,t[8]=T*v,t[9]=(m*u*r-h*y*r-m*n*f+e*y*f+h*n*p-e*u*p)*v,t[10]=(o*y*r-m*a*r+m*n*l-e*y*l-o*n*p+e*a*p)*v,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*v,t[12]=E*v,t[13]=(h*y*i-m*u*i+m*n*d-e*y*d-h*n*g+e*u*g)*v,t[14]=(m*a*i-o*y*i-m*n*c+e*y*c+o*n*g-e*a*g)*v,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*v,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,y=o*h,g=o*u,p=a*u,_=c*l,b=c*h,T=c*u,E=n.x,x=n.y,v=n.z;return i[0]=(1-(y+p))*E,i[1]=(f+T)*E,i[2]=(m-b)*E,i[3]=0,i[4]=(f-T)*x,i[5]=(1-(d+p))*x,i[6]=(g+_)*x,i[7]=0,i[8]=(m+b)*v,i[9]=(g-_)*v,i[10]=(1-(d+y))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Tr.set(i[0],i[1],i[2]).length(),o=Tr.set(i[4],i[5],i[6]).length(),a=Tr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=si,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===si)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===zo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=si,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===si)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===zo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Tr=new H,ni=new Jt,kg=new H(0,0,0),Vg=new H(1,1,1),ss=new H,Ja=new H,Rn=new H,Cf=new Jt,Rf=new tn,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,If=new H,Er=new tn,Di=new Jt,Qa=new H,Ao=new H,Gg=new H,Wg=new tn,Pf=new H(1,0,0),Lf=new H(0,1,0),Ff=new H(0,0,1),Df={type:"added"},qg={type:"removed"},Ar={type:"childadded",child:null},tu={type:"childremoved",child:null},Ue=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Ge,n=new tn,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ao,Qa,this.up):Di.lookAt(Qa,Ao,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(Di),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new H(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new H,Ni=new H,eu=new H,Bi=new H,Cr=new H,Rr=new H,Nf=new H,nu=new H,iu=new H,su=new H,ru=new ae,ou=new ae,au=new ae,as=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ii.subVectors(i,e),Ni.subVectors(n,e),eu.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Ni),c=ii.dot(eu),l=Ni.dot(Ni),h=Ni.dot(eu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(t,e),ou.fromBufferAttribute(t,n),au.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Ni.subVectors(t,e),ii.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Cr.subVectors(i,n),Rr.subVectors(r,n),nu.subVectors(t,n);let c=Cr.dot(nu),l=Rr.dot(nu);if(c<=0&&l<=0)return e.copy(n);iu.subVectors(t,i);let h=Cr.dot(iu),u=Rr.dot(iu);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Cr,o);su.subVectors(t,r);let f=Cr.dot(su),m=Rr.dot(su);if(m>=0&&f<=m)return e.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Rr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Nf.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Nf,a);let p=1/(g+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function cu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Hu(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return se.colorSpaceToWorking(this,i),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=Hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return se.workingToColorSpace(Je.copy(this),t),Math.round(Qt(Je.r*255,0,255))*65536+Math.round(Qt(Je.g*255,0,255))*256+Math.round(Qt(Je.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ge){se.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(tc);let n=Fo(rs.h,tc.h,e),i=Fo(rs.s,tc.s,e),r=Fo(rs.l,tc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Wt;Wt.NAMES=Hp;var Xg=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Ds,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==gc&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new H,ec=new Dt,Yg=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Su&&(t.usage=this.usage),t}};var Us=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},jg=0,kn=new Jt,lu=new Ue,Ir=new H,In=new ri,Co=new ri,He=new H,We=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Go:Us)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(In.min,Co.min),In.expandByPoint(He),He.addVectors(In.max,Co.max),In.expandByPoint(He)):(In.expandByPoint(Co.min),In.expandByPoint(Co.max))}In.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)He.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(t,l),He.add(Ir)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new H,c[M]=new H;let l=new H,h=new H,u=new H,d=new Dt,f=new Dt,m=new Dt,y=new H,g=new H;function p(M,w,S){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[M].add(y),a[w].add(y),a[S].add(y),c[M].add(g),c[w].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,w=_.length;M<w;++M){let S=_[M],A=S.start,I=S.count;for(let C=A,B=A+I;C<B;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new H,T=new H,E=new H,x=new H;function v(M){E.fromBufferAttribute(i,M),x.copy(E);let w=a[M];b.copy(w),b.sub(E.multiplyScalar(E.dot(w))).normalize(),T.crossVectors(x,w);let A=T.dot(c[M])<0?-1:1;o.setXYZW(M,b.x,b.y,b.z,A)}for(let M=0,w=_.length;M<w;++M){let S=_[M],A=S.start,I=S.count;for(let C=A,B=A+I;C<B;C+=3)v(t.getX(C+0)),v(t.getX(C+1)),v(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bf=new Jt,Ps=new Vo,nc=new Hn,Uf=new H,ic=new H,sc=new H,rc=new H,hu=new H,oc=new H,zf=new H,ac=new H,Ee=class extends Ue{constructor(t=new We,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){oc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hu.fromBufferAttribute(u,t),o?oc.addScaledVector(hu,h):oc.addScaledVector(hu.sub(e),h))}e.add(oc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(nc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(nc,Uf)===null||Ps.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let T=_,E=b;T<E;T+=3){let x=a.getX(T),v=a.getX(T+1),M=a.getX(T+2);i=cc(this,p,t,n,l,h,u,x,v,M),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let _=a.getX(g),b=a.getX(g+1),T=a.getX(g+2);i=cc(this,o,t,n,l,h,u,_,b,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let T=_,E=b;T<E;T+=3){let x=T,v=T+1,M=T+2;i=cc(this,p,t,n,l,h,u,x,v,M),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let _=g,b=g+1,T=g+2;i=cc(this,o,t,n,l,h,u,_,b,T),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Zg(s,t,e,n,i,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===zi,a),c===null)return null;ac.copy(a),ac.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ac);return l<e.near||l>e.far?null:{distance:l,point:ac.clone(),object:s}}function cc(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ic),s.getVertexPosition(c,sc),s.getVertexPosition(l,rc);let h=Zg(s,t,e,n,ic,sc,rc,zf);if(h){let u=new H;as.getBarycoord(zf,ic,sc,rc,u),i&&(h.uv=as.getInterpolatedAttribute(i,a,c,l,u,new Dt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new Dt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};as.getNormal(ic,sc,rc,d.normal),h.face=d,h.barycoord=u}return h}var xi=class s extends We{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function m(y,g,p,_,b,T,E,x,v,M,w){let S=T/v,A=E/M,I=T/2,C=E/2,B=x/2,N=v+1,L=M+1,G=0,D=0,k=new H;for(let Y=0;Y<L;Y++){let Z=Y*A-C;for(let K=0;K<N;K++){let tt=K*S-I;k[y]=tt*_,k[g]=Z*b,k[p]=B,l.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[p]=x>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/v),u.push(1-Y/M),G+=1}}for(let Y=0;Y<M;Y++)for(let Z=0;Z<v;Z++){let K=d+Z+N*Y,tt=d+Z+N*(Y+1),j=d+(Z+1)+N*(Y+1),W=d+(Z+1)+N*Y;c.push(K,tt,W),c.push(tt,j,W),D+=6}a.addGroup(f,D,w),f+=D,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=Zs(s[e]);for(let i in n)t[i]=n[i]}return t}function $g(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Gp={clone:Zs,merge:nn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=$g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new H,Of=new Dt,kf=new Dt,Ye=class extends Wo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Of,kf),e.subVectors(kf,Of)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Lr=1,Vr=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ye(Pr,Lr,t,e);i.layers=this.layers,this.add(i);let r=new Ye(Pr,Lr,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Pr,Lr,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Pr,Lr,t,e);a.layers=this.layers,this.add(a);let c=new Ye(Pr,Lr,t,e);c.layers=this.layers,this.add(c);let l=new Ye(Pr,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qo=class extends Be{constructor(t=[],e=Xs,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hr=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Vi});r.uniforms.tEquirect.value=e;let o=new Ee(i,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=cn),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Le=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yo=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vf=new H,Hf=new ae,Gf=new ae,t1=new H,Wf=new Jt,lc=new H,uu=new Hn,qf=new Jt,du=new Vo,jo=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(i),t.ray.intersectsSphere(uu)!==!1&&(qf.copy(i).invert(),du.copy(t.ray).applyMatrix4(qf),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Hf.fromBufferAttribute(i.attributes.skinIndex,t),Gf.fromBufferAttribute(i.attributes.skinWeight,t),Vf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Gf.getComponent(r);if(o!==0){let a=Hf.getComponent(r);Wf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(t1.copy(Vf).applyMatrix4(Wf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},zs=class extends Be{constructor(t=null,e=1,n=1,i,r,o,a,c,l=bn,h=bn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new Jt,e1=new Jt,Zo=class s{constructor(t=[],e=[]){this.uuid=js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:e1;Xf.multiplyMatrices(a,e[r]),Xf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new zs(e,t,t,fn,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Os=class extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Jt,Yf=new Jt,hc=[],jf=new ri,n1=new Jt,Ro=new Ee,Io=new Hn,$o=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,n1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),jf.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Io.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),t.ray.intersectsSphere(Io)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fr),Yf.multiplyMatrices(n,Fr),Ro.matrixWorld=Yf,Ro.raycast(t,hc);for(let o=0,a=hc.length;o<a;o++){let c=hc[o];c.instanceId=r,c.object=this,e.push(c)}hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(i*this.count),i,this.count,nl,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fu=new H,i1=new H,s1=new Yt,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fu.subVectors(n,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s1.getNormalMatrix(t),i=this.coplanarPoint(fu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Hn,r1=new Dt(.5,.5),uc=new H,qr=class{constructor(t=new mi,e=new mi,n=new mi,i=new mi,r=new mi,o=new mi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],_=r[12],b=r[13],T=r[14],E=r[15];if(i[0].setComponents(l-o,f-h,p-m,E-_).normalize(),i[1].setComponents(l+o,f+h,p+m,E+_).normalize(),i[2].setComponents(l+a,f+u,p+y,E+b).normalize(),i[3].setComponents(l-a,f-u,p-y,E-b).normalize(),n)i[4].setComponents(c,d,g,T).normalize(),i[5].setComponents(l-c,f-d,p-g,E-T).normalize();else if(i[4].setComponents(l-c,f-d,p-g,E-T).normalize(),e===si)i[5].setComponents(l+c,f+d,p+g,E+T).normalize();else if(e===zo)i[5].setComponents(c,d,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=r1.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(uc.x=i.normal.x>0?t.max.x:t.min.x,uc.y=i.normal.y>0?t.max.y:t.min.y,uc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oi=class extends Be{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ks=class extends Be{constructor(t,e,n=vi,i,r,o,a=bn,c=bn,l,h=Br,u=1){if(h!==Br&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ko=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Jo=class s extends We{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=n/2,p=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function _(){let T=new H,E=new H,x=0,v=(e-t)/n;for(let M=0;M<=r;M++){let w=[],S=M/r,A=S*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,B=C*c+a,N=Math.sin(B),L=Math.cos(B);E.x=A*N,E.y=-S*n+g,E.z=A*L,u.push(E.x,E.y,E.z),T.set(N,v,L).normalize(),d.push(T.x,T.y,T.z),f.push(C,1-S),w.push(m++)}y.push(w)}for(let M=0;M<i;M++)for(let w=0;w<r;w++){let S=y[w][M],A=y[w+1][M],I=y[w+1][M+1],C=y[w][M+1];(t>0||w!==0)&&(h.push(S,A,C),x+=3),(e>0||w!==r-1)&&(h.push(A,I,C),x+=3)}l.addGroup(p,x,0),p+=x}function b(T){let E=m,x=new Dt,v=new H,M=0,w=T===!0?t:e,S=T===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let A=m;for(let I=0;I<=i;I++){let B=I/i*c+a,N=Math.cos(B),L=Math.sin(B);v.x=w*L,v.y=g*S,v.z=w*N,u.push(v.x,v.y,v.z),d.push(0,S,0),x.x=N*.5+.5,x.y=L*.5*S+.5,f.push(x.x,x.y),m++}for(let I=0;I<i;I++){let C=E+I,B=A+I;T===!0?h.push(B,B+1,C):h.push(B+1,B,C),M+=3}l.addGroup(p,M,T===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bc=class s extends We{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new H,T=new H,E=new H;for(let x=0;x<e.length;x+=3)f(e[x+0],b),f(e[x+1],T),f(e[x+2],E),c(b,T,E,_)}function c(_,b,T,E){let x=E+1,v=[];for(let M=0;M<=x;M++){v[M]=[];let w=_.clone().lerp(T,M/x),S=b.clone().lerp(T,M/x),A=x-M;for(let I=0;I<=A;I++)I===0&&M===x?v[M][I]=w:v[M][I]=w.clone().lerp(S,I/A)}for(let M=0;M<x;M++)for(let w=0;w<2*(x-M)-1;w++){let S=Math.floor(w/2);w%2===0?(d(v[M][S+1]),d(v[M+1][S]),d(v[M][S])):(d(v[M][S+1]),d(v[M+1][S+1]),d(v[M+1][S]))}}function l(_){let b=new H;for(let T=0;T<r.length;T+=3)b.x=r[T+0],b.y=r[T+1],b.z=r[T+2],b.normalize().multiplyScalar(_),r[T+0]=b.x,r[T+1]=b.y,r[T+2]=b.z}function h(){let _=new H;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let T=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(T,1-E)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],T=o[_+2],E=o[_+4],x=Math.max(b,T,E),v=Math.min(b,T,E);x>.9&&v<.1&&(b<.2&&(o[_+0]+=1),T<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let T=_*3;b.x=t[T+0],b.y=t[T+1],b.z=t[T+2]}function m(){let _=new H,b=new H,T=new H,E=new H,x=new Dt,v=new Dt,M=new Dt;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),T.set(r[w+6],r[w+7],r[w+8]),x.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),M.set(o[S+4],o[S+5]),E.copy(_).add(b).add(T).divideScalar(3);let A=g(E);y(x,S+0,_,A),y(v,S+2,b,A),y(M,S+4,T,A)}}function y(_,b,T,E){E<0&&_.x===1&&(o[b]=_.x-1),T.x===0&&T.z===0&&(o[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,i=[],r=[],o=[],a=new H,c=new Jt;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qo=class extends Gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wc=class extends Qo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var dc=new H,pu=new qu,mu=new qu,gu=new qu,hs=class extends Gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(dc.subVectors(i[0],i[1]).add(i[0]),l=dc);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(dc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=dc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),pu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,y,g),mu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,y,g),gu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),mu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),gu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function o1(s,t){let e=1-s;return e*e*t}function a1(s,t){return 2*(1-s)*s*t}function c1(s,t){return s*s*t}function Do(s,t,e,n){return o1(s,t)+a1(s,e)+c1(s,n)}function l1(s,t){let e=1-s;return e*e*e*t}function h1(s,t){let e=1-s;return 3*e*e*s*t}function u1(s,t){return 3*(1-s)*s*s*t}function d1(s,t){return s*s*s*t}function No(s,t,e,n,i){return l1(s,t)+h1(s,e)+u1(s,n)+d1(s,i)}var Mc=class extends Gn{constructor(t=new Dt,e=new Dt,n=new Dt,i=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,i.x,r.x,o.x,a.x),No(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends Gn{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,i.x,r.x,o.x,a.x),No(t,i.y,r.y,o.y,a.y),No(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends Gn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends Gn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends Gn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,i.x,r.x,o.x),Do(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Gn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,i.x,r.x,o.x),Do(t,i.y,r.y,o.y),Do(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Zf(a,c.x,l.x,h.x,u.x),Zf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Dt().fromArray(i))}return this}},f1=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:hs,CubicBezierCurve:Mc,CubicBezierCurve3:Sc,EllipseCurve:Qo,LineCurve:Tc,LineCurve3:Ec,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:ta,SplineCurve:Cc});var Vs=class s extends bc{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ln=class s extends We{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let b=0;b<l;b++){let T=b*u-r;m.push(T,-_,0),y.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let b=_+l*p,T=_+l*(p+1),E=_+1+l*(p+1),x=_+1+l*p;f.push(b,T,x),f.push(T,E,x)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hs=class s extends We{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,T=0;p===0&&o===0?T=.5/e:p===n&&c===Math.PI&&(T=-.5/e);for(let E=0;E<=e;E++){let x=E/e;u.x=-t*Math.cos(i+x*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+x*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(x+T,1-b),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let b=h[p][_+1],T=h[p][_],E=h[p+1][_],x=h[p+1][_+1];(p!==0||o>0)&&f.push(b,T,x),(p!==n-1||c<Math.PI)&&f.push(T,E,x)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ea=class s extends We{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let y=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let y=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;o.push(y,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var na=class s extends We{constructor(t=new ta(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Dt,h=new H,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function y(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),p()}function g(b){h=t.getPointAt(b/e,h);let T=o.normals[b],E=o.binormals[b];for(let x=0;x<=i;x++){let v=x/i*Math.PI*2,M=Math.sin(v),w=-Math.cos(v);c.x=w*T.x+M*E.x,c.y=w*T.y+M*E.y,c.z=w*T.z+M*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let T=1;T<=i;T++){let E=(i+1)*(b-1)+(T-1),x=(i+1)*b+(T-1),v=(i+1)*b+T,M=(i+1)*(b-1)+T;m.push(E,x,M),m.push(x,v,M)}}function _(){for(let b=0;b<=e;b++)for(let T=0;T<=i;T++)l.x=b/e,l.y=T/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new f1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ia=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fc(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function p1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-n;break;case wu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,c=2*n-e;break;case wu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,_=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,T=f*g-f*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[l+E]+b*o[c+E]+T*o[u+E];return r}},Lc=class extends Gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Fc=class extends Gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fc(e,this.TimeBufferType),this.values=fc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fc(t.times,Array),values:fc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&p1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=yc;var us=class extends Fn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Bo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Dc.prototype.ValueTypeName="color";var Nc=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Nc.prototype.ValueTypeName="number";var Bc=class extends Gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},sa=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Fn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Bo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Uc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new zc,Oc=class{constructor(t){this.manager=t!==void 0?t:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ra=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xu=new Jt,$f=new H,Kf=new H,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kf),e.updateMatrixWorld(),xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jf=new Jt,Po=new H,yu=new H,Tu=class extends kc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(t.matrixWorld),n.position.copy(Po),yu.copy(n.position),yu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yu),n.updateMatrixWorld(),i.makeTranslation(-Po.x,-Po.y,-Po.z),Jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf,n.coordinateSystem,n.reversedDepth)}},Ws=class extends Xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qs=class extends Wo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eu=class extends kc{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xu="\\[\\]\\.:\\/",m1=new RegExp("["+Xu+"]","g"),Yu="[^"+Xu+"]",g1="[^"+Xu.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",Yu),y1=/(WCOD+)?/.source.replace("WCOD",g1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),b1=new RegExp("^"+x1+y1+v1+_1+"$"),w1=["material","materials","bones","map"],Au=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(t){let e=b1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);w1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Au;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);function ju(s,t,e,n){let i=M1(n);switch(e){case Uu:return s*t;case nl:return s*t/i.components*i.byteLength;case il:return s*t/i.components*i.byteLength;case Ou:return s*t*2/i.components*i.byteLength;case sl:return s*t*2/i.components*i.byteLength;case zu:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case rl:return s*t*4/i.components*i.byteLength;case ua:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Al:case Cl:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Il:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ll:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M1(s){switch(s){case dn:case Fu:return{byteLength:1,components:1};case jr:case Du:case _i:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case vi:case Qc:case qn:return{byteLength:4,components:1};case Nu:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function T1(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];s.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O1=`#ifdef USE_IRIDESCENCE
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
#endif`,k1=`#ifdef USE_BUMPMAP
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,$1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,Sx=`struct PhysicalMaterial {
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
}`,Tx=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,Vy=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,jy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Jy=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:E1,alphahash_pars_fragment:A1,alphamap_fragment:C1,alphamap_pars_fragment:R1,alphatest_fragment:I1,alphatest_pars_fragment:P1,aomap_fragment:L1,aomap_pars_fragment:F1,batching_pars_vertex:D1,batching_vertex:N1,begin_vertex:B1,beginnormal_vertex:U1,bsdfs:z1,iridescence_fragment:O1,bumpmap_pars_fragment:k1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:W1,color_fragment:q1,color_pars_fragment:X1,color_pars_vertex:Y1,color_vertex:j1,common:Z1,cube_uv_reflection_fragment:$1,defaultnormal_vertex:K1,displacementmap_pars_vertex:J1,displacementmap_vertex:Q1,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:yx,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:bx,lights_phong_pars_fragment:wx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Sx,lights_fragment_begin:Tx,lights_fragment_maps:Ex,lights_fragment_end:Ax,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Px,map_fragment:Lx,map_pars_fragment:Fx,map_particle_fragment:Dx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:zx,morphcolor_vertex:Ox,morphnormal_vertex:kx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:qx,normal_pars_vertex:Xx,normal_vertex:Yx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:Jx,opaque_fragment:Qx,packing:ty,premultiplied_alpha_fragment:ey,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:cy,shadowmap_vertex:ly,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:dy,skinning_vertex:fy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:vy,transmission_pars_fragment:_y,uv_pars_fragment:by,uv_pars_vertex:wy,uv_vertex:My,worldpos_vertex:Sy,background_vert:Ty,background_frag:Ey,backgroundCube_vert:Ay,backgroundCube_frag:Cy,cube_vert:Ry,cube_frag:Iy,depth_vert:Py,depth_frag:Ly,distanceRGBA_vert:Fy,distanceRGBA_frag:Dy,equirect_vert:Ny,equirect_frag:By,linedashed_vert:Uy,linedashed_frag:zy,meshbasic_vert:Oy,meshbasic_frag:ky,meshlambert_vert:Vy,meshlambert_frag:Hy,meshmatcap_vert:Gy,meshmatcap_frag:Wy,meshnormal_vert:qy,meshnormal_frag:Xy,meshphong_vert:Yy,meshphong_frag:jy,meshphysical_vert:Zy,meshphysical_frag:$y,meshtoon_vert:Ky,meshtoon_frag:Jy,points_vert:Qy,points_frag:tv,shadow_vert:ev,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},vt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},bi={basic:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:nn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:nn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:nn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:nn([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:nn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:nn([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:nn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:nn([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:nn([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:nn([vt.lights,vt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};bi.physical={uniforms:nn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Nl={r:0,b:0,g:0},$s=new Ge,rv=new Jt;function ov(s,t,e,n,i,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?e:t).get(T)),T}function y(b){let T=!1,E=m(b);E===null?p(a,c):E&&E.isColor&&(p(E,1),T=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,T){let E=m(T);E&&(E.isCubeTexture||E.mapping===la)?(h===void 0&&(h=new Ee(new xi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$s.copy(T.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler($s)),h.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,(u!==E||d!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ee(new Ln(2,2),new ln({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,T){b.getRGB(Nl,Wu(s)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,T,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),c=T,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:y,addToRenderList:g,dispose:_}}function av(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,A,I,C,B){let N=!1,L=u(C,I,A);r!==L&&(r=L,l(r.object)),N=f(S,C,I,B),N&&m(S,C,I,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(S,A,I,C),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,A,I){let C=I.wireframe===!0,B=n[S.id];B===void 0&&(B={},n[S.id]=B);let N=B[A.id];N===void 0&&(N={},B[A.id]=N);let L=N[C];return L===void 0&&(L=d(c()),N[C]=L),L}function d(S){let A=[],I=[],C=[];for(let B=0;B<e;B++)A[B]=0,I[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:C,object:S,attributes:{},index:null}}function f(S,A,I,C){let B=r.attributes,N=A.attributes,L=0,G=I.getAttributes();for(let D in G)if(G[D].location>=0){let Y=B[D],Z=N[D];if(Z===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function m(S,A,I,C){let B={},N=A.attributes,L=0,G=I.getAttributes();for(let D in G)if(G[D].location>=0){let Y=N[D];Y===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),B[D]=Z,L++}r.attributes=B,r.attributesNum=L,r.index=C}function y(){let S=r.newAttributes;for(let A=0,I=S.length;A<I;A++)S[A]=0}function g(S){p(S,0)}function p(S,A){let I=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;I[S]=1,C[S]===0&&(s.enableVertexAttribArray(S),C[S]=1),B[S]!==A&&(s.vertexAttribDivisor(S,A),B[S]=A)}function _(){let S=r.newAttributes,A=r.enabledAttributes;for(let I=0,C=A.length;I<C;I++)A[I]!==S[I]&&(s.disableVertexAttribArray(I),A[I]=0)}function b(S,A,I,C,B,N,L){L===!0?s.vertexAttribIPointer(S,A,I,B,N):s.vertexAttribPointer(S,A,I,C,B,N)}function T(S,A,I,C){y();let B=C.attributes,N=I.getAttributes(),L=A.defaultAttributeValues;for(let G in N){let D=N[G];if(D.location>=0){let k=B[G];if(k===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let Y=k.normalized,Z=k.itemSize,K=t.get(k);if(K===void 0)continue;let tt=K.buffer,j=K.type,W=K.bytesPerElement,O=j===s.INT||j===s.UNSIGNED_INT||k.gpuType===Qc;if(k.isInterleavedBufferAttribute){let V=k.data,q=V.stride,et=k.offset;if(V.isInstancedInterleavedBuffer){for(let ot=0;ot<D.locationSize;ot++)p(D.location+ot,V.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ot=0;ot<D.locationSize;ot++)g(D.location+ot);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let ot=0;ot<D.locationSize;ot++)b(D.location+ot,Z/D.locationSize,j,Y,q*W,(et+Z/D.locationSize*ot)*W,O)}else{if(k.isInstancedBufferAttribute){for(let V=0;V<D.locationSize;V++)p(D.location+V,k.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let V=0;V<D.locationSize;V++)g(D.location+V);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let V=0;V<D.locationSize;V++)b(D.location+V,Z/D.locationSize,j,Y,Z*W,Z/D.locationSize*V*W,O)}}else if(L!==void 0){let Y=L[G];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(D.location,Y);break;case 3:s.vertexAttrib3fv(D.location,Y);break;case 4:s.vertexAttrib4fv(D.location,Y);break;default:s.vertexAttrib1fv(D.location,Y)}}}}_()}function E(){M();for(let S in n){let A=n[S];for(let I in A){let C=A[I];for(let B in C)h(C[B].object),delete C[B];delete A[I]}delete n[S]}}function x(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let I in A){let C=A[I];for(let B in C)h(C[B].object),delete C[B];delete A[I]}delete n[S.id]}function v(S){for(let A in n){let I=n[A];if(I[S.id]===void 0)continue;let C=I[S.id];for(let B in C)h(C[B].object),delete C[B];delete I[S.id]}}function M(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function cv(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==fn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==dn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==qn&&!M)}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,x=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:E,maxSamples:x}}function hv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new mi,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,b=_*4,T=p.clippingState||null;c.value=T,T=h(m,d,b,f);for(let E=0;E!==b;++E)T[E]=e[E];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,T=f;b!==y;++b,T+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function uv(s){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Xs:a===Kc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hr(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jr=4,qp=[.125,.215,.35,.446,.526,.582],Qs=20,Zu=new qs,Xp=new Wt,$u=null,Ku=0,Ju=0,Qu=!1,Js=(1+Math.sqrt(5))/2,Kr=1/Js,Yp=[new H(-Js,Kr,0),new H(Js,Kr,0),new H(-Kr,0,Js),new H(Kr,0,Js),new H(0,Js,-Kr),new H(0,Js,Kr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],dv=new H,to=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=dv}=r;$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($u,Ku,Ju),this._renderer.xr.enabled=Qu,t.scissorTest=!1,Bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:_i,format:fn,colorSpace:Bs,depthBuffer:!1},i=jp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=pv(r,t,e)}return i}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Zu)}_sceneToCubeUV(t,e,n,i,r){let c=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xp),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let y=new Pn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Ee(new xi,y),p=!1,_=t.background;_?_.isColor&&(y.color.copy(_),t.background=null,p=!0):(y.color.copy(Xp),p=!0);for(let b=0;b<6;b++){let T=b%3;T===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):T===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Bl(i,T*E,b>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Xs||t.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Bl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Zu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(i-r-1)%Yp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ee(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):Qs;g>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qs}`);let p=[],_=0;for(let v=0;v<Qs;++v){let M=v/y,w=Math.exp(-M*M/2);p.push(w),v===0?_+=w:v<g&&(_+=2*w)}for(let v=0;v<p.length;v++)p[v]=p[v]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let T=this._sizeLods[i],E=3*T*(i>b-Jr?i-b+Jr:0),x=4*(this._cubeSize-T);Bl(e,E,x,3*T,2*T),c.setRenderTarget(e),c.render(u,Zu)}};function fv(s){let t=[],e=[],n=[],i=s,r=s-Jr+1+qp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Jr?c=qp[o-s+Jr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,g=2,p=1,_=new Float32Array(y*m*f),b=new Float32Array(g*m*f),T=new Float32Array(p*m*f);for(let x=0;x<f;x++){let v=x%3*2/3-1,M=x>2?0:-1,w=[v,M,0,v+2/3,M,0,v+2/3,M+1,0,v,M,0,v+2/3,M+1,0,v,M+1,0];_.set(w,y*m*x),b.set(d,g*m*x);let S=[x,x,x,x,x,x];T.set(S,p*m*x)}let E=new We;E.setAttribute("position",new Qe(_,y)),E.setAttribute("uv",new Qe(b,g)),E.setAttribute("faceIndex",new Qe(T,p)),t.push(E),i>Jr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jp(s,t,e){let n=new Vn(s,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function pv(s,t,e){let n=new Float32Array(Qs),i=new H(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Zp(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function $p(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ld(){return`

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
	`}function mv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Kc,h=c===Xs||c===Ys;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new to(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new to(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xv(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let b=0,T=_.length;b<T;b+=3){let E=_[b+0],x=_[b+1],v=_[b+2];d.push(E,x,x,v,v,E)}}else if(m!==void 0){let _=m.array;y=m.version;for(let b=0,T=_.length/3-1;b<T;b+=3){let E=b+0,x=b+1,v=b+2;d.push(E,x,x,v,v,E)}}else return;let g=new(Gu(d)?Go:Us)(d,1);g.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function yv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*y[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _v(s,t,e){let n=new WeakMap,i=new ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let T=a.attributes.position.count*b,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let x=new Float32Array(T*E*4*u),v=new ko(x,T,E,u);v.type=qn,v.needsUpdate=!0;let M=b*4;for(let S=0;S<u;S++){let A=g[S],I=p[S],C=_[S],B=T*E*4*S;for(let N=0;N<A.count;N++){let L=N*M;f===!0&&(i.fromBufferAttribute(A,N),x[B+L+0]=i.x,x[B+L+1]=i.y,x[B+L+2]=i.z,x[B+L+3]=0),m===!0&&(i.fromBufferAttribute(I,N),x[B+L+4]=i.x,x[B+L+5]=i.y,x[B+L+6]=i.z,x[B+L+7]=0),y===!0&&(i.fromBufferAttribute(C,N),x[B+L+8]=i.x,x[B+L+9]=i.y,x[B+L+10]=i.z,x[B+L+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new Dt(T,E)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function bv(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var mm=new Be,Kp=new ks(1,1),gm=new ko,xm=new kr,ym=new qo,Jp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function eo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jp[i];if(r===void 0&&(r=new Float32Array(i),Jp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ol(s,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function Ev(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;nm.set(n),s.uniformMatrix2fv(this.addr,!1,nm),Oe(e,n)}}function Av(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;em.set(n),s.uniformMatrix3fv(this.addr,!1,em),Oe(e,n)}}function Cv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;tm.set(n),s.uniformMatrix4fv(this.addr,!1,tm),Oe(e,n)}}function Rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Fv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Kp.compareFunction=ku,r=Kp):r=mm,e.setTexture2D(t||r,i)}function zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xm,i)}function Ov(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ym,i)}function kv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gm,i)}function Vv(s){switch(s){case 5126:return wv;case 35664:return Mv;case 35665:return Sv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Fv;case 36294:return Dv;case 36295:return Nv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function Hv(s,t){s.uniform1fv(this.addr,t)}function Gv(s,t){let e=eo(t,this.size,2);s.uniform2fv(this.addr,e)}function Wv(s,t){let e=eo(t,this.size,3);s.uniform3fv(this.addr,e)}function qv(s,t){let e=eo(t,this.size,4);s.uniform4fv(this.addr,e)}function Xv(s,t){let e=eo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Yv(s,t){let e=eo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jv(s,t){let e=eo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Zv(s,t){s.uniform1iv(this.addr,t)}function $v(s,t){s.uniform2iv(this.addr,t)}function Kv(s,t){s.uniform3iv(this.addr,t)}function Jv(s,t){s.uniform4iv(this.addr,t)}function Qv(s,t){s.uniform1uiv(this.addr,t)}function t_(s,t){s.uniform2uiv(this.addr,t)}function e_(s,t){s.uniform3uiv(this.addr,t)}function n_(s,t){s.uniform4uiv(this.addr,t)}function i_(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||mm,r[o])}function s_(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||xm,r[o])}function r_(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ym,r[o])}function o_(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||gm,r[o])}function a_(s){switch(s){case 5126:return Hv;case 35664:return Gv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return Yv;case 35676:return jv;case 5124:case 35670:return Zv;case 35667:case 35671:return $v;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}var ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}},nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function im(s,t){s.seq.push(t),s.map[t.id]=t}function c_(s,t,e){let n=s.name,i=n.length;for(td.lastIndex=0;;){let r=td.exec(n),o=td.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){im(e,l===void 0?new ed(a,s,t):new nd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new id(a),im(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);c_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function sm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var l_=37297,h_=0;function u_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rm=new Yt;function d_(s){se._getMatrix(rm,se.workingColorSpace,s);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case Uo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function om(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u_(s.getShaderSource(t),a)}else return r}function f_(s,t){let e=d_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p_(s,t){let e;switch(t){case bp:e="Linear";break;case wp:e="Reinhard";break;case Mp:e="Cineon";break;case Sp:e="ACESFilmic";break;case Ep:e="AgX";break;case Ap:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new H;function m_(){se.getLuminanceCoefficients(Ul);let s=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function x_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function xa(s){return s!==""}function am(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(s){return s.replace(v_,b_)}var __=new Map;function b_(s,t){let e=jt[t];if(e===void 0){let n=__.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sd(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(s){return s.replace(w_,M_)}function M_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function S_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===oa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===aa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function T_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function A_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zc:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function C_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function R_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=S_(e),l=T_(e),h=E_(e),u=A_(e),d=C_(e),f=g_(e),m=x_(r),y=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?p_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),m_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=sd(o),o=am(o,e),o=cm(o,e),a=sd(a),a=am(a,e),a=cm(a,e),o=lm(o),a=lm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+g+o,T=_+p+a,E=sm(i,i.VERTEX_SHADER,b),x=sm(i,i.FRAGMENT_SHADER,T);i.attachShader(y,E),i.attachShader(y,x),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function v(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(y)||"",C=i.getShaderInfoLog(E)||"",B=i.getShaderInfoLog(x)||"",N=I.trim(),L=C.trim(),G=B.trim(),D=!0,k=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,E,x);else{let Y=om(i,E,"vertex"),Z=om(i,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+Y+`
`+Z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||G==="")&&(k=!1);k&&(A.diagnostics={runnable:D,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(E),i.deleteShader(x),M=new Qr(i,y),w=y_(i,y)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(y,l_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=x,this}var I_=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new od(t),e.set(t,n)),n}},od=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function P_(s,t,e,n,i,r,o){let a=new Ho,c=new rd,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,A,I,C){let B=I.fog,N=C.geometry,L=w.isMeshStandardMaterial?I.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),D=G&&G.mapping===la?G.image.height:null,k=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=Y!==void 0?Y.length:0,K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let tt,j,W,O;if(k){let ce=bi[k];tt=ce.vertexShader,j=ce.fragmentShader}else tt=w.vertexShader,j=w.fragmentShader,c.update(w),W=c.getVertexShaderID(w),O=c.getFragmentShaderID(w);let V=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),et=C.isInstancedMesh===!0,ot=C.isBatchedMesh===!0,lt=!!w.map,Ut=!!w.matcap,z=!!G,Et=!!w.aoMap,ut=!!w.lightMap,wt=!!w.bumpMap,gt=!!w.normalMap,Ht=!!w.displacementMap,xt=!!w.emissiveMap,Rt=!!w.metalnessMap,ee=!!w.roughnessMap,qt=w.anisotropy>0,U=w.clearcoat>0,R=w.dispersion>0,Q=w.iridescence>0,it=w.sheen>0,at=w.transmission>0,rt=qt&&!!w.anisotropyMap,Ct=U&&!!w.clearcoatMap,dt=U&&!!w.clearcoatNormalMap,Lt=U&&!!w.clearcoatRoughnessMap,Mt=Q&&!!w.iridescenceMap,ht=Q&&!!w.iridescenceThicknessMap,_t=it&&!!w.sheenColorMap,Ot=it&&!!w.sheenRoughnessMap,Bt=!!w.specularMap,St=!!w.specularColorMap,Zt=!!w.specularIntensityMap,X=at&&!!w.transmissionMap,mt=at&&!!w.thicknessMap,yt=!!w.gradientMap,It=!!w.alphaMap,ft=w.alphaTest>0,ct=!!w.alphaHash,Nt=!!w.extensions,Xt=Hi;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xt=s.toneMapping);let ye={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:tt,fragmentShader:j,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:O,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ot,batchingColor:ot&&C._colorsTexture!==null,instancing:et,instancingColor:et&&C.instanceColor!==null,instancingMorph:et&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Bs,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:Ut,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:D,aoMap:Et,lightMap:ut,bumpMap:wt,normalMap:gt,displacementMap:d&&Ht,emissiveMap:xt,normalMapObjectSpace:gt&&w.normalMapType===Lp,normalMapTangentSpace:gt&&w.normalMapType===Dl,metalnessMap:Rt,roughnessMap:ee,anisotropy:qt,anisotropyMap:rt,clearcoat:U,clearcoatMap:Ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:Lt,dispersion:R,iridescence:Q,iridescenceMap:Mt,iridescenceThicknessMap:ht,sheen:it,sheenColorMap:_t,sheenRoughnessMap:Ot,specularMap:Bt,specularColorMap:St,specularIntensityMap:Zt,transmission:at,transmissionMap:X,thicknessMap:mt,gradientMap:yt,opaque:w.transparent===!1&&w.blending===Ds&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:ct,combine:w.combine,mapUv:lt&&y(w.map.channel),aoMapUv:Et&&y(w.aoMap.channel),lightMapUv:ut&&y(w.lightMap.channel),bumpMapUv:wt&&y(w.bumpMap.channel),normalMapUv:gt&&y(w.normalMap.channel),displacementMapUv:Ht&&y(w.displacementMap.channel),emissiveMapUv:xt&&y(w.emissiveMap.channel),metalnessMapUv:Rt&&y(w.metalnessMap.channel),roughnessMapUv:ee&&y(w.roughnessMap.channel),anisotropyMapUv:rt&&y(w.anisotropyMap.channel),clearcoatMapUv:Ct&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&y(w.sheenRoughnessMap.channel),specularMapUv:Bt&&y(w.specularMap.channel),specularColorMapUv:St&&y(w.specularColorMap.channel),specularIntensityMapUv:Zt&&y(w.specularIntensityMap.channel),transmissionMapUv:X&&y(w.transmissionMap.channel),thicknessMapUv:mt&&y(w.thicknessMap.channel),alphaMapUv:It&&y(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||qt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(lt||It),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xt,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:xt&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)S.push(A),S.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(_(S,w),b(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function b(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function T(w){let S=m[w.type],A;if(S){let I=bi[S];A=Gp.clone(I.uniforms)}else A=w.uniforms;return A}function E(w,S){let A;for(let I=0,C=h.length;I<C;I++){let B=h[I];if(B.cacheKey===S){A=B,++A.usedTimes;break}}return A===void 0&&(A=new R_(s,S,w,r),h.push(A)),A}function x(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function v(w){c.remove(w)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:x,releaseShaderCache:v,programs:h,dispose:M}}function L_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function F_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function um(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,y,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),t++,p}function a(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,y,g){let p=o(u,d,f,m,y,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||F_),n.length>1&&n.sort(d||um),i.length>1&&i.sort(d||um)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function D_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new dm,s.set(n,[o])):i>=r.length?(o=new dm,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function N_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Wt};break;case"SpotLight":e={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function B_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var U_=0;function z_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function O_(s){let t=new N_,e=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let i=new H,r=new Jt,o=new Jt;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,_=0,b=0,T=0,E=0,x=0,v=0;l.sort(z_);for(let w=0,S=l.length;w<S;w++){let A=l[w],I=A.color,C=A.intensity,B=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*C,u+=I.g*C,d+=I.b*C;else if(A.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(A.sh.coefficients[L],C);v++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=A.shadow.matrix,_++}n.directional[f]=L,f++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(I).multiplyScalar(C),L.distance=B,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,n.spot[y]=L;let G=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,G.updateMatrices(A),A.castShadow&&x++),n.spotLightMatrix[y]=G.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.spotShadow[y]=D,n.spotShadowMap[y]=N,T++}y++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(I).multiplyScalar(C),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=L,g++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=A.shadow.matrix,b++}n.point[m]=L,m++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(C),L.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[p]=L,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let M=n.hash;(M.directionalLength!==f||M.pointLength!==m||M.spotLength!==y||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==_||M.numPointShadows!==b||M.numSpotShadows!==T||M.numSpotMaps!==E||M.numLightProbes!==v)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=T+E-x,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=v,M.directionalLength=f,M.pointLength=m,M.spotLength=y,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=_,M.numPointShadows=b,M.numSpotShadows=T,M.numSpotMaps=E,M.numLightProbes=v,n.version=U_++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(b.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function fm(s){let t=new O_(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function k_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new fm(s),t.set(i,[a])):r>=o.length?(a=new fm(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function G_(s,t,e){let n=new qr,i=new Dt,r=new Dt,o=new ae,a=new Rc({depthPacking:Pp}),c=new Ic,l={},h=e.maxTextureSize,u={[zi]:un,[un]:zi,[en]:en},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:V_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ee(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let p=this.type;this.render=function(x,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Vi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=p!==yi&&this.type===yi,B=p===yi&&this.type!==yi;for(let N=0,L=x.length;N<L;N++){let G=x[N],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let k=D.getFrameExtents();if(i.multiply(k),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,D.mapSize.y=r.y)),D.map===null||C===!0||B===!0){let Z=this.type!==yi?{minFilter:bn,magFilter:bn}:{};D.map!==null&&D.map.dispose(),D.map=new Vn(i.x,i.y,Z),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let Y=D.getViewportCount();for(let Z=0;Z<Y;Z++){let K=D.getViewport(Z);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(o),D.updateMatrices(G,Z),n=D.getFrustum(),T(v,M,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===yi&&_(D,M),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,A)};function _(x,v){let M=t.update(y);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Vn(i.x,i.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,s.setRenderTarget(x.mapPass),s.clear(),s.renderBufferDirect(v,null,M,d,y,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,s.setRenderTarget(x.map),s.clear(),s.renderBufferDirect(v,null,M,f,y,null)}function b(x,v,M,w){let S=null,A=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(A!==void 0)S=A;else if(S=M.isPointLight===!0?c:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=S.uuid,C=v.uuid,B=l[I];B===void 0&&(B={},l[I]=B);let N=B[C];N===void 0&&(N=S.clone(),B[C]=N,v.addEventListener("dispose",E)),S=N}if(S.visible=v.visible,S.wireframe=v.wireframe,w===yi?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:u[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=M}return S}function T(x,v,M,w,S){if(x.visible===!1)return;if(x.layers.test(v.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&S===yi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let C=t.update(x),B=x.material;if(Array.isArray(B)){let N=C.groups;for(let L=0,G=N.length;L<G;L++){let D=N[L],k=B[D.materialIndex];if(k&&k.visible){let Y=b(x,k,w,S);x.onBeforeShadow(s,x,v,M,C,Y,D),s.renderBufferDirect(M,null,C,Y,x,D),x.onAfterShadow(s,x,v,M,C,Y,D)}}}else if(B.visible){let N=b(x,B,w,S);x.onBeforeShadow(s,x,v,M,C,N,null),s.renderBufferDirect(M,null,C,N,x,null),x.onAfterShadow(s,x,v,M,C,N,null)}}let I=x.children;for(let C=0,B=I.length;C<B;C++)T(I[C],v,M,w,S)}function E(x){x.target.removeEventListener("dispose",E);for(let M in l){let w=l[M],S=x.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var W_={[Hc]:Gc,[Wc]:Yc,[qc]:jc,[Ns]:Xc,[Gc]:Hc,[Yc]:Wc,[jc]:qc,[Xc]:Ns};function q_(s,t){function e(){let X=!1,mt=new ae,yt=null,It=new ae(0,0,0,0);return{setMask:function(ft){yt!==ft&&!X&&(s.colorMask(ft,ft,ft,ft),yt=ft)},setLocked:function(ft){X=ft},setClear:function(ft,ct,Nt,Xt,ye){ye===!0&&(ft*=Xt,ct*=Xt,Nt*=Xt),mt.set(ft,ct,Nt,Xt),It.equals(mt)===!1&&(s.clearColor(ft,ct,Nt,Xt),It.copy(mt))},reset:function(){X=!1,yt=null,It.set(-1,0,0,0)}}}function n(){let X=!1,mt=!1,yt=null,It=null,ft=null;return{setReversed:function(ct){if(mt!==ct){let Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),mt=ct;let Xt=ft;ft=null,this.setClear(Xt)}},getReversed:function(){return mt},setTest:function(ct){ct?V(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(ct){yt!==ct&&!X&&(s.depthMask(ct),yt=ct)},setFunc:function(ct){if(mt&&(ct=W_[ct]),It!==ct){switch(ct){case Hc:s.depthFunc(s.NEVER);break;case Gc:s.depthFunc(s.ALWAYS);break;case Wc:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case qc:s.depthFunc(s.EQUAL);break;case Xc:s.depthFunc(s.GEQUAL);break;case Yc:s.depthFunc(s.GREATER);break;case jc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}It=ct}},setLocked:function(ct){X=ct},setClear:function(ct){ft!==ct&&(mt&&(ct=1-ct),s.clearDepth(ct),ft=ct)},reset:function(){X=!1,yt=null,It=null,ft=null,mt=!1}}}function i(){let X=!1,mt=null,yt=null,It=null,ft=null,ct=null,Nt=null,Xt=null,ye=null;return{setTest:function(ce){X||(ce?V(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!X&&(s.stencilMask(ce),mt=ce)},setFunc:function(ce,Pi,fi){(yt!==ce||It!==Pi||ft!==fi)&&(s.stencilFunc(ce,Pi,fi),yt=ce,It=Pi,ft=fi)},setOp:function(ce,Pi,fi){(ct!==ce||Nt!==Pi||Xt!==fi)&&(s.stencilOp(ce,Pi,fi),ct=ce,Nt=Pi,Xt=fi)},setLocked:function(ce){X=ce},setClear:function(ce){ye!==ce&&(s.clearStencil(ce),ye=ce)},reset:function(){X=!1,mt=null,yt=null,It=null,ft=null,ct=null,Nt=null,Xt=null,ye=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,_=null,b=null,T=null,E=null,x=null,v=new Wt(0,0,0),M=0,w=!1,S=null,A=null,I=null,C=null,B=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=G>=2);let k=null,Y={},Z=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),tt=new ae().fromArray(Z),j=new ae().fromArray(K);function W(X,mt,yt,It){let ft=new Uint8Array(4),ct=s.createTexture();s.bindTexture(X,ct),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<yt;Nt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,It,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(mt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ct}let O={};O[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(s.DEPTH_TEST),o.setFunc(Ns),wt(!1),gt(Cu),V(s.CULL_FACE),Et(Vi);function V(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function q(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function et(X,mt){return u[X]!==mt?(s.bindFramebuffer(X,mt),u[X]=mt,X===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),X===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function ot(X,mt){let yt=f,It=!1;if(X){yt=d.get(mt),yt===void 0&&(yt=[],d.set(mt,yt));let ft=X.textures;if(yt.length!==ft.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Nt=ft.length;ct<Nt;ct++)yt[ct]=s.COLOR_ATTACHMENT0+ct;yt.length=ft.length,It=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,It=!0);It&&s.drawBuffers(yt)}function lt(X){return m!==X?(s.useProgram(X),m=X,!0):!1}let Ut={[ls]:s.FUNC_ADD,[np]:s.FUNC_SUBTRACT,[ip]:s.FUNC_REVERSE_SUBTRACT};Ut[sp]=s.MIN,Ut[rp]=s.MAX;let z={[op]:s.ZERO,[ap]:s.ONE,[cp]:s.SRC_COLOR,[mc]:s.SRC_ALPHA,[pp]:s.SRC_ALPHA_SATURATE,[dp]:s.DST_COLOR,[hp]:s.DST_ALPHA,[lp]:s.ONE_MINUS_SRC_COLOR,[gc]:s.ONE_MINUS_SRC_ALPHA,[fp]:s.ONE_MINUS_DST_COLOR,[up]:s.ONE_MINUS_DST_ALPHA,[mp]:s.CONSTANT_COLOR,[gp]:s.ONE_MINUS_CONSTANT_COLOR,[xp]:s.CONSTANT_ALPHA,[yp]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(X,mt,yt,It,ft,ct,Nt,Xt,ye,ce){if(X===Vi){y===!0&&(q(s.BLEND),y=!1);return}if(y===!1&&(V(s.BLEND),y=!0),X!==ep){if(X!==g||ce!==w){if((p!==ls||T!==ls)&&(s.blendEquation(s.FUNC_ADD),p=ls,T=ls),ce)switch(X){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFunc(s.ONE,s.ONE);break;case Iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ca:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,b=null,E=null,x=null,v.set(0,0,0),M=0,g=X,w=ce}return}ft=ft||mt,ct=ct||yt,Nt=Nt||It,(mt!==p||ft!==T)&&(s.blendEquationSeparate(Ut[mt],Ut[ft]),p=mt,T=ft),(yt!==_||It!==b||ct!==E||Nt!==x)&&(s.blendFuncSeparate(z[yt],z[It],z[ct],z[Nt]),_=yt,b=It,E=ct,x=Nt),(Xt.equals(v)===!1||ye!==M)&&(s.blendColor(Xt.r,Xt.g,Xt.b,ye),v.copy(Xt),M=ye),g=X,w=!1}function ut(X,mt){X.side===en?q(s.CULL_FACE):V(s.CULL_FACE);let yt=X.side===un;mt&&(yt=!yt),wt(yt),X.blending===Ds&&X.transparent===!1?Et(Vi):Et(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let It=X.stencilWrite;a.setTest(It),It&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(X){S!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),S=X)}function gt(X){X!==Qf?(V(s.CULL_FACE),X!==A&&(X===Cu?s.cullFace(s.BACK):X===tp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),A=X}function Ht(X){X!==I&&(L&&s.lineWidth(X),I=X)}function xt(X,mt,yt){X?(V(s.POLYGON_OFFSET_FILL),(C!==mt||B!==yt)&&(s.polygonOffset(mt,yt),C=mt,B=yt)):q(s.POLYGON_OFFSET_FILL)}function Rt(X){X?V(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function ee(X){X===void 0&&(X=s.TEXTURE0+N-1),k!==X&&(s.activeTexture(X),k=X)}function qt(X,mt,yt){yt===void 0&&(k===null?yt=s.TEXTURE0+N-1:yt=k);let It=Y[yt];It===void 0&&(It={type:void 0,texture:void 0},Y[yt]=It),(It.type!==X||It.texture!==mt)&&(k!==yt&&(s.activeTexture(yt),k=yt),s.bindTexture(X,mt||O[X]),It.type=X,It.texture=mt)}function U(){let X=Y[k];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(X){tt.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),tt.copy(X))}function Ot(X){j.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function Bt(X,mt){let yt=l.get(mt);yt===void 0&&(yt=new WeakMap,l.set(mt,yt));let It=yt.get(X);It===void 0&&(It=s.getUniformBlockIndex(mt,X.name),yt.set(X,It))}function St(X,mt){let It=l.get(mt).get(X);c.get(mt)!==It&&(s.uniformBlockBinding(mt,It,X.__bindingPointIndex),c.set(mt,It))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,Y={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,_=null,b=null,T=null,E=null,x=null,v=new Wt(0,0,0),M=0,w=!1,S=null,A=null,I=null,C=null,B=null,tt.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:q,bindFramebuffer:et,drawBuffers:ot,useProgram:lt,setBlending:Et,setMaterial:ut,setFlipSided:wt,setCullFace:gt,setLineWidth:Ht,setPolygonOffset:xt,setScissorTest:Rt,activeTexture:ee,bindTexture:qt,unbindTexture:U,compressedTexImage2D:R,compressedTexImage3D:Q,texImage2D:Mt,texImage3D:ht,updateUBOMapping:Bt,uniformBlockBinding:St,texStorage2D:dt,texStorage3D:Lt,texSubImage2D:it,texSubImage3D:at,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ct,scissor:_t,viewport:Ot,reset:Zt}}function X_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return f?new OffscreenCanvas(U,R):Oo("canvas")}function y(U,R,Q){let it=1,at=qt(U);if((at.width>Q||at.height>Q)&&(it=Q/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let rt=Math.floor(it*at.width),Ct=Math.floor(it*at.height);u===void 0&&(u=m(rt,Ct));let dt=R?m(rt,Ct):u;return dt.width=rt,dt.height=Ct,dt.getContext("2d").drawImage(U,0,0,rt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+rt+"x"+Ct+")."),dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,R,Q,it,at=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let rt=R;if(R===s.RED&&(Q===s.FLOAT&&(rt=s.R32F),Q===s.HALF_FLOAT&&(rt=s.R16F),Q===s.UNSIGNED_BYTE&&(rt=s.R8)),R===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(rt=s.R8UI),Q===s.UNSIGNED_SHORT&&(rt=s.R16UI),Q===s.UNSIGNED_INT&&(rt=s.R32UI),Q===s.BYTE&&(rt=s.R8I),Q===s.SHORT&&(rt=s.R16I),Q===s.INT&&(rt=s.R32I)),R===s.RG&&(Q===s.FLOAT&&(rt=s.RG32F),Q===s.HALF_FLOAT&&(rt=s.RG16F),Q===s.UNSIGNED_BYTE&&(rt=s.RG8)),R===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(rt=s.RG8UI),Q===s.UNSIGNED_SHORT&&(rt=s.RG16UI),Q===s.UNSIGNED_INT&&(rt=s.RG32UI),Q===s.BYTE&&(rt=s.RG8I),Q===s.SHORT&&(rt=s.RG16I),Q===s.INT&&(rt=s.RG32I)),R===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),Q===s.UNSIGNED_INT&&(rt=s.RGB32UI),Q===s.BYTE&&(rt=s.RGB8I),Q===s.SHORT&&(rt=s.RGB16I),Q===s.INT&&(rt=s.RGB32I)),R===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),Q===s.UNSIGNED_INT&&(rt=s.RGBA32UI),Q===s.BYTE&&(rt=s.RGBA8I),Q===s.SHORT&&(rt=s.RGBA16I),Q===s.INT&&(rt=s.RGBA32I)),R===s.RGB&&(Q===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),R===s.RGBA){let Ct=at?Uo:se.getTransfer(it);Q===s.FLOAT&&(rt=s.RGBA32F),Q===s.HALF_FLOAT&&(rt=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(rt=Ct===ue?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function T(U,R){let Q;return U?R===null||R===vi||R===Zr?Q=s.DEPTH24_STENCIL8:R===qn?Q=s.DEPTH32F_STENCIL8:R===jr&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vi||R===Zr?Q=s.DEPTH_COMPONENT24:R===qn?Q=s.DEPTH_COMPONENT32F:R===jr&&(Q=s.DEPTH_COMPONENT16),Q}function E(U,R){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==cn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function x(U){let R=U.target;R.removeEventListener("dispose",x),M(R),R.isVideoTexture&&h.delete(R)}function v(U){let R=U.target;R.removeEventListener("dispose",v),S(R)}function M(U){let R=n.get(U);if(R.__webglInit===void 0)return;let Q=U.source,it=d.get(Q);if(it){let at=it[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(U),Object.keys(it).length===0&&d.delete(Q)}n.remove(U)}function w(U){let R=n.get(U);s.deleteTexture(R.__webglTexture);let Q=U.source,it=d.get(Q);delete it[R.__cacheKey],o.memory.textures--}function S(U){let R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let at=0;at<R.__webglFramebuffer[it].length;at++)s.deleteFramebuffer(R.__webglFramebuffer[it][at]);else s.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)s.deleteFramebuffer(R.__webglFramebuffer[it]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Q=U.textures;for(let it=0,at=Q.length;it<at;it++){let rt=n.get(Q[it]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(Q[it])}n.remove(U)}let A=0;function I(){A=0}function C(){let U=A;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),A+=1,U}function B(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function N(U,R){let Q=n.get(U);if(U.isVideoTexture&&Rt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(Q,U,R);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+R)}function L(U,R){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){O(Q,U,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+R)}function G(U,R){let Q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){O(Q,U,R);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+R)}function D(U,R){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){V(Q,U,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+R)}let k={[gi]:s.REPEAT,[cs]:s.CLAMP_TO_EDGE,[xc]:s.MIRRORED_REPEAT},Y={[bn]:s.NEAREST,[Rp]:s.NEAREST_MIPMAP_NEAREST,[ha]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Jc]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},Z={[Fp]:s.NEVER,[Op]:s.ALWAYS,[Dp]:s.LESS,[ku]:s.LEQUAL,[Np]:s.EQUAL,[zp]:s.GEQUAL,[Bp]:s.GREATER,[Up]:s.NOTEQUAL};function K(U,R){if(R.type===qn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===cn||R.magFilter===Jc||R.magFilter===ha||R.magFilter===Wn||R.minFilter===cn||R.minFilter===Jc||R.minFilter===ha||R.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,k[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,k[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,k[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,Y[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,Y[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,Z[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===bn||R.minFilter!==ha&&R.minFilter!==Wn||R.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function tt(U,R){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",x));let it=R.source,at=d.get(it);at===void 0&&(at={},d.set(it,at));let rt=B(R);if(rt!==U.__cacheKey){at[rt]===void 0&&(at[rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),at[rt].usedTimes++;let Ct=at[U.__cacheKey];Ct!==void 0&&(at[U.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(R)),U.__cacheKey=rt,U.__webglTexture=at[rt].texture}return Q}function j(U,R,Q){return Math.floor(Math.floor(U/Q)/R)}function W(U,R,Q,it){let rt=U.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,Q,it,R.data);else{rt.sort((ht,_t)=>ht.start-_t.start);let Ct=0;for(let ht=1;ht<rt.length;ht++){let _t=rt[Ct],Ot=rt[ht],Bt=_t.start+_t.count,St=j(Ot.start,R.width,4),Zt=j(_t.start,R.width,4);Ot.start<=Bt+1&&St===Zt&&j(Ot.start+Ot.count-1,R.width,4)===St?_t.count=Math.max(_t.count,Ot.start+Ot.count-_t.start):(++Ct,rt[Ct]=Ot)}rt.length=Ct+1;let dt=s.getParameter(s.UNPACK_ROW_LENGTH),Lt=s.getParameter(s.UNPACK_SKIP_PIXELS),Mt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ht=0,_t=rt.length;ht<_t;ht++){let Ot=rt[ht],Bt=Math.floor(Ot.start/4),St=Math.ceil(Ot.count/4),Zt=Bt%R.width,X=Math.floor(Bt/R.width),mt=St,yt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Zt),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),e.texSubImage2D(s.TEXTURE_2D,0,Zt,X,mt,yt,Q,it,R.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,dt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function O(U,R,Q){let it=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(it=s.TEXTURE_3D);let at=tt(U,R),rt=R.source;e.bindTexture(it,U.__webglTexture,s.TEXTURE0+Q);let Ct=n.get(rt);if(rt.version!==Ct.__version||at===!0){e.activeTexture(s.TEXTURE0+Q);let dt=se.getPrimaries(se.workingColorSpace),Lt=R.colorSpace===ai?null:se.getPrimaries(R.colorSpace),Mt=R.colorSpace===ai||dt===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let ht=y(R.image,!1,i.maxTextureSize);ht=ee(R,ht);let _t=r.convert(R.format,R.colorSpace),Ot=r.convert(R.type),Bt=b(R.internalFormat,_t,Ot,R.colorSpace,R.isVideoTexture);K(it,R);let St,Zt=R.mipmaps,X=R.isVideoTexture!==!0,mt=Ct.__version===void 0||at===!0,yt=rt.dataReady,It=E(R,ht);if(R.isDepthTexture)Bt=T(R.format===$r,R.type),mt&&(X?e.texStorage2D(s.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,_t,Ot,null));else if(R.isDataTexture)if(Zt.length>0){X&&mt&&e.texStorage2D(s.TEXTURE_2D,It,Bt,Zt[0].width,Zt[0].height);for(let ft=0,ct=Zt.length;ft<ct;ft++)St=Zt[ft],X?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,St.width,St.height,_t,Ot,St.data):e.texImage2D(s.TEXTURE_2D,ft,Bt,St.width,St.height,0,_t,Ot,St.data);R.generateMipmaps=!1}else X?(mt&&e.texStorage2D(s.TEXTURE_2D,It,Bt,ht.width,ht.height),yt&&W(R,ht,_t,Ot)):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,_t,Ot,ht.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){X&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Bt,Zt[0].width,Zt[0].height,ht.depth);for(let ft=0,ct=Zt.length;ft<ct;ft++)if(St=Zt[ft],R.format!==fn)if(_t!==null)if(X){if(yt)if(R.layerUpdates.size>0){let Nt=ju(St.width,St.height,R.format,R.type);for(let Xt of R.layerUpdates){let ye=St.data.subarray(Xt*Nt/St.data.BYTES_PER_ELEMENT,(Xt+1)*Nt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,Xt,St.width,St.height,1,_t,ye)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,ht.depth,_t,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,Bt,St.width,St.height,ht.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,ht.depth,_t,Ot,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,Bt,St.width,St.height,ht.depth,0,_t,Ot,St.data)}else{X&&mt&&e.texStorage2D(s.TEXTURE_2D,It,Bt,Zt[0].width,Zt[0].height);for(let ft=0,ct=Zt.length;ft<ct;ft++)St=Zt[ft],R.format!==fn?_t!==null?X?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,St.width,St.height,_t,St.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,Bt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,St.width,St.height,_t,Ot,St.data):e.texImage2D(s.TEXTURE_2D,ft,Bt,St.width,St.height,0,_t,Ot,St.data)}else if(R.isDataArrayTexture)if(X){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,Bt,ht.width,ht.height,ht.depth),yt)if(R.layerUpdates.size>0){let ft=ju(ht.width,ht.height,R.format,R.type);for(let ct of R.layerUpdates){let Nt=ht.data.subarray(ct*ft/ht.data.BYTES_PER_ELEMENT,(ct+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,ht.width,ht.height,1,_t,Ot,Nt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,_t,Ot,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,_t,Ot,ht.data);else if(R.isData3DTexture)X?(mt&&e.texStorage3D(s.TEXTURE_3D,It,Bt,ht.width,ht.height,ht.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,_t,Ot,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,_t,Ot,ht.data);else if(R.isFramebufferTexture){if(mt)if(X)e.texStorage2D(s.TEXTURE_2D,It,Bt,ht.width,ht.height);else{let ft=ht.width,ct=ht.height;for(let Nt=0;Nt<It;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,Bt,ft,ct,0,_t,Ot,null),ft>>=1,ct>>=1}}else if(Zt.length>0){if(X&&mt){let ft=qt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,It,Bt,ft.width,ft.height)}for(let ft=0,ct=Zt.length;ft<ct;ft++)St=Zt[ft],X?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,_t,Ot,St):e.texImage2D(s.TEXTURE_2D,ft,Bt,_t,Ot,St);R.generateMipmaps=!1}else if(X){if(mt){let ft=qt(ht);e.texStorage2D(s.TEXTURE_2D,It,Bt,ft.width,ft.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Ot,ht)}else e.texImage2D(s.TEXTURE_2D,0,Bt,_t,Ot,ht);g(R)&&p(it),Ct.__version=rt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function V(U,R,Q){if(R.image.length!==6)return;let it=tt(U,R),at=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Q);let rt=n.get(at);if(at.version!==rt.__version||it===!0){e.activeTexture(s.TEXTURE0+Q);let Ct=se.getPrimaries(se.workingColorSpace),dt=R.colorSpace===ai?null:se.getPrimaries(R.colorSpace),Lt=R.colorSpace===ai||Ct===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Mt=R.isCompressedTexture||R.image[0].isCompressedTexture,ht=R.image[0]&&R.image[0].isDataTexture,_t=[];for(let ct=0;ct<6;ct++)!Mt&&!ht?_t[ct]=y(R.image[ct],!0,i.maxCubemapSize):_t[ct]=ht?R.image[ct].image:R.image[ct],_t[ct]=ee(R,_t[ct]);let Ot=_t[0],Bt=r.convert(R.format,R.colorSpace),St=r.convert(R.type),Zt=b(R.internalFormat,Bt,St,R.colorSpace),X=R.isVideoTexture!==!0,mt=rt.__version===void 0||it===!0,yt=at.dataReady,It=E(R,Ot);K(s.TEXTURE_CUBE_MAP,R);let ft;if(Mt){X&&mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Zt,Ot.width,Ot.height);for(let ct=0;ct<6;ct++){ft=_t[ct].mipmaps;for(let Nt=0;Nt<ft.length;Nt++){let Xt=ft[Nt];R.format!==fn?Bt!==null?X?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Xt.width,Xt.height,Bt,Xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Zt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Xt.width,Xt.height,Bt,St,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Zt,Xt.width,Xt.height,0,Bt,St,Xt.data)}}}else{if(ft=R.mipmaps,X&&mt){ft.length>0&&It++;let ct=qt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,Zt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ht){X?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,_t[ct].width,_t[ct].height,Bt,St,_t[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Zt,_t[ct].width,_t[ct].height,0,Bt,St,_t[ct].data);for(let Nt=0;Nt<ft.length;Nt++){let ye=ft[Nt].image[ct].image;X?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,ye.width,ye.height,Bt,St,ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Zt,ye.width,ye.height,0,Bt,St,ye.data)}}else{X?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Bt,St,_t[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Zt,Bt,St,_t[ct]);for(let Nt=0;Nt<ft.length;Nt++){let Xt=ft[Nt];X?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,Bt,St,Xt.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Zt,Bt,St,Xt.image[ct])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),rt.__version=at.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function q(U,R,Q,it,at,rt){let Ct=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),Lt=b(Q.internalFormat,Ct,dt,Q.colorSpace),Mt=n.get(R),ht=n.get(Q);if(ht.__renderTarget=R,!Mt.__hasExternalTextures){let _t=Math.max(1,R.width>>rt),Ot=Math.max(1,R.height>>rt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,rt,Lt,_t,Ot,R.depth,0,Ct,dt,null):e.texImage2D(at,rt,Lt,_t,Ot,0,Ct,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),xt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,at,ht.__webglTexture,0,Ht(R)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,at,ht.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(U,R,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){let it=R.depthTexture,at=it&&it.isDepthTexture?it.type:null,rt=T(R.stencilBuffer,at),Ct=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=Ht(R);xt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,rt,R.width,R.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,rt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,rt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,U)}else{let it=R.textures;for(let at=0;at<it.length;at++){let rt=it[at],Ct=r.convert(rt.format,rt.colorSpace),dt=r.convert(rt.type),Lt=b(rt.internalFormat,Ct,dt,rt.colorSpace),Mt=Ht(R);Q&&xt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,Lt,R.width,R.height):xt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,Lt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ot(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(R.depthTexture);it.__renderTarget=R,(!it.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let at=it.__webglTexture,rt=Ht(R);if(R.depthTexture.format===Br)xt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(R.depthTexture.format===$r)xt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function lt(U){let R=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let it=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),it){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=it}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let it=U.texture.mipmaps;it&&it.length>0?ot(R.__webglFramebuffer[0],U):ot(R.__webglFramebuffer,U)}else if(Q){R.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[it]),R.__webglDepthbuffer[it]===void 0)R.__webglDepthbuffer[it]=s.createRenderbuffer(),et(R.__webglDepthbuffer[it],U,!1);else{let at=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,rt)}}else{let it=U.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),et(R.__webglDepthbuffer,U,!1);else{let at=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,rt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(U,R,Q){let it=n.get(U);R!==void 0&&q(it.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&lt(U)}function z(U){let R=U.texture,Q=n.get(U),it=n.get(R);U.addEventListener("dispose",v);let at=U.textures,rt=U.isWebGLCubeRenderTarget===!0,Ct=at.length>1;if(Ct||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=R.version,o.memory.textures++),rt){Q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[dt]=[];for(let Lt=0;Lt<R.mipmaps.length;Lt++)Q.__webglFramebuffer[dt][Lt]=s.createFramebuffer()}else Q.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)Q.__webglFramebuffer[dt]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let dt=0,Lt=at.length;dt<Lt;dt++){let Mt=n.get(at[dt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&xt(U)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){let Lt=at[dt];Q.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[dt]);let Mt=r.convert(Lt.format,Lt.colorSpace),ht=r.convert(Lt.type),_t=b(Lt.internalFormat,Mt,ht,Lt.colorSpace,U.isXRRenderTarget===!0),Ot=Ht(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,_t,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,Q.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),et(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),K(s.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)q(Q.__webglFramebuffer[dt][Lt],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Lt);else q(Q.__webglFramebuffer[dt],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(R)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,Lt=at.length;dt<Lt;dt++){let Mt=at[dt],ht=n.get(Mt),_t=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,ht.__webglTexture),K(_t,Mt),q(Q.__webglFramebuffer,U,Mt,s.COLOR_ATTACHMENT0+dt,_t,0),g(Mt)&&p(_t)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),K(dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Lt=0;Lt<R.mipmaps.length;Lt++)q(Q.__webglFramebuffer[Lt],U,R,s.COLOR_ATTACHMENT0,dt,Lt);else q(Q.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,dt,0);g(R)&&p(dt),e.unbindTexture()}U.depthBuffer&&lt(U)}function Et(U){let R=U.textures;for(let Q=0,it=R.length;Q<it;Q++){let at=R[Q];if(g(at)){let rt=_(U),Ct=n.get(at).__webglTexture;e.bindTexture(rt,Ct),p(rt),e.unbindTexture()}}}let ut=[],wt=[];function gt(U){if(U.samples>0){if(xt(U)===!1){let R=U.textures,Q=U.width,it=U.height,at=s.COLOR_BUFFER_BIT,rt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(U),dt=R.length>1;if(dt)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Lt=U.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let ht=n.get(R[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,Q,it,0,0,Q,it,at,s.NEAREST),c===!0&&(ut.length=0,wt.length=0,ut.push(s.COLOR_ATTACHMENT0+Mt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ut.push(rt),wt.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,wt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let ht=n.get(R[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ht(U){return Math.min(i.maxSamples,U.samples)}function xt(U){let R=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Rt(U){let R=o.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function ee(U,R){let Q=U.colorSpace,it=U.format,at=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Bs&&Q!==ai&&(se.getTransfer(Q)===ue?(it!==fn||at!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),R}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=Ut,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=xt}function Y_(s,t){function e(n,i=ai){let r,o=se.getTransfer(i);if(n===dn)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return s.BYTE;if(n===Du)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===Qc)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===_i)return s.HALF_FLOAT;if(n===Uu)return s.ALPHA;if(n===zu)return s.RGB;if(n===fn)return s.RGBA;if(n===Br)return s.DEPTH_COMPONENT;if(n===$r)return s.DEPTH_STENCIL;if(n===nl)return s.RED;if(n===il)return s.RED_INTEGER;if(n===Ou)return s.RG;if(n===sl)return s.RG_INTEGER;if(n===rl)return s.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===_l||n===bl||n===wl||n===Ml||n===Sl||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:j_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Oi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new ad,p={},_=e.getContextAttributes(),b=null,T=null,E=[],x=[],v=new Dt,M=null,w=new Ye;w.viewport=new ae;let S=new Ye;S.viewport=new ae;let A=[w,S],I=new Vc,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let V=E[O];return V===void 0&&(V=new Gr,E[O]=V),V.getTargetRaySpace()},this.getControllerGrip=function(O){let V=E[O];return V===void 0&&(V=new Gr,E[O]=V),V.getGripSpace()},this.getHand=function(O){let V=E[O];return V===void 0&&(V=new Gr,E[O]=V),V.getHandSpace()};function N(O){let V=x.indexOf(O.inputSource);if(V===-1)return;let q=E[V];q!==void 0&&(q.update(O.inputSource,O.frame,l||o),q.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",G);for(let O=0;O<E.length;O++){let V=x[O];V!==null&&(x[O]=null,E[O].disconnect(V))}C=null,B=null,g.reset();for(let O in p)delete p[O];t.setRenderTarget(b),f=null,d=null,u=null,i=null,T=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",L),i.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,et=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=_.stencil?$r:Br,et=_.stencil?Zr:vi);let lt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Vn(d.textureWidth,d.textureHeight,{format:fn,type:dn,depthTexture:new ks(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Vn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(O){for(let V=0;V<O.removed.length;V++){let q=O.removed[V],et=x.indexOf(q);et>=0&&(x[et]=null,E[et].disconnect(q))}for(let V=0;V<O.added.length;V++){let q=O.added[V],et=x.indexOf(q);if(et===-1){for(let lt=0;lt<E.length;lt++)if(lt>=x.length){x.push(q),et=lt;break}else if(x[lt]===null){x[lt]=q,et=lt;break}if(et===-1)break}let ot=E[et];ot&&ot.connect(q)}}let D=new H,k=new H;function Y(O,V,q){D.setFromMatrixPosition(V.matrixWorld),k.setFromMatrixPosition(q.matrixWorld);let et=D.distanceTo(k),ot=V.projectionMatrix.elements,lt=q.projectionMatrix.elements,Ut=ot[14]/(ot[10]-1),z=ot[14]/(ot[10]+1),Et=(ot[9]+1)/ot[5],ut=(ot[9]-1)/ot[5],wt=(ot[8]-1)/ot[0],gt=(lt[8]+1)/lt[0],Ht=Ut*wt,xt=Ut*gt,Rt=et/(-wt+gt),ee=Rt*-wt;if(V.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ee),O.translateZ(Rt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ot[10]===-1)O.projectionMatrix.copy(V.projectionMatrix),O.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let qt=Ut+Rt,U=z+Rt,R=Ht-ee,Q=xt+(et-ee),it=Et*z/U*qt,at=ut*z/U*qt;O.projectionMatrix.makePerspective(R,Q,it,at,qt,U),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Z(O,V){V===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(V.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let V=O.near,q=O.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(q=g.depthFar)),I.near=S.near=w.near=V,I.far=S.far=w.far=q,(C!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,B=I.far),I.layers.mask=O.layers.mask|6,w.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let et=O.parent,ot=I.cameras;Z(I,et);for(let lt=0;lt<ot.length;lt++)Z(ot[lt],et);ot.length===2?Y(I,w,S):I.projectionMatrix.copy(w.projectionMatrix),K(O,I,et)};function K(O,V,q){q===null?O.matrix.copy(V.matrixWorld):(O.matrix.copy(q.matrixWorld),O.matrix.invert(),O.matrix.multiply(V.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(V.projectionMatrix),O.projectionMatrixInverse.copy(V.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ur*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(O){return p[O]};let tt=null;function j(O,V){if(h=V.getViewerPose(l||o),m=V,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let et=!1;q.length!==I.cameras.length&&(I.cameras.length=0,et=!0);for(let z=0;z<q.length;z++){let Et=q[z],ut=null;if(f!==null)ut=f.getViewport(Et);else{let gt=u.getViewSubImage(d,Et);ut=gt.viewport,z===0&&(t.setRenderTargetTextures(T,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(T))}let wt=A[z];wt===void 0&&(wt=new Ye,wt.layers.enable(z),wt.viewport=new ae,A[z]=wt),wt.matrix.fromArray(Et.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Et.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(ut.x,ut.y,ut.width,ut.height),z===0&&(I.matrix.copy(wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),et===!0&&I.cameras.push(wt)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let z=u.getDepthInformation(q[0]);z&&z.isValid&&z.texture&&g.init(z,i.renderState)}if(ot&&ot.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<q.length;z++){let Et=q[z].camera;if(Et){let ut=p[Et];ut||(ut=new Ko,p[Et]=ut);let wt=u.getCameraImage(Et);ut.sourceTexture=wt}}}}for(let q=0;q<E.length;q++){let et=x[q],ot=E[q];et!==null&&ot!==void 0&&ot.update(et,V,l||o)}tt&&tt(O,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}let W=new pm;W.setAnimationLoop(j),this.setAnimationLoop=function(O){tt=O},this.dispose=function(){}}},Ks=new Ge,$_=new Jt;function K_(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,T=_.envMapRotation;b&&(g.envMap.value=b,Ks.copy(T),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),g.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(Ks)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J_(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let T=b.program;n.uniformBlockBinding(_,T)}function l(_,b){let T=i[_.id];T===void 0&&(m(_),T=h(_),i[_.id]=T,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let x=t.render.frame;r[_.id]!==x&&(d(_),r[_.id]=x)}function h(_){let b=u();_.__bindingPointIndex=b;let T=s.createBuffer(),E=_.__size,x=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,T),T}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=i[_.id],T=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let x=0,v=T.length;x<v;x++){let M=Array.isArray(T[x])?T[x]:[T[x]];for(let w=0,S=M.length;w<S;w++){let A=M[w];if(f(A,x,w,E)===!0){let I=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],B=0;for(let N=0;N<C.length;N++){let L=C[N],G=y(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,I+B,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,b,T,E){let x=_.value,v=b+"_"+T;if(E[v]===void 0)return typeof x=="number"||typeof x=="boolean"?E[v]=x:E[v]=x.clone(),!0;{let M=E[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return E[v]=x,!0}else if(M.equals(x)===!1)return M.copy(x),!0}return!1}function m(_){let b=_.uniforms,T=0,E=16;for(let v=0,M=b.length;v<M;v++){let w=Array.isArray(b[v])?b[v]:[b[v]];for(let S=0,A=w.length;S<A;S++){let I=w[S],C=Array.isArray(I.value)?I.value:[I.value];for(let B=0,N=C.length;B<N;B++){let L=C[B],G=y(L),D=T%E,k=D%G.boundary,Y=D+k;T+=k,Y!==0&&E-Y<G.storage&&(T+=E-Y),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=T,T+=G.storage}}}let x=T%E;return x>0&&(T+=E-x),_.__size=T,_.__cache={},this}function y(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var zl=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,_=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1;this._outputColorSpace=ge;let x=0,v=0,M=null,w=-1,S=null,A=new ae,I=new ae,C=null,B=new Wt(0),N=0,L=e.width,G=e.height,D=1,k=null,Y=null,Z=new ae(0,0,L,G),K=new ae(0,0,L,G),tt=!1,j=new qr,W=!1,O=!1,V=new Jt,q=new H,et=new ae,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Ut(){return M===null?D:1}let z=n;function Et(F,$){return e.getContext(F,$)}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){let $="webgl2";if(z=Et($,F),z===null)throw Et($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ut,wt,gt,Ht,xt,Rt,ee,qt,U,R,Q,it,at,rt,Ct,dt,Lt,Mt,ht,_t,Ot,Bt,St,Zt;function X(){ut=new gv(z),ut.init(),Bt=new Y_(z,ut),wt=new lv(z,ut,t,Bt),gt=new q_(z,ut),wt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Ht=new vv(z),xt=new L_,Rt=new X_(z,ut,gt,xt,wt,Bt,Ht),ee=new uv(T),qt=new mv(T),U=new T1(z),St=new av(z,U),R=new xv(z,U,Ht,St),Q=new bv(z,R,U,Ht),ht=new _v(z,wt,Rt),dt=new hv(xt),it=new P_(T,ee,qt,ut,wt,St,dt),at=new K_(T,xt),rt=new D_,Ct=new k_(ut),Mt=new ov(T,ee,qt,gt,Q,f,c),Lt=new G_(T,Q,wt),Zt=new J_(z,Ht,wt,gt),_t=new cv(z,ut,Ht),Ot=new yv(z,ut,Ht),Ht.programs=it.programs,T.capabilities=wt,T.extensions=ut,T.properties=xt,T.renderLists=rt,T.shadowMap=Lt,T.state=gt,T.info=Ht}X();let mt=new cd(T,z);this.xr=mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let F=ut.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ut.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(F){F!==void 0&&(D=F,this.setSize(L,G,!1))},this.getSize=function(F){return F.set(L,G)},this.setSize=function(F,$,nt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=F,G=$,e.width=Math.floor(F*D),e.height=Math.floor($*D),nt===!0&&(e.style.width=F+"px",e.style.height=$+"px"),this.setViewport(0,0,F,$)},this.getDrawingBufferSize=function(F){return F.set(L*D,G*D).floor()},this.setDrawingBufferSize=function(F,$,nt){L=F,G=$,D=nt,e.width=Math.floor(F*nt),e.height=Math.floor($*nt),this.setViewport(0,0,F,$)},this.getCurrentViewport=function(F){return F.copy(A)},this.getViewport=function(F){return F.copy(Z)},this.setViewport=function(F,$,nt,st){F.isVector4?Z.set(F.x,F.y,F.z,F.w):Z.set(F,$,nt,st),gt.viewport(A.copy(Z).multiplyScalar(D).round())},this.getScissor=function(F){return F.copy(K)},this.setScissor=function(F,$,nt,st){F.isVector4?K.set(F.x,F.y,F.z,F.w):K.set(F,$,nt,st),gt.scissor(I.copy(K).multiplyScalar(D).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(F){gt.setScissorTest(tt=F)},this.setOpaqueSort=function(F){k=F},this.setTransparentSort=function(F){Y=F},this.getClearColor=function(F){return F.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(F=!0,$=!0,nt=!0){let st=0;if(F){let J=!1;if(M!==null){let pt=M.texture.format;J=pt===rl||pt===sl||pt===il}if(J){let pt=M.texture.type,Tt=pt===dn||pt===vi||pt===jr||pt===Zr||pt===tl||pt===el,Ft=Mt.getClearColor(),At=Mt.getClearAlpha(),Vt=Ft.r,Gt=Ft.g,zt=Ft.b;Tt?(m[0]=Vt,m[1]=Gt,m[2]=zt,m[3]=At,z.clearBufferuiv(z.COLOR,0,m)):(y[0]=Vt,y[1]=Gt,y[2]=zt,y[3]=At,z.clearBufferiv(z.COLOR,0,y))}else st|=z.COLOR_BUFFER_BIT}$&&(st|=z.DEPTH_BUFFER_BIT),nt&&(st|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Mt.dispose(),rt.dispose(),Ct.dispose(),xt.dispose(),ee.dispose(),qt.dispose(),Q.dispose(),St.dispose(),Zt.dispose(),it.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",fi),mt.removeEventListener("sessionend",pf),Es.stop()};function yt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let F=Ht.autoReset,$=Lt.enabled,nt=Lt.autoUpdate,st=Lt.needsUpdate,J=Lt.type;X(),Ht.autoReset=F,Lt.enabled=$,Lt.autoUpdate=nt,Lt.needsUpdate=st,Lt.type=J}function ft(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ct(F){let $=F.target;$.removeEventListener("dispose",ct),Nt($)}function Nt(F){Xt(F),xt.remove(F)}function Xt(F){let $=xt.get(F).programs;$!==void 0&&($.forEach(function(nt){it.releaseProgram(nt)}),F.isShaderMaterial&&it.releaseShaderCache(F))}this.renderBufferDirect=function(F,$,nt,st,J,pt){$===null&&($=ot);let Tt=J.isMesh&&J.matrixWorld.determinant()<0,Ft=hg(F,$,nt,st,J);gt.setMaterial(st,Tt);let At=nt.index,Vt=1;if(st.wireframe===!0){if(At=R.getWireframeAttribute(nt),At===void 0)return;Vt=2}let Gt=nt.drawRange,zt=nt.attributes.position,ne=Gt.start*Vt,fe=(Gt.start+Gt.count)*Vt;pt!==null&&(ne=Math.max(ne,pt.start*Vt),fe=Math.min(fe,(pt.start+pt.count)*Vt)),At!==null?(ne=Math.max(ne,0),fe=Math.min(fe,At.count)):zt!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,zt.count));let Re=fe-ne;if(Re<0||Re===1/0)return;St.setup(J,st,Ft,nt,At);let ve,me=_t;if(At!==null&&(ve=U.get(At),me=Ot,me.setIndex(ve)),J.isMesh)st.wireframe===!0?(gt.setLineWidth(st.wireframeLinewidth*Ut()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(J.isLine){let kt=st.linewidth;kt===void 0&&(kt=1),gt.setLineWidth(kt*Ut()),J.isLineSegments?me.setMode(z.LINES):J.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else J.isPoints?me.setMode(z.POINTS):J.isSprite&&me.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))me.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let kt=J._multiDrawStarts,Se=J._multiDrawCounts,oe=J._multiDrawCount,An=At?U.get(At).bytesPerElement:1,_r=xt.get(st).currentProgram.getUniforms();for(let Cn=0;Cn<oe;Cn++)_r.setValue(z,"_gl_DrawID",Cn),me.render(kt[Cn]/An,Se[Cn])}else if(J.isInstancedMesh)me.renderInstances(ne,Re,J.count);else if(nt.isInstancedBufferGeometry){let kt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Se=Math.min(nt.instanceCount,kt);me.renderInstances(ne,Re,Se)}else me.render(ne,Re)};function ye(F,$,nt){F.transparent===!0&&F.side===en&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,Xa(F,$,nt),F.side=zi,F.needsUpdate=!0,Xa(F,$,nt),F.side=en):Xa(F,$,nt)}this.compile=function(F,$,nt=null){nt===null&&(nt=F),p=Ct.get(nt),p.init($),b.push(p),nt.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),F!==nt&&F.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let st=new Set;return F.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let pt=J.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let Ft=pt[Tt];ye(Ft,nt,J),st.add(Ft)}else ye(pt,nt,J),st.add(pt)}),p=b.pop(),st},this.compileAsync=function(F,$,nt=null){let st=this.compile(F,$,nt);return new Promise(J=>{function pt(){if(st.forEach(function(Tt){xt.get(Tt).currentProgram.isReady()&&st.delete(Tt)}),st.size===0){J(F);return}setTimeout(pt,10)}ut.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ce=null;function Pi(F){ce&&ce(F)}function fi(){Es.stop()}function pf(){Es.start()}let Es=new pm;Es.setAnimationLoop(Pi),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(F){ce=F,mt.setAnimationLoop(F),F===null?Es.stop():Es.start()},mt.addEventListener("sessionstart",fi),mt.addEventListener("sessionend",pf),this.render=function(F,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,$,M),p=Ct.get(F,b.length),p.init($),b.push(p),V.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(V,si,$.reversedDepth),O=this.localClippingEnabled,W=dt.init(this.clippingPlanes,O),g=rt.get(F,_.length),g.init(),_.push(g),mt.enabled===!0&&mt.isPresenting===!0){let pt=T.xr.getDepthSensingMesh();pt!==null&&Oh(pt,$,-1/0,T.sortObjects)}Oh(F,$,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(k,Y),lt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,lt&&Mt.addToRenderList(g,F),this.info.render.frame++,W===!0&&dt.beginShadows();let nt=p.state.shadowsArray;Lt.render(nt,F,$),W===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,J=g.transmissive;if(p.setupLights(),$.isArrayCamera){let pt=$.cameras;if(J.length>0)for(let Tt=0,Ft=pt.length;Tt<Ft;Tt++){let At=pt[Tt];gf(st,J,F,At)}lt&&Mt.render(F);for(let Tt=0,Ft=pt.length;Tt<Ft;Tt++){let At=pt[Tt];mf(g,F,At,At.viewport)}}else J.length>0&&gf(st,J,F,$),lt&&Mt.render(F),mf(g,F,$);M!==null&&v===0&&(Rt.updateMultisampleRenderTarget(M),Rt.updateRenderTargetMipmap(M)),F.isScene===!0&&F.onAfterRender(T,F,$),St.resetDefaultState(),w=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],W===!0&&dt.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Oh(F,$,nt,st){if(F.visible===!1)return;if(F.layers.test($.layers)){if(F.isGroup)nt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update($);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||j.intersectsSprite(F)){st&&et.setFromMatrixPosition(F.matrixWorld).applyMatrix4(V);let Tt=Q.update(F),Ft=F.material;Ft.visible&&g.push(F,Tt,Ft,nt,et.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||j.intersectsObject(F))){let Tt=Q.update(F),Ft=F.material;if(st&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),et.copy(F.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),et.copy(Tt.boundingSphere.center)),et.applyMatrix4(F.matrixWorld).applyMatrix4(V)),Array.isArray(Ft)){let At=Tt.groups;for(let Vt=0,Gt=At.length;Vt<Gt;Vt++){let zt=At[Vt],ne=Ft[zt.materialIndex];ne&&ne.visible&&g.push(F,Tt,ne,nt,et.z,zt)}}else Ft.visible&&g.push(F,Tt,Ft,nt,et.z,null)}}let pt=F.children;for(let Tt=0,Ft=pt.length;Tt<Ft;Tt++)Oh(pt[Tt],$,nt,st)}function mf(F,$,nt,st){let J=F.opaque,pt=F.transmissive,Tt=F.transparent;p.setupLightsView(nt),W===!0&&dt.setGlobalState(T.clippingPlanes,nt),st&&gt.viewport(A.copy(st)),J.length>0&&qa(J,$,nt),pt.length>0&&qa(pt,$,nt),Tt.length>0&&qa(Tt,$,nt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function gf(F,$,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Vn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?_i:dn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let pt=p.state.transmissionRenderTarget[st.id],Tt=st.viewport||A;pt.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let Ft=T.getRenderTarget(),At=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(B),N=T.getClearAlpha(),N<1&&T.setClearColor(16777215,.5),T.clear(),lt&&Mt.render(nt);let Gt=T.toneMapping;T.toneMapping=Hi;let zt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),W===!0&&dt.setGlobalState(T.clippingPlanes,st),qa(F,nt,st),Rt.updateMultisampleRenderTarget(pt),Rt.updateRenderTargetMipmap(pt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let fe=0,Re=$.length;fe<Re;fe++){let ve=$[fe],me=ve.object,kt=ve.geometry,Se=ve.material,oe=ve.group;if(Se.side===en&&me.layers.test(st.layers)){let An=Se.side;Se.side=un,Se.needsUpdate=!0,xf(me,nt,st,kt,Se,oe),Se.side=An,Se.needsUpdate=!0,ne=!0}}ne===!0&&(Rt.updateMultisampleRenderTarget(pt),Rt.updateRenderTargetMipmap(pt))}T.setRenderTarget(Ft,At,Vt),T.setClearColor(B,N),zt!==void 0&&(st.viewport=zt),T.toneMapping=Gt}function qa(F,$,nt){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,pt=F.length;J<pt;J++){let Tt=F[J],Ft=Tt.object,At=Tt.geometry,Vt=Tt.group,Gt=Tt.material;Gt.allowOverride===!0&&st!==null&&(Gt=st),Ft.layers.test(nt.layers)&&xf(Ft,$,nt,At,Gt,Vt)}}function xf(F,$,nt,st,J,pt){F.onBeforeRender(T,$,nt,st,J,pt),F.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),J.onBeforeRender(T,$,nt,st,F,pt),J.transparent===!0&&J.side===en&&J.forceSinglePass===!1?(J.side=un,J.needsUpdate=!0,T.renderBufferDirect(nt,$,st,J,F,pt),J.side=zi,J.needsUpdate=!0,T.renderBufferDirect(nt,$,st,J,F,pt),J.side=en):T.renderBufferDirect(nt,$,st,J,F,pt),F.onAfterRender(T,$,nt,st,J,pt)}function Xa(F,$,nt){$.isScene!==!0&&($=ot);let st=xt.get(F),J=p.state.lights,pt=p.state.shadowsArray,Tt=J.state.version,Ft=it.getParameters(F,J.state,pt,$,nt),At=it.getProgramCacheKey(Ft),Vt=st.programs;st.environment=F.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(F.isMeshStandardMaterial?qt:ee).get(F.envMap||st.environment),st.envMapRotation=st.environment!==null&&F.envMap===null?$.environmentRotation:F.envMapRotation,Vt===void 0&&(F.addEventListener("dispose",ct),Vt=new Map,st.programs=Vt);let Gt=Vt.get(At);if(Gt!==void 0){if(st.currentProgram===Gt&&st.lightsStateVersion===Tt)return vf(F,Ft),Gt}else Ft.uniforms=it.getUniforms(F),F.onBeforeCompile(Ft,T),Gt=it.acquireProgram(Ft,At),Vt.set(At,Gt),st.uniforms=Ft.uniforms;let zt=st.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(zt.clippingPlanes=dt.uniform),vf(F,Ft),st.needsLights=dg(F),st.lightsStateVersion=Tt,st.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.lightProbe.value=J.state.probe,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.directionalShadowMap.value=J.state.directionalShadowMap,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotShadowMap.value=J.state.spotShadowMap,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMap.value=J.state.pointShadowMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Gt,st.uniformsList=null,Gt}function yf(F){if(F.uniformsList===null){let $=F.currentProgram.getUniforms();F.uniformsList=Qr.seqWithValue($.seq,F.uniforms)}return F.uniformsList}function vf(F,$){let nt=xt.get(F);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function hg(F,$,nt,st,J){$.isScene!==!0&&($=ot),Rt.resetTextureUnits();let pt=$.fog,Tt=st.isMeshStandardMaterial?$.environment:null,Ft=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Bs,At=(st.isMeshStandardMaterial?qt:ee).get(st.envMap||Tt),Vt=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Gt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),zt=!!nt.morphAttributes.position,ne=!!nt.morphAttributes.normal,fe=!!nt.morphAttributes.color,Re=Hi;st.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Re=T.toneMapping);let ve=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,me=ve!==void 0?ve.length:0,kt=xt.get(st),Se=p.state.lights;if(W===!0&&(O===!0||F!==S)){let on=F===S&&st.id===w;dt.setState(st,F,on)}let oe=!1;st.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Se.state.version||kt.outputColorSpace!==Ft||J.isBatchedMesh&&kt.batching===!1||!J.isBatchedMesh&&kt.batching===!0||J.isBatchedMesh&&kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&kt.instancing===!1||!J.isInstancedMesh&&kt.instancing===!0||J.isSkinnedMesh&&kt.skinning===!1||!J.isSkinnedMesh&&kt.skinning===!0||J.isInstancedMesh&&kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&kt.instancingMorph===!1&&J.morphTexture!==null||kt.envMap!==At||st.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==dt.numPlanes||kt.numIntersection!==dt.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==zt||kt.morphNormals!==ne||kt.morphColors!==fe||kt.toneMapping!==Re||kt.morphTargetsCount!==me)&&(oe=!0):(oe=!0,kt.__version=st.version);let An=kt.currentProgram;oe===!0&&(An=Xa(st,$,J));let _r=!1,Cn=!1,Mo=!1,Te=An.getUniforms(),Un=kt.uniforms;if(gt.useProgram(An.program)&&(_r=!0,Cn=!0,Mo=!0),st.id!==w&&(w=st.id,Cn=!0),_r||S!==F){gt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",F.projectionMatrix),Te.setValue(z,"viewMatrix",F.matrixWorldInverse);let _n=Te.map.cameraPosition;_n!==void 0&&_n.setValue(z,q.setFromMatrixPosition(F.matrixWorld)),wt.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Te.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,Cn=!0,Mo=!0)}if(J.isSkinnedMesh){Te.setOptional(z,J,"bindMatrix"),Te.setOptional(z,J,"bindMatrixInverse");let on=J.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Te.setValue(z,"boneTexture",on.boneTexture,Rt))}J.isBatchedMesh&&(Te.setOptional(z,J,"batchingTexture"),Te.setValue(z,"batchingTexture",J._matricesTexture,Rt),Te.setOptional(z,J,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",J._indirectTexture,Rt),Te.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",J._colorsTexture,Rt));let zn=nt.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ht.update(J,nt,An),(Cn||kt.receiveShadow!==J.receiveShadow)&&(kt.receiveShadow=J.receiveShadow,Te.setValue(z,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Un.envMap.value=At,Un.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Un.envMapIntensity.value=$.environmentIntensity),Cn&&(Te.setValue(z,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&ug(Un,Mo),pt&&st.fog===!0&&at.refreshFogUniforms(Un,pt),at.refreshMaterialUniforms(Un,st,D,G,p.state.transmissionRenderTarget[F.id]),Qr.upload(z,yf(kt),Un,Rt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Qr.upload(z,yf(kt),Un,Rt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Te.setValue(z,"center",J.center),Te.setValue(z,"modelViewMatrix",J.modelViewMatrix),Te.setValue(z,"normalMatrix",J.normalMatrix),Te.setValue(z,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let on=st.uniformsGroups;for(let _n=0,kh=on.length;_n<kh;_n++){let As=on[_n];Zt.update(As,An),Zt.bind(As,An)}}return An}function ug(F,$){F.ambientLightColor.needsUpdate=$,F.lightProbe.needsUpdate=$,F.directionalLights.needsUpdate=$,F.directionalLightShadows.needsUpdate=$,F.pointLights.needsUpdate=$,F.pointLightShadows.needsUpdate=$,F.spotLights.needsUpdate=$,F.spotLightShadows.needsUpdate=$,F.rectAreaLights.needsUpdate=$,F.hemisphereLights.needsUpdate=$}function dg(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(F,$,nt){let st=xt.get(F);st.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),xt.get(F.texture).__webglTexture=$,xt.get(F.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:nt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,$){let nt=xt.get(F);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};let fg=z.createFramebuffer();this.setRenderTarget=function(F,$=0,nt=0){M=F,x=$,v=nt;let st=!0,J=null,pt=!1,Tt=!1;if(F){let At=xt.get(F);if(At.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(z.FRAMEBUFFER,null),st=!1;else if(At.__webglFramebuffer===void 0)Rt.setupRenderTarget(F);else if(At.__hasExternalTextures)Rt.rebindTextures(F,xt.get(F.texture).__webglTexture,xt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let zt=F.depthTexture;if(At.__boundDepthTexture!==zt){if(zt!==null&&xt.has(zt)&&(F.width!==zt.image.width||F.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(F)}}let Vt=F.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Tt=!0);let Gt=xt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Gt[$])?J=Gt[$][nt]:J=Gt[$],pt=!0):F.samples>0&&Rt.useMultisampledRTT(F)===!1?J=xt.get(F).__webglMultisampledFramebuffer:Array.isArray(Gt)?J=Gt[nt]:J=Gt,A.copy(F.viewport),I.copy(F.scissor),C=F.scissorTest}else A.copy(Z).multiplyScalar(D).floor(),I.copy(K).multiplyScalar(D).floor(),C=tt;if(nt!==0&&(J=fg),gt.bindFramebuffer(z.FRAMEBUFFER,J)&&st&&gt.drawBuffers(F,J),gt.viewport(A),gt.scissor(I),gt.setScissorTest(C),pt){let At=xt.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,At.__webglTexture,nt)}else if(Tt){let At=$;for(let Vt=0;Vt<F.textures.length;Vt++){let Gt=xt.get(F.textures[Vt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,nt,At)}}else if(F!==null&&nt!==0){let At=xt.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,nt)}w=-1},this.readRenderTargetPixels=function(F,$,nt,st,J,pt,Tt,Ft=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){gt.bindFramebuffer(z.FRAMEBUFFER,At);try{let Vt=F.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=F.width-st&&nt>=0&&nt<=F.height-J&&(F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels($,nt,st,J,Bt.convert(Gt),Bt.convert(zt),pt))}finally{let Vt=M!==null?xt.get(M).__webglFramebuffer:null;gt.bindFramebuffer(z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(F,$,nt,st,J,pt,Tt,Ft=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At)if($>=0&&$<=F.width-st&&nt>=0&&nt<=F.height-J){gt.bindFramebuffer(z.FRAMEBUFFER,At);let Vt=F.textures[Ft],Gt=Vt.format,zt=Vt.type;if(!wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ne),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels($,nt,st,J,Bt.convert(Gt),Bt.convert(zt),0);let fe=M!==null?xt.get(M).__webglFramebuffer:null;gt.bindFramebuffer(z.FRAMEBUFFER,fe);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Vp(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ne),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.deleteBuffer(ne),z.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,$=null,nt=0){let st=Math.pow(2,-nt),J=Math.floor(F.image.width*st),pt=Math.floor(F.image.height*st),Tt=$!==null?$.x:0,Ft=$!==null?$.y:0;Rt.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Tt,Ft,J,pt),gt.unbindTexture()};let pg=z.createFramebuffer(),mg=z.createFramebuffer();this.copyTextureToTexture=function(F,$,nt=null,st=null,J=0,pt=null){pt===null&&(J!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=J,J=0):pt=0);let Tt,Ft,At,Vt,Gt,zt,ne,fe,Re,ve=F.isCompressedTexture?F.mipmaps[pt]:F.image;if(nt!==null)Tt=nt.max.x-nt.min.x,Ft=nt.max.y-nt.min.y,At=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,Gt=nt.min.y,zt=nt.isBox3?nt.min.z:0;else{let zn=Math.pow(2,-J);Tt=Math.floor(ve.width*zn),Ft=Math.floor(ve.height*zn),F.isDataArrayTexture?At=ve.depth:F.isData3DTexture?At=Math.floor(ve.depth*zn):At=1,Vt=0,Gt=0,zt=0}st!==null?(ne=st.x,fe=st.y,Re=st.z):(ne=0,fe=0,Re=0);let me=Bt.convert($.format),kt=Bt.convert($.type),Se;$.isData3DTexture?(Rt.setTexture3D($,0),Se=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Rt.setTexture2DArray($,0),Se=z.TEXTURE_2D_ARRAY):(Rt.setTexture2D($,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);let oe=z.getParameter(z.UNPACK_ROW_LENGTH),An=z.getParameter(z.UNPACK_IMAGE_HEIGHT),_r=z.getParameter(z.UNPACK_SKIP_PIXELS),Cn=z.getParameter(z.UNPACK_SKIP_ROWS),Mo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zt);let Te=F.isDataArrayTexture||F.isData3DTexture,Un=$.isDataArrayTexture||$.isData3DTexture;if(F.isDepthTexture){let zn=xt.get(F),on=xt.get($),_n=xt.get(zn.__renderTarget),kh=xt.get(on.__renderTarget);gt.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,kh.__webglFramebuffer);for(let As=0;As<At;As++)Te&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,J,zt+As),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get($).__webglTexture,pt,Re+As)),z.blitFramebuffer(Vt,Gt,Tt,Ft,ne,fe,Tt,Ft,z.DEPTH_BUFFER_BIT,z.NEAREST);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||F.isRenderTargetTexture||xt.has(F)){let zn=xt.get(F),on=xt.get($);gt.bindFramebuffer(z.READ_FRAMEBUFFER,pg),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,mg);for(let _n=0;_n<At;_n++)Te?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zn.__webglTexture,J,zt+_n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zn.__webglTexture,J),Un?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,pt,Re+_n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,pt),J!==0?z.blitFramebuffer(Vt,Gt,Tt,Ft,ne,fe,Tt,Ft,z.COLOR_BUFFER_BIT,z.NEAREST):Un?z.copyTexSubImage3D(Se,pt,ne,fe,Re+_n,Vt,Gt,Tt,Ft):z.copyTexSubImage2D(Se,pt,ne,fe,Vt,Gt,Tt,Ft);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Un?F.isDataTexture||F.isData3DTexture?z.texSubImage3D(Se,pt,ne,fe,Re,Tt,Ft,At,me,kt,ve.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,pt,ne,fe,Re,Tt,Ft,At,me,ve.data):z.texSubImage3D(Se,pt,ne,fe,Re,Tt,Ft,At,me,kt,ve):F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,ne,fe,Tt,Ft,me,kt,ve.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,ne,fe,ve.width,ve.height,me,ve.data):z.texSubImage2D(z.TEXTURE_2D,pt,ne,fe,Tt,Ft,me,kt,ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,An),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_r),z.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mo),pt===0&&$.generateMipmaps&&z.generateMipmap(Se),gt.unbindTexture()},this.initRenderTarget=function(F){xt.get(F).__webglFramebuffer===void 0&&Rt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Rt.setTextureCube(F,0):F.isData3DTexture?Rt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Rt.setTexture2DArray(F,0):Rt.setTexture2D(F,0),gt.unbindTexture()},this.resetState=function(){x=0,v=0,M=null,gt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var{floor:Q_,min:ya,max:kl,abs:vm}=Math,Dn=150,fs=36,tr=108,no=Dn*fs*tr,_a=Dn*fs,va=(s,t,e)=>s+Dn*t+_a*e;function _m(s){let t=new Uint8Array(no*4),e=new Uint8Array(no),n=(h,u)=>ya(u-1,kl(0,Q_(h*3)));for(let h of s.boxes){if(h.breakable||h.slope||h.hy<.021)continue;let u=n(h.x+25-h.hx,Dn),d=n(h.x+25+h.hx,Dn),f=n(h.z+18-h.hz,tr),m=n(h.z+18+h.hz,tr),y=n(h.y-h.hy,fs),g=n(h.y+h.hy,fs);for(let p=f;p<=m;p++)for(let _=y;_<=g;_++)e.fill(1,va(u,_,p),va(d,_,p)+1)}let i=new Float32Array(no),r=new Float32Array(no),o=new Uint8Array(no);for(let h=0;h<tr;h++)for(let u=0;u<fs;u++)for(let d=0;d<Dn;d++){let f=va(d,u,h),m=(d+.5)/3-25,y=(u+.5)/3,g=(h+.5)/3-18,p=y<3.48&&(vm(m)>16.8||g>11.4||g<-8.56)||y<7&&g<-13&&vm(m)<13.6;e[f]||(p?(i[f]=.45,r[f]=.01):(i[f]=ya(1.32,1.04+.032*y),r[f]=kl(0,.65-y*.145),o[f]=1))}let a=(h,u,d,f,m)=>{for(let y=-2;y<=2;y++)for(let g=-1;g<=1;g++){let p=va(n(h,Dn)+y,n(u,fs),n(d,tr)+g);e[p]||(i[p]=m,r[p]=f,o[p]=1)}};for(let h of[-21,21])for(let u of[-5,1,7])a(h+25,2.83,u+18,u===1?-.75:1.1,3.5);for(let h=-20;h<=20;h+=5)a(h+25,2.92,14.7+18,-.75,3.25);for(let h=-20;h<=20;h+=6)a(h+25,2.4,-14.3+18,.1,2.35);for(let h=0;h<22;h++)for(let u=1;u<tr-1;u++)for(let d=1;d<fs-1;d++)for(let f=1+(d+u+h&1);f<Dn-1;f+=2){let m=va(f,d,u);o[m]||e[m]||(i[m]=(i[m-Dn]+i[m+Dn]+i[m-1]+i[m+1]+i[m-_a]+i[m+_a])*.163+.012,r[m]=(r[m-Dn]+r[m+Dn]+r[m-1]+r[m+1]+r[m-_a]+r[m+_a])*.161)}for(let h=0;h<no;h++){let u=i[h],d=r[h];t[h*4]=ya(255,kl(0,(.22+u*.81+d*.159)*120)),t[h*4+1]=ya(255,(.23+u*.805)*120),t[h*4+2]=ya(255,kl(0,(.28+u*.77-d*.195)*120)),t[h*4+3]=e[h]?0:255}let c=new kr(t,Dn,fs,tr);c.minFilter=c.magFilter=cn,c.needsUpdate=!0;let l=new Set;return s.group.traverse(h=>{let u=h.material;if(!u||l.has(u)||!u.isMeshStandardMaterial&&!u.isMeshLambertMaterial)return;l.add(u);let d=u.onBeforeCompile,f=u.customProgramCacheKey();u.customProgramCacheKey=()=>f+"foundry_volume_2",u.onBeforeCompile=(m,y)=>{d.call(u,m,y),m.uniforms.rfBounce={value:c},m.fragmentShader=`uniform highp sampler3D rfBounce;
`+m.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    vec3 rfOrigin=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
    vec3 rfN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 rfVolume=(rfOrigin+vec3(25.,0.,18.)+rfN*.29)/vec3(50.,12.,36.);
    vec4 rfCell=texture(rfBounce,rfVolume);
    vec3 rfIndirect=mix(vec3(.68),rfCell.rgb*2.125,smoothstep(.1,.88,rfCell.a));
    reflectedLight.indirectDiffuse*=rfIndirect;
    reflectedLight.indirectSpecular*=sqrt(rfIndirect);
   `)}}),c}var t2=`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Gl=`
 float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`,e2=Gl+`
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
 }`,n2=Gl+`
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
 }`,i2=Gl+`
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
 }`,s2=Gl+`
 varying vec2 v;
 uniform sampler2D beauty,gear,zbuf,expTex;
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
  if(distor>.01&&r2>.52){
   vec2 v2=pos*pixel*(1.25+distor*3.5)*smoothstep(.52,1.95,r2);
   vec3 soft=sampleC(uv-v2)+sampleC(uv+v2)+sampleC(uv-2.*v2)+sampleC(uv+2.*v2);
   c=mix(c,soft*.25,distor*smoothstep(.52,1.64,r2));
  }
  if(chroma>0.){
   vec2 delta=pos*r2*chroma*.0035;
   c.r+=.84*(sampleC(uv+delta).r-sampleC(uv).r);c.b+=.84*(sampleC(uv-delta).b-sampleC(uv).b);
  }
  if(blur>0.&&length(motion)>.0005){
   vec3 smear=c;
   for(int i=0;i<4;i++)smear+=sampleC(uv+(float(i)-1.5)*motion*blur);
   c=mix(c,smear*.2,.78);
  }
  if(dof>0.){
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
 }`;function Vl(s,t){let e={};for(let r of t.split(" "))e[r]={value:0};let n=new ln({uniforms:e,vertexShader:t2,fragmentShader:s,depthTest:!1,depthWrite:!1}),i=new Ee(new Ln(2,2),n);return i.frustumCulled=!1,{quad:i,set(r){for(let[o,a]of Object.entries(r))e[o].value=a}}}var Hl=class{constructor(t){this.r=t,this.hdr=!!t.extensions.has("EXT_color_buffer_float");let e=(n=!1,i=!1)=>new Vn(i?1:2,i?1:2,{depthBuffer:n,type:this.hdr?_i:dn});this.main=e(!0),this.main.depthTexture=new ks(2,2,vi),this.hands=e(!0),this.beauty=e(),this.m1=e(!1,!0),this.m2=e(!1,!0),this.cam=new qs(-1,1,1,-1,.01,1),this.measure=Vl(e2,"lit history adapt dt"),this.scatter=e(),this.mist=Vl(n2,"zbuf shadowTex pixel volume shadowM camWorld invProj sun"),this.shade=Vl(i2,"mistTex lit zbuf shadowTex pixel ao volume reflects shadowM camWorld proj invProj sun"),this.out=Vl(s2,"beauty gear zbuf expTex pixel motion time hasGear distor chroma grain vignette bloom blur dof grading tone sharpen aa bicubic exposure flare"),this.pixel=new Dt,this.motion=new Dt,this.sun=new H(-.46,.82,-.32).normalize()}samples(t){let e=this.r.getContext(),n=this.ms??(this.ms=e.getInternalformatParameter(e.RENDERBUFFER,this.hdr?e.RGBA16F:e.RGBA8,e.SAMPLES)),i=t&&n.includes(4)?4:0;for(let r of[this.main,this.hands])r.samples!==i&&(r.dispose(),r.samples=i)}size(t,e){this.width=t,this.height=e,this.scatter.setSize(Math.ceil(t/3),Math.ceil(e/3)),this.pixel.set(1/t,1/e);for(let n of[this.main,this.beauty,this.hands])n.setSize(t,e)}render(t,e,n,i,r,o,a,c){let l=this.r;e.layers.set(0),l.setRenderTarget(this.main),l.render(t,e);let h=n.shadow,u=(y,g,p)=>{y.set(p),l.setRenderTarget(g),l.render(y.quad,this.cam)};u(this.measure,this.m2,{lit:this.main.texture,history:this.m1.texture,adapt:+i.adaptation,dt:r});let d=i.ao||i.reflections>=2||i.volume&&i.shadows;if(i.volume&&i.shadows&&h.map&&u(this.mist,this.scatter,{zbuf:this.main.depthTexture,shadowTex:h.map.texture,pixel:this.pixel,volume:i.volume,shadowM:h.matrix,camWorld:e.matrixWorld,invProj:e.projectionMatrixInverse,sun:this.sun}),d&&u(this.shade,this.beauty,{mistTex:this.scatter.texture,lit:this.main.texture,zbuf:this.main.depthTexture,shadowTex:h.map?.texture||this.main.texture,pixel:this.pixel,ao:i.ao,volume:h.map&&i.shadows?i.volume:0,reflects:i.reflections,shadowM:h.matrix,camWorld:e.matrixWorld,proj:e.projectionMatrix,invProj:e.projectionMatrixInverse,sun:this.sun}),a){let y=t.background,g=t.fog,p=l.shadowMap.autoUpdate;l.shadowMap.autoUpdate=!1,t.background=null,t.fog=null,e.layers.set(1),l.setRenderTarget(this.hands),l.setClearColor(0,0),l.render(t,e),t.background=y,t.fog=g,e.layers.set(0),l.shadowMap.autoUpdate=p}let f=i.reduced?.12:1;this.motion.set(o.swayX,o.swayY).multiplyScalar(.6),u(this.out,null,{beauty:d?this.beauty.texture:this.main.texture,gear:this.hands.texture,zbuf:this.main.depthTexture,expTex:this.m2.texture,pixel:this.pixel,motion:this.motion,time:performance.now()*.001,hasGear:+a,distor:i.distortion*.01*f,chroma:i.chroma*.01,grain:i.grain*.01,vignette:i.vignette*.01,bloom:i.bloom*.01,blur:i.blur*.01*f,dof:i.dof*.01,grading:i.grade*.01,tone:["Neutral","Filmic","ACES"].indexOf(i.tone),sharpen:i.sharp*.01,aa:+i.aa,bicubic:+(i.upsample==="Bicubic"&&this.width<l.domElement.width),exposure:i.exposure*.01,flare:i.safe?0:c});let m=this.m1;this.m1=this.m2,this.m2=m}};var r2=["concrete","plaster","wood","metal","gravel","tiles"],o2=["map","normalMap","roughnessMap"],Wl=class{constructor(){this.textures={},this.items=[];for(let t of r2){let e=this.textures[t]={};for(let n=0;n<3;n++){let i=new Be;i.name=t+["","-n","-ard"][n],i.colorSpace=n===0?ge:ai,i.wrapS=i.wrapT=gi,e[o2[n]]=i,this.items.push(i)}e.aoMap=e.displacementMap=e.roughnessMap}this.detail={value:0}}async load(t){let e=0;await Promise.all(this.items.map(async n=>{let i=new Image;i.src="assets/"+n.name+".webp",await i.decode(),n.userData.source=i,t(++e/this.items.length)}))}apply(t,e){for(let n of this.items){let i=n.userData.source,r=Math.min(t.aniso,e.capabilities.getMaxAnisotropy());if(n.image?.width===t.texture&&n.anisotropy===r)continue;let o=i;if(t.texture<i.width){o=document.createElement("canvas"),o.width=o.height=t.texture;let a=o.getContext("2d");a.imageSmoothingQuality="high",a.drawImage(i,0,0,t.texture,t.texture)}n.image&&n.image.width!==o.width&&n.dispose(),n.image=o,n.anisotropy=r,n.needsUpdate=!0}this.detail.value=t.geometry}enhance(t){let e=new Set;t.traverse(n=>{if(n.material)for(let i of Array.isArray(n.material)?n.material:[n.material]){if(e.has(i)||!i.isMeshStandardMaterial||!i.map||!i.normalMap||!i.roughnessMap||!this.items.includes(i.roughnessMap))continue;e.add(i);let r=i.onBeforeCompile,o=i.customProgramCacheKey();i.customProgramCacheKey=()=>o+"rawRelief3",i.onBeforeCompile=(a,c)=>{r.call(i,a,c),a.uniforms.rfLod=this.detail;let l=jt,h=(u,d)=>l[u].split(d).join("rfUV");a.fragmentShader=`uniform float rfLod;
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
       if(rfLod>1.5&&vViewPosition.z<6.)mapN.xy+=(texture2D(normalMap,rfUV*5.71).xy-.5)*.34*(1.-smoothstep(2.,6.,vViewPosition.z));`))}}})}};var{sin:Gi,cos:bm,min:er,max:io,round:ba}=Math,ql=class{constructor(t,e){this.s=e,this.r=new zl({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.r.info.autoReset=!1,this.r.outputColorSpace=ge,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=aa,this.scene=new Yo,this.scene.background=new Wt(.99,1.28,1.61),this.scene.fog=new Xo(8751502,.0095),this.cam=new Ye(74,1,.034,145),this.scene.add(this.cam),this.lens=new Hl(this.r),this.surfaces=new Wl,this.dir=new H(-.46,.82,-.32).normalize(),this.sun=new Yr(16772819,3.2),this.sun.castShadow=!0,this.sun.layers.enable(1),this.hemi=new ra(14018559,11048057,1.25),this.hemi.layers.enable(1),this.rig=new Yr(16773599,1.08),this.rig.position.set(-2,4,3),this.rig.layers.set(1),this.cam.add(this.rig,this.rig.target),this.scene.add(this.hemi,this.sun,this.sun.target),this.sun.shadow.normalBias=.027,this.sun.shadow.bias=-115e-6,this.sun.shadow.radius=2,this.ratio=1,this.shadowFactor=1,this.tick=0,this.hot=0,this.fpsSamples=[],this.motion={swayX:0,swayY:0,stride:0,pace:0,intensity:1},this.flash=new Ws(16763513,0,6,2),this.flash.layers.enable(1),this.scene.add(this.flash),this.flashTime=0,this.resize()}async load(t,e){await this.surfaces.load(e),this.surfaces.apply(this.s,this.r);let n=this.map=t(this.surfaces.textures);this.scene.add(n.group),this.surfaces.enhance(n.group),this.irradiance=_m(n),this.locals=[],n.group.traverse(i=>{i.isPointLight&&this.locals.push(i)}),this.hero(0),this.apply(),this.capture()}capture(){if(this.probe&&(this.probe.dispose(),this.probe=null),!this.s.reflections){this.scene.environment=null;return}let t=[0,64,128,256][this.s.reflections];this.probe=new Hr(t,{type:this.lens.hdr?_i:dn,generateMipmaps:!0,minFilter:Wn});let e=new Vr(.1,110,this.probe);e.position.set(0,2.9,0);let n=this.r.shadowMap.enabled;this.r.shadowMap.enabled=!1,this.scene.environment=null,e.update(this.r,this.scene),this.r.shadowMap.enabled=n;let i=this.prefilter??(this.prefilter=new to(this.r)),r=this.probe;this.probe=i.fromCubemap(r.texture),this.probe.sourceResolution=t,r.dispose(),this.scene.environment=this.probe.texture,this.r.shadowMap.needsUpdate=!0}resize(){let{r:t,s:e,cam:n}=this,i=innerWidth/innerHeight,r=er(innerHeight*devicePixelRatio,e.size==="Native"?2160:e.size);t.setSize(ba(r*i),ba(r),!1),n.aspect=i,n.updateProjectionMatrix(),this.setScale()}setScale(){let{width:t,height:e}=this.r.domElement,n=er(1.5,this.s.scale*.01*this.ratio,Math.sqrt(96e5/(t*e)));this.lens.samples(this.s.aa&&this.s.geometry>=2&&this.ratio>.86&&t*e*n*n<48e5),this.lens.size(io(2,ba(t*n)),io(2,ba(e*n)))}shadow(){let{sun:t,s:e,cam:n}=this,i=t.shadow,r=er(this.r.capabilities.maxTextureSize,ba(e.sizeShadow*this.shadowFactor));i.mapSize.x!==r&&(i.map?.dispose(),i.map=null,i.mapSize.set(r,r));let o=e.shadowDistance;Object.assign(i.camera,{near:.4,far:150,left:-o,right:o,top:o,bottom:-o}),i.camera.updateProjectionMatrix();let a=io(0,1-o/34);t.target.position.set(Math.round(n.position.x*a),2,Math.round(n.position.z*a)),t.position.copy(t.target.position).addScaledVector(this.dir,72),this.r.shadowMap.needsUpdate=!0}apply(){let{s:t,r:e}=this;this.ratio=1,this.shadowFactor=1,this.hot=0,this.fpsSamples=[],this.resize(),this.surfaces.apply(t,e),e.shadowMap.enabled=t.shadows>0;let n=t.shadows===1?Ru:t.shadows===3?oa:aa;n!==e.shadowMap.type&&(e.shadowMap.type=n,this.scene.traverse(i=>{if(i.material)for(let r of Array.isArray(i.material)?i.material:[i.material])r.needsUpdate=!0})),this.shadow(),this.hemi.intensity=t.lighting===0?1.55:.97,this.sun.intensity=t.shadows?4.43:1.24,this.locals?.forEach((i,r)=>i.visible=r<t.lighting),this.scene.environmentIntensity=[0,.3,.37,.41][t.reflections],this.map&&(this.map.update(this.cam,t,0),(this.probe?.sourceResolution||0)!==[0,64,128,256][t.reflections]&&this.initialized&&this.capture(),this.scene.environment=t.reflections?this.probe?.texture:null)}async warm(t=this.view){this.view=t;let{r:e,scene:n,cam:i,lens:r}=this,o=u=>e.compileAsync?e.compileAsync(u,i,n):Promise.resolve(e.compile(u,i,n)),a=n.fog,c=e.getRenderTarget(),l,h;try{e.setRenderTarget(r.main),l=o(n),t&&(i.layers.set(1),n.fog=null,e.setRenderTarget(r.hands),h=o(t))}finally{i.layers.set(0),n.fog=a,e.setRenderTarget(c)}await Promise.all([l,h]),this.initialized=!0}adapt(t){let e=this.s;if(!e.dynamic&&!e.autoShadow||t<=0||t>260)return;let n=1e3/er(e.target,typeof e.limitFPS=="number"?e.limitFPS:999);if(this.fpsSamples.push(t),this.fpsSamples.length<56)return;let i=this.fpsSamples.sort((a,c)=>a-c),r=i[28],o=i[48];this.fpsSamples=[],r>n*1.22||o>n*1.6?this.hot++:r<n*1.025&&o<n*1.16?this.hot--:this.hot=0,this.hot>=2&&(e.dynamic&&this.ratio>.61?(this.ratio=io(.6,this.ratio-.1),this.setScale()):e.autoShadow&&e.sizeShadow>1024&&this.shadowFactor===1&&(this.shadowFactor=.5,this.shadow()),this.hot=0),this.hot<=-4&&(e.dynamic&&this.ratio<.99?(this.ratio=er(1,this.ratio+.05),this.setScale()):e.autoShadow&&this.shadowFactor===.5&&r<n*.8&&(this.shadowFactor=1,this.shadow()),this.hot=0)}hero(t,e=!1){let n=this.map.hero,i=this.cam;i.position.set(n.x,n.y+.025*Gi(t*.7),n.z),i.rotation.set(n.pitch+.019*Gi(t*.28),n.yaw+(e?.92:.085)*Gi(t*(e?.85:.12)),.003,"YXZ"),i.fov=e?this.s.fov:i.aspect<1?79:64,i.updateProjectionMatrix(),this.motion.swayX=this.motion.swayY=0}follow(t,e,n=!1,i=0){let r=this.motion,o=this.cam,a=this.s,c=(b,T,E)=>n?T:ga.lerp(b,T,1-Math.exp(-e*E));(n||this.yaw==null)&&(this.yaw=t.yaw,this.pitch=t.pitch,r.swayX=r.swayY=0);let l=(a.reduced?.13:1)*(1-a.stabilizer*.007),h=Math.hypot(t.vx,t.vz);r.intensity=(a.reduced?.18:1)*a.sway*.01,r.pace=c(r.pace,t.grounded?er(1,h/5.5):0,10),r.stride+=e*er(h*2.15+2,16);let u=t.yaw-this.yaw,d=t.pitch-this.pitch;this.yaw=t.yaw,this.pitch=t.pitch,r.swayX=c(r.swayX,ga.clamp(u/io(e,.001)*.029,-.1,.1),12),r.swayY=c(r.swayY,ga.clamp(d/io(e,.001)*.025,-.085,.085),13);let f=bm(t.yaw)*t.vx-Gi(t.yaw)*t.vz,m=a.bob*.01*l*(1-t.aim*.78),y=.044*r.pace*Gi(r.stride)*m,g=.0045*Gi(performance.now()*.0019)*l;r.eye=c(r.eye??t.eye,t.eye,26),o.position.set(t.x+bm(t.yaw)*y+t.vx*i,t.y+r.eye+g+.039*Gi(2*r.stride)*m*r.pace-.056*t.land*l,t.z-Gi(t.yaw)*y+t.vz*i);let p=o.position.y<3.4&&(Math.abs(t.x)>17||t.z>11.5||t.z<-8.5);this.rig.intensity=c(this.rig.intensity,p?.41:1.08,5),this.rig.color.setHex(p?13493234:16773599);let _=(-.009*f+.034*Gi(r.stride)*r.pace+.32*r.swayX)*l*a.roll*.01;o.rotation.set(t.pitch+g-.18*r.swayY*l+.013*t.kick*l-.02*t.land*l,t.yaw-.18*r.swayX*l,_,"YXZ"),o.fov=c(o.fov,a.fov-17*t.aim+4*t.sprint*l,12),o.updateProjectionMatrix()}pulse(t){!this.s.lighting||this.s.safe||(this.flashTime=1,this.flash.position.copy(t))}render(t,e){let{s:n,r:i,scene:r,cam:o,sun:a}=this;this.flashTime*=Math.exp(-t*32),this.flash.intensity=this.flashTime*2.7*n.lighting,this.map.update(o,n,t),this.tick++,i.info.reset(),i.shadowMap.autoUpdate=!1,n.shadows&&this.tick%[1,5,2,1][n.shadows]===0&&(n.shadowDistance<34&&this.shadow(),i.shadowMap.needsUpdate=!0),this.lens.render(r,o,a,n,t,this.motion,e,this.flashTime)}};function wm(){if(typeof document>"u")return{};let s=4711,t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function e(c,l,h,u){let d=document.createElement("canvas");d.width=l,d.height=h;let f=d.getContext("2d");u(f,l,h);let m=new oi(d);return m.name=c,m.anisotropy=4,m.wrapS=m.wrapT=gi,m.colorSpace=ge,m}function n(c,l,h){return c+(l-c)*h*h*(3-2*h)}function i(c,l,h){let u=c.createImageData(l,h),d=u.data,f=[7,13,29,67].map(m=>({n:m,a:Array.from({length:m*m},()=>t()-.5)}));for(let m=0;m<h;m++)for(let y=0;y<l;y++){let g=(y+m*l)*4,p=0;for(let{n:T,a:E}of f){let x=y*T/l,v=m*T/h,M=x|0,w=v|0,S=(M+1)%T,A=(w+1)%T,I=n(E[M+w*T],E[S+w*T],x-M),C=n(E[M+A*T],E[S+A*T],x-M);p+=n(I,C,v-w)}let _=t()>.97?t()*87:0,b=Math.min(255,241+p*21+(t()-.5)*33-_);d[g]=b,d[g+1]=b,d[g+2]=b,d[g+3]=255}c.putImageData(u,0,0);for(let m=0;m<1760;m++){let y=t()*l,g=t()*h,p=t()<.45,_=t()**7;c.strokeStyle=p?"#fffff59f":"#150f0a4d",c.lineWidth=.4+1.7*t(),c.beginPath(),c.moveTo(y,g),c.lineTo(y+1+_*37,g+1+(t()-.5)*_*26),c.stroke()}}let r=e("Flecked paint",512,512,i),o=e("Spiral drainage pipe",256,256,(c,l,h)=>{i(c,l,h);for(let u=0;u<16;u++)c.fillStyle="#251b1291",c.fillRect(0,u*16,l,4),c.fillStyle="#ffffffad",c.fillRect(0,u*16+4,l,2),c.fillStyle="#39241734",c.fillRect(0,u*16+14,l,2)}),a=e("Off-road tread",512,256,(c,l,h)=>{i(c,l,h);for(let u=0;u<32;u++)for(let d=0;d<6;d++){let f=u*16,m=39+d*30,y=d<3?9:-9;c.strokeStyle="#100f0b91",c.lineWidth=4,c.beginPath(),c.moveTo(f,m),c.lineTo(f+y,m+30),c.stroke()}for(let u of[19,40,96,159,215,236])c.fillStyle="#140c037d",c.fillRect(0,u,l,6),c.fillStyle="#ffffffdc",c.fillRect(0,u+6,l,3)});return{wear:r,hose:o,tread:a}}var Xl=Math.PI*2;function Mm(s){let t=typeof document>"u"?{}:document.createElement("canvas"),e=768,n=384;t.width=e*4,t.height=n*8;let i=t.getContext?.("2d")||new Proxy({measureText(){return{width:360}}},{get:(E,x)=>E[x]||(()=>({addColorStop(){}}))}),r=new Map;function o(E,x){let v=r.size,M=v%4*e,w=Math.floor(v/4)*n;r.set(E,[(M+3)/t.width,1-(w+n-3)/t.height,(e-6)/t.width,(n-6)/t.height]),i.save(),i.translate(M,w),i.beginPath(),i.rect(0,0,e,n),i.clip(),x(),i.restore()}function a(E,x,v,M,w){i.fillStyle=w,i.fillRect(E,x,v,M)}function c(E,x,v=0){i.beginPath();for(let M=0;M<E.length;M+=2)i.lineTo(E[M],E[M+1]);v?(i.strokeStyle=x,i.lineWidth=v,i.stroke()):(i.fillStyle=x,i.fill())}function l(E,x,v,M,w){i.beginPath(),i.fillStyle=w,i.ellipse(E,x,v,M,0,0,Xl),i.fill()}function h(E,x,v,M,w,S,A="900 100px Arial",I=0){i.save(),i.font=A,i.fillStyle=S,i.textAlign="center",i.textBaseline="middle",i.translate(x,v),i.transform(M/i.measureText(E).width,0,-I*w/100,w/100,0,0),i.fillText(E,0,0),i.restore()}let u="#f1e6c9",d="#eabe4e",f="#973519",m="#1d3035",y="#236372",g="#121c1e",p="#b0472d",_=(E,x,v,M,w,S)=>{for(let A=0;A<w;A++)for(let I=0;I<S;I++)a(E+I*v/S,x+A*M/w,v/S+1,M/w+1,(I+A)%2?g:u)};function b(E=1){i.save();for(let x=0;x<14400*E;x++){let v=s()*e,M=s()*n,w=Math.pow(s(),16);i.globalAlpha=.04+.17*s(),a(v,M,.7+s()*3,.7+s()*3+15*w,s()<.7?"#362118":"#cbb19c")}i.globalCompositeOperation="destination-out";for(let x=0;x<1700*E;x++)i.globalAlpha=.3+.6*s(),a(s()*e,s()*n,.5+s()*2,.5+Math.pow(s(),7)*14,g);i.restore()}o("mast",()=>{a(0,0,e,n,m),a(0,0,e,28,d),a(0,356,e,28,d),_(0,36,102,312,6,2),h("FOUNDRY",425,155,578,208,u,"900 100px Arial",.17),h("R A C E W A Y   / /   1 9 8 4",410,291,544,63,d),b()});for(let[E,x,v,M,w]of[["vortex","VORTEX",u,"#26446a","M O D E L    S P O R T S"],["bolt","BOLT",u,f,"RACING   / /   SYSTEMS"],["track","DIRT  SERIES",g,d,"F   O   U   N   D   R   Y"],["logo","F / R",d,m,"F O U N D R Y"]])o(E,()=>{a(0,0,e,n,M);for(let S=0;S<5;S++)c([S*157-100,397,S*157,0,S*157+58,0,S*157-42,397],"#eeeeee10");a(55,251,645,8,v),h(x,390,166,629,229,v,"900 100px Arial",.22),h(w,376,310,570,68,v),b(.8)});for(let[E,x,v]of[["store","02","STORES"],["pit","03","PIT LANE"],["office","01","TIMING"],["service","04","SERVICE"],["exit","\u2197","EXIT"]])o(E,()=>{a(0,0,e,n,E==="exit"?"#276458":m),a(0,0,204,n,E==="exit"?u:d),h(x,102,200,156,204,m),h(v,484,199,461,173,u),b(.7)});o("warning",()=>{a(0,0,e,n,d);for(let E=-3;E<9;E++)c([E*160+35,0,E*160-98,384,E*160-15,384,E*160+118,0],g);b()}),o("flag",()=>{_(0,0,e,n,6,12),b(.75)}),o("paper",()=>{a(0,0,e,n,u),h("PLEASE RETURN TRANSPONDERS",382,47,710,56,g),a(30,96,710,8,f);for(let E=0;E<8;E++)for(let x=0;x<2;x++)a(40+x*370,127+E*24,260+s()*55,6,"#442e23b0");h("FOUNDRY     /     SERVICE      -      1984",372,348,581,33,f),b(.65)}),o("poster",()=>{a(0,0,e,n,u),a(0,0,e,103,p),_(0,102,765,216,4,15);for(let E=0;E<4;E++)c([236+E*74,102,126+E*74,318,351+E*74,318,462+E*74,102],E%2?d:m);h("ENDURANCE",384,63,700,102,u,"900 100px Arial",.15),h("07",385,226,192,245,u,"900 100px Arial",.15),h("F I N A L    2 0 0 6",386,360,670,60,g),i.globalCompositeOperation="destination-out";for(let E=0;E<100;E++)a(E*8,0,9,s()*7,g),a(E*8,n-s()*20-45*Math.sin(E*.2),9,75,g);i.globalCompositeOperation="source-over",b(1.34)}),o("lane",()=>{h("P I T    E N T R Y",383,82,665,125,u),c([90,215,518,215,518,155,685,249,518,350,518,286,90,286],u),b(2.5)}),o("arrows",()=>{for(let E=0;E<4;E++){let x=E*175;c([x+28,26,x+126,26,x+228,183,x+126,355,x+28,355,x+122,183],d)}b(1.2)}),o("mural",()=>{i.lineJoin=i.lineCap="round";for(let v=0;v<1050;v++){let M=85+s()*508,w=78+s()*248,S=s()**3;l(M,w,S*11,S*11,[p,y,m,d][v%4]+"a9")}for(let v=0;v<17;v++){let M=v*Xl/17;i.save(),i.translate(408,199),i.rotate(M),c([-20,80,-16,155,16,155,20,80],g),c([-11,80,-8,148,8,148,11,80],d),i.restore()}l(408,199,140,140,g),l(408,199,125,125,p),l(408,199,113,113,g);let E=[[26,305,238,284,278,297,22,344],[31,149,169,235,303,238,46,192],[32,80,228,185,309,176,176,83],[484,277,589,315,731,199,613,343],[435,116,637,69,714,30,648,112],[452,127,618,116,743,65,571,199]];for(let v=0;v<E.length;v++)c(E[v],g,15),c(E[v],v%2?y:p);for(let v=0;v<14;v++){let M=v*13+226;i.beginPath(),i.moveTo(87,M-68),i.bezierCurveTo(280,M-185,254,M+43,467,M-39),i.bezierCurveTo(697,M-159,585,M+23,744,M-108),i.strokeStyle=v%3?[y,m,y,"#78c1b3",d,y,y][v%7]:g,i.lineWidth=9,i.stroke()}let x=[283,117,314,69,393,40,450,46,504,90,528,166,496,199,467,232,427,265,345,259,319,214,274,183,283,117];c(x,g,24),c(x,u),c([296,105,372,60,438,57,480,78,345,80],d),c([291,121,406,166,513,119,501,179,438,183,400,204,359,180,299,173],g),c([319,147,397,168,356,171],d),c([481,145,426,170,462,171],p);for(let v=0;v<4;v++)c([348+v*24,210,357+v*21,246],g,13);c([389,45,410,112,428,52],p),b(1.5)});for(let[E,x,v,M]of[["graffA","NOIZ!","#469683","#b85a42"],["graffB","VOID","#ab713f","#44798a"],["graffC","FREAK","#a96d74","#4f877b"]])o(E,()=>{i.save(),i.translate(362,177),i.transform(1,-.16,-.22,1,0,0),i.lineCap="round",i.lineJoin="round",i.font="900 160px Arial",i.textAlign="center";for(let w=0;w<130;w++){i.globalAlpha=.8;let S=(s()-.5)*643,A=(s()-.5)*203;l(S,A,s()*27,s()*39,w%3?M:v),a(S,A,1+s()**3*6,80*s(),s()>.48?v:M)}for(let[w,S,A]of[[M,66,0],[m,53,11],[u,34,0],[g,22,0]])i.strokeStyle=w,i.lineWidth=S,i.strokeText(x,A,55+A);i.fillStyle=v,i.fillText(x,0,55),c([-262,77,262,67,-13,106],g),i.restore(),b(2)});for(let E=0;E<2;E++)o("tag"+E,()=>{for(let x=0;x<11;x++){let v=x%3?"#241711b0":"#343e4e94";i.save(),i.translate(43+x*58+s()*90,155+65*s()),i.rotate(s()-.5),i.beginPath(),i.moveTo(50,-94),i.bezierCurveTo(-120+s()*150,-186,-95,108,49,-11),i.quadraticCurveTo(48,51,49+s()*65,153),i.lineWidth=5+7*s(),i.strokeStyle=v,i.stroke(),i.restore()}i.beginPath(),i.ellipse(359,181,340,96,-.22,0,Xl),i.strokeStyle="#151310b4",i.lineWidth=4,i.stroke(),b(.3)});for(let E=0;E<3;E++)o("stain"+E,()=>{for(let v=0;v<16;v++){let M=s()*690+42,w=s()*86+10,S=E===1?"#733417":"#241f18";for(let A=0;A<110;A++){let I=M+(s()-.5)*w,C=Math.pow(s(),2)*353;i.globalAlpha=.035+s()*.1,a(I,6,s()*4,C,S)}}let x=i.createLinearGradient(0,0,0,n);x.addColorStop(0,"#ffffff"),x.addColorStop(.13,"#ffffff"),x.addColorStop(.78,"#fff3"),x.addColorStop(1,"#fff0"),i.globalAlpha=1,i.globalCompositeOperation="destination-in",a(0,0,e,n,x)});for(let E=0;E<3;E++)o("crack"+E,()=>{let x=(v,M,w,S,A)=>{let I=S;for(;S-- >0;){let C=v,B=M;w+=(s()-.5)*1.12,v+=Math.cos(w)*16,M+=Math.sin(w)*16;let N=A*(S/I+.2);c([C+1,B+1,v+1,M+1],"#e4e3d9b0",N*1.65),c([C,B,v,M],"#241915ae",N),I>14&&s()<.19&&x(v,M,w+.92,9,N*.54)}};for(let v=0;v<5;v++)x(383,139,v*Xl/5,22+Math.floor(s()*9),2+s()*5)});o("wear",()=>{for(let E=0;E<4;E++){let x=(E-1.5)*172;for(let v=0;v<480;v++){let M=s()-.5,w=e/2+x+40*Math.sin(M*3),S=n/2+M*n*.91;a(w+s()*39-19,S,4+s()*11,s()*17,"#1612102e")}}}),o("grate",()=>{a(0,0,e,n,"#1b1f1d");for(let E=0;E<28;E++)for(let x=0;x<10;x++)a(E*28,x*39,7,39,"#484b47"),a(E*28,x*39,26,4,"#6e6e61");b(.35)}),o("drain",()=>{for(let E=0;E<32;E++){let x=104+s()*550,v=87+s()*220,M=i.createRadialGradient(x,v,0,x,v,76);M.addColorStop(0,"#29272149"),M.addColorStop(1,"#21181400"),a(x-80,v-80,160,160,M)}}),o("grid",()=>{i.strokeStyle="#273232d0",i.lineWidth=3;for(let E=-12;E<38;E++)c([E*30,0,E*30+360,384],"#252625",2),c([E*30,0,E*30-360,384],"#353333",2)});let T=new oi(t);return T.colorSpace=ge,T.anisotropy=8,T.name="The Foundry \xB7 handpainted lettering and weathering",{map:T,labels:r}}var xe=Math.PI*2,Ae=(...s)=>new H(...s),Yl=(s,t,e)=>s+(t-s)*e,{min:a2,max:rE,abs:Sm,sin:nr,cos:ir,floor:oE}=Math,Tm=Ae(0,1,0),Em=new Map;function Am(s){if(typeof s=="object")return s;let t=Em.get(s);return t||(t=new Wt(s),Em.set(s,t)),t}var c2=(s,t)=>Am(s).clone().multiplyScalar(t),l2=[1.61,.72,3.04,1.09,2.43,.15],hd=class{constructor(t,e){this.mat=t,this.layer=e,this.p=[],this.c=[],this.n=[],this.t=[],this.i=[]}vertex(t,e,n,i,r,o,a,c,l,h=1){let u=Am(l);this.p.push(t,e,n),this.n.push(i,r,o),this.t.push(a,c),this.c.push(u.r*h,u.g*h,u.b*h)}quad(t,e,n,i,r,o,a,c,l,h,u,d,f=null){let m=this.p.length/3,y=r*l-o*c,g=o*a-i*l,p=i*c-r*a,_=1/(Math.hypot(y,g,p)||1);y*=_,g*=_,p*=_,f&&(y=f.x,g=f.y,p=f.z);let[b,T,E,x]=u||[0,0,Math.hypot(i,r,o)/2.2,Math.hypot(a,c,l)/2.2],v=Array.isArray(d)?d:[d??1,d??1,d??1,d??1];this.vertex(t,e,n,y,g,p,b,T,h,v[0]),this.vertex(t+i,e+r,n+o,y,g,p,b+E,T,h,v[1]),this.vertex(t+i+a,e+r+c,n+o+l,y,g,p,b+E,T+x,h,v[2]),this.vertex(t+a,e+c,n+l,y,g,p,b,T+x,h,v[3]),this.i.push(m,m+1,m+2,m,m+2,m+3)}finish(){if(!this.p.length)return null;let t=new We;for(let[n,i,r]of[["position","p",3],["normal","n",3],["uv","t",2],["color","c",3]])t.setAttribute(n,new re(this[i],r)),this[i]=null;t.setIndex(this.i),this.i=null,t.computeBoundingBox(),t.computeBoundingSphere();let e=new Ee(t,this.mat);return e.castShadow=!this.mat.userData.noCast&&this.layer===0,e.receiveShadow=!this.mat.isMeshBasicMaterial,e.name="Foundry \xB7 "+this.mat.name+(this.layer?" / details":""),e}};function h2(){if(typeof document>"u")return{mark(){},texture:()=>new Be};let s=document.createElement("canvas"),t=1536;s.width=t,s.height=t;let e=s.getContext("2d");return e.setTransform(t/50,0,0,t/36,t/2,t/2),{mark:(i,r,o,a,c=.5)=>{e.save(),e.translate(i,r);for(let[l,h]of[[.08,1],[.18,.54],[.32,.22],[.55,.15],[.82,.08]])e.fillStyle="rgba(28,19,11,"+Math.min(.7,h*c)+")",e.beginPath(),e.roundRect(-o*.5-l,-a*.5-l,o+l*2,a+l*2,l+.01),e.fill();e.restore()},texture(){let i=new oi(s);return i.name="Occupancy \xB7 baked contact shadows",i.anisotropy=4,i.colorSpace=ge,i}}}function Cm(s){let t=61833905,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=(j,W)=>Yl(j,W,e()),i=j=>{t=j},r=new Le,o=new Map,a=[],c={},l=[],h=[],u=new Set;r.name="The Foundry / RC exhibition centre";let d=0,f=null,{map:m,labels:y}=Mm(e);u.add(m);function g(j,W,O="standard"){let V=O==="standard"?hn:O==="lit"?ia:Pn,q=new V({...W,vertexColors:!0});return q.name=j,c[j]=q,q}for(let j of["concrete","plaster","wood","metal","gravel","tiles"]){let W=s[j]||{},O=j==="metal",V=g(j,{color:16777215,roughness:O?.87:1,metalness:O?.34:0});if(W.map){for(let q of["map","normalMap","roughnessMap","aoMap"])W[q]&&(V[q]=W[q]);V.userData.height=W.displacementMap,V.normalScale.setScalar(j==="gravel"?.82:j==="plaster"?.6:.77),V.aoMapIntensity=.84}}let{wear:p,hose:_,tread:b}=wm();for(let j of[p,_,b])j&&u.add(j);g("trim",{roughness:.62,metalness:.3,map:p||null}),g("hose",{roughness:.86,map:_||null,bumpMap:_||null,bumpScale:.0021}),g("tire",{roughness:.81,map:b||null,bumpMap:b||null,bumpScale:.0037}),g("satin",{roughness:.41,metalness:.67}),g("plain",{roughness:.89,map:p||null}),g("bleed",{opacity:.66,transparent:!0,depthWrite:!1,side:en}),g("rubber",{roughness:.95}),g("leaf",{side:en,roughness:.83}),g("paint",{map:m,transparent:!0,depthWrite:!1,side:en,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},"lit"),g("pane",{color:12705516,opacity:.19,transparent:!0,roughness:.13,metalness:.4,depthWrite:!1,side:en}),g("skylight",{color:16775661,side:en},"unlit").color.multiplyScalar(4.5),g("tube",{color:16775661},"unlit").color.multiplyScalar(4);for(let j of["skylight","paint","tube","bleed","pane"])c[j].userData.noCast=!0;let x=h2();function v(j,W=0,O=0){let V=f||o,q=f?"free":d?(W<-12?"west":W>12?"east":"mid")+(O>1?"s":"n"):"building",et=j+d+q,ot=V.get(et);if(!ot){if(!c[j])throw Error("Unknown material "+j);ot=new hd(c[j],d),V.set(et,ot)}return ot}function M(j,W,O,V,q,et,ot="concrete",lt={}){let Ut={x:j,y:W,z:O,hx:V/2,hy:q/2,hz:et/2,mat:ot,...lt};return h.push(Ut),W-q*.5<=.05&&W+q*.5>.06&&V*et<200&&x.mark(j,O,V,et,.42),Ut}function w(j,W,O,V,q,et,ot,lt,Ut,z,Et){v(j,W,V).quad(W-et*ot*.5,O-lt*.5,V+q*ot*.5,et*ot,0,-q*ot,0,lt,0,Ut,z,Et)}function S(j,W,O,V,q,et,ot,lt,Ut,z=0){let Et=nr(z),ut=ir(z);v(j,W,V).quad(W-ut*q/2+Et*et/2,O,V+Et*q/2+ut*et/2,ut*q,0,-Et*q,-Et*et,0,-ut*et,ot,lt,Ut)}function A(j,W,O,V,q,et,ot,lt,Ut=16777215){if(!y.has(j))throw Error(j);w("paint",W,O,V,q,et,ot,lt,Ut,y.get(j))}function I(j,W,O,V,q,et,ot=16777215,lt=0){S("paint",W,O,V,q,et,ot,y.get(j),1,lt)}function C(j,W,O,V,q,et,ot,lt=16777215,Ut,z=0){let Et=v(j,W,V),ut=nr(z),wt=ir(z),gt=(W*.423+V*.241+l2[j.length%6])%2,Ht=(O*.374+V*.361+W*.135)%2,xt=2.12,Rt=wt*q,ee=-ut*q,qt=ut*ot,U=wt*ot,R=W-(Rt+qt)/2,Q=O-et/2,it=V-(ee+U)/2,at=[gt,Ht,q/xt,et/xt],rt=[gt+.37,Ht,ot/xt,et/xt],dt=!f&&Q>-.16&&Q<.2&&et>.16?[.7,.67,1,.96]:1;Et.quad(R+qt,Q,it+U,Rt,0,ee,0,et,0,lt,at,dt),Et.quad(R+Rt,Q,it+ee,-Rt,0,-ee,0,et,0,lt,at,dt),Et.quad(R,Q,it,qt,0,U,0,et,0,lt,rt,dt),Et.quad(R+qt+Rt,Q,it+U+ee,-qt,0,-U,0,et,0,lt,rt,dt),Et.quad(R+qt,Q+et,it+U,Rt,0,ee,-qt,0,-U,lt,[gt,Ht,q/xt,ot/xt],1),(Q>.012||f)&&Et.quad(R,Q,it,Rt,0,ee,qt,0,U,lt,[gt,Ht,q/xt,ot/xt],.68),Ut&&M(W,O,V,q,et,ot,typeof Ut=="string"?Ut:j)}function B(j,W,O,V,q,et,ot,lt,Ut,z=16777215){let Et=Ae(W,O,V),ut=Ae(q-W,et-O,ot-V),wt=ut.length();if(wt<1e-4)return;ut.normalize();let gt=Ae().crossVectors(ut,Sm(ut.y)<.94?Tm:Ae(0,0,1)).normalize(),Ht=Ae().crossVectors(gt,ut).normalize(),xt=v(j,W,V);Et.addScaledVector(gt,-lt/2).addScaledVector(Ht,-Ut/2),gt.multiplyScalar(lt),Ht.multiplyScalar(Ut),ut.multiplyScalar(wt);let Rt=(ee,qt,U)=>xt.quad(ee.x,ee.y,ee.z,qt.x,qt.y,qt.z,U.x,U.y,U.z,z);Rt(Et.clone().add(Ht),gt,ut),Rt(Et.clone().add(gt),ut,Ht),Rt(Et.clone().add(gt),gt.clone().negate(),ut),Rt(Et.clone().add(Ht),ut,Ht.clone().negate()),Rt(Et.clone().add(Ht).add(ut),gt,Ht.clone().negate()),Rt(Et,gt,Ht)}function N(j,W,O,V,q,et,ot=16777215,lt="y",Ut=10,z=q,Et=0){let ut=lt==="y"?[W,O+et/2,V]:lt==="x"?[W+et/2,O,V]:[W,O,V+et/2],wt=lt==="y"?[W,O-et/2,V]:lt==="x"?[W-et/2,O,V]:[W,O,V-et/2];L(j,...wt,...ut,q,ot,Ut,z,Et)}function L(j,W,O,V,q,et,ot,lt,Ut=16777215,z=8,Et=lt,ut=0){let wt=v(j,W,V),gt=Ae(W,O,V),Ht=Ae(q,et,ot),xt=Ae(q-W,et-O,ot-V),Rt=xt.length();if(Rt<1e-4)return;xt.normalize();let ee=Ae().crossVectors(xt,Sm(xt.y)<.99?Tm:Ae(0,0,1)).normalize(),qt=Ae().crossVectors(ee,xt).normalize(),U=wt.p.length/3,R=(it,at,rt,Ct,dt=1)=>wt.vertex(it.x,it.y,it.z,at.x,at.y,at.z,rt,Ct,Ut,dt),Q=ut?8:4;for(let it=0;it<=z;it++){let at=it/z*xe,rt=ee.clone().multiplyScalar(ir(at)).addScaledVector(qt,nr(at)),Ct=j==="hose"?it/z:it/z*xe*lt/2,dt=gt.clone().addScaledVector(rt,lt),Lt=Ht.clone().addScaledVector(rt,Et);if(R(dt,rt,Ct,.02,.88),R(Lt,rt,Ct,j==="hose"?1.02:Rt*.5),R(dt,xt.clone().negate(),ir(at)*lt*.5,nr(at)*lt*.5,.75),R(Lt,xt,ir(at)*lt*.5,nr(at)*lt*.5),ut){let _t=gt.clone().addScaledVector(rt,ut),Ot=Ht.clone().addScaledVector(rt,ut);R(_t,rt.clone().negate(),Ct,.02,.5),R(Ot,rt.clone().negate(),Ct,Rt*.5,.52),R(_t,xt.clone().negate(),ir(at)*ut/2,nr(at)*ut/2,.69),R(Ot,xt,ir(at)*ut/2,nr(at)*ut/2,.81)}if(!it)continue;let Mt=U+(it-1)*Q,ht=Mt+Q;wt.i.push(Mt,Mt+1,ht,ht,Mt+1,ht+1),ut?wt.i.push(Mt+4,ht+4,Mt+5,ht+4,ht+5,Mt+5,Mt+6,Mt+2,ht+2,Mt+6,ht+2,ht+6,Mt+7,ht+3,Mt+3,Mt+7,ht+7,ht+3):it>1&&it<z&&wt.i.push(U+2,Mt+2,ht+2,U+3,ht+3,Mt+3)}}function G(j,W){let O=d;d=j,W(),d=O}function D(j,W,O,V){let q=f;f=new Map;let et=new Le;G(0,V);for(let ot of f.values()){let lt=ot.finish();lt&&et.add(lt)}return f=q,r.add(et),et.position.set(j,W,O),et}function k(j,W,O,V,q,et,ot,lt,Ut){let z=D(j,W,O,Ut);l.push({x:j,y:W,z:O,hx:V/2,hy:q/2,hz:et/2,mass:lt,mat:ot,mesh:z})}function Y(j,W,O,V,q,et){let ot=D(j,W,O,()=>C("pane",0,0,0,V,q,et,11325159));M(j,W,O,V,q,et,"glass",{mesh:ot,breakable:!0})}function Z(){let j=x.texture();u.add(j);let W=g("contact",{map:j,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},"unlit");W.userData.noCast=!0,S("contact",0,.003,0,50,36,16777215,[0,0,1,1]);for(let O of o.values()){let V=O.finish();if(!V)continue;let q=V.geometry.boundingBox;r.add(V),O.layer&&a.push({item:V,box:q,layer:O.layer})}o.clear()}function K(j,W){let O=W.detail??2,V=W.geometry??2;for(let{item:q,box:et,layer:ot}of a){let lt=et.distanceToPoint(j.position);q.visible=ot===1?O>=1&&lt<[0,10,22,55][O]:O>1&&V>0&&lt<a2([0,0,15,45][O],[0,11,20,54][V]),q.castShadow=q.visible&&V>=3&&ot===1&&lt<8&&!q.material.userData.noCast}}function tt(){r.removeFromParent();let j=new Set;r.traverse(W=>{W.geometry&&j.add(W.geometry)});for(let W of j)W.dispose();for(let W of u)W.dispose();for(let W of Object.values(c))W.dispose();r.clear()}return{group:r,boxes:h,props:l,reseed:i,aabb:M,wall:w,floorTile:S,box:C,beam:B,tube:L,cyl:N,label:A,plan:I,glass:Y,prop:k,detail:G,finish:Z,update:K,dispose:tt,batch:v,lum:c2,rnd:e,rand:n,shade:x.mark}}var{cos:hE,sin:Rm,abs:uE,min:u2,max:dE}=Math,Wi=10132110,Im=8602673,wa=13537599,mn=3490625,qe=4739154,Pm=2698027,d2=1777696;function Lm(s){let{box:t,wall:e,floorTile:n,label:i,plan:r,beam:o,tube:a,cyl:c,glass:l,aabb:h,batch:u,rnd:d,rand:f,lum:m,detail:y,group:g}=s;h(0,-.22,1.25,31.6,.44,19.1,"dirt");for(let x of[-1,1])h(16.4*x,-.22,1.25,1.2,.44,19.1,"concrete"),h(21*x,-.22,1.25,8,.44,19.1,x<0?"wood":"tiles"),h(0,-.22,x<0?-13.15:14.4,50,.44,x<0?9.7:7.2,"concrete");let p=m(14084349,1.35);n("gravel",0,0,1.25,31.6,19.1,14868691,[0,0,10.3,6.25]);for(let x of[-1,1])n("concrete",16.4*x,0,1.25,1.2,19.1,p),n(x<0?"wood":"tiles",21*x,0,1.25,8,19.1,m(14017779,x<0?1:1.22)),n("concrete",0,0,x<0?-13.15:14.4,50,x<0?9.7:7.2,p,[0,0,16.75,x<0?3.25:2.41]),t("trim",x*15.72,.01,1.26,.15,.034,19,wa);function _(x,v,M,w,S,A){let I=S/A,C=G=>x+G*w,B=G=>v-G*M,N=M?.22:.19;t("concrete",x-M*N/2,3.36,v-w*N/2,M?N:S,6.72,M?S:N,p,"concrete"),h(x-.1*M,9.08,v-.1*w,M?.2:S,4.76,M?S:.2,"glass");let L=(G,D,k,Y,Z,K="trim",tt=.085,j=.13)=>t(K,C(G)+M*tt,D,B(G)+w*tt,M?j:k,Y,M?k:j,Z);for(let G=0;G<A;G++){let D=(G+.5)*I-S/2,k=C(D),Y=B(D),Z=f(.66,1.08);for(let W=0;W<3;W++){let O=[0,.61,4.64][W],V=[.61,4.03,2.08][W];e(W===1?"plaster":W?"wood":"concrete",k+M*.008,O+V/2,Y+w*.008,M,w,I,V,W===1?m(15394780,Z):W?m(15061179,Z*.83):m(10134695,Z),[G*.358,W*.5,I/(W===1?3.07:2.3),V/(W===1?3.07:2.3)],W===0?[.38,.31,.86,.88]:W===1?[.78,.82,.98,.97]:[.78,.68,.92,.95])}L(D,4.62,I,.13,Wi,"trim",.089,.17),L(D,6.75,I,.18,qe,"trim",.08,.17),L(D,10.96,I,.23,Wi,"trim",.025,.15);for(let W=0;W<3;W++){let O=D+(W-1)*I/3,V=I/3;e("skylight",C(O)-M*.018,8.844,B(O)-w*.018,M,w,V-.012,3.98,m(16120572,f(.72,1.24)),null,[.45,.51,.9,.83]);for(let q=0;q<3;q++)L(O-V/2+q*V/3,8.875,q?.028:.07,3.99,qe,"trim",.049,.04)}for(let W=1;W<6;W++)L(D,6.85+W*.665,I,.055,W===3?mn:qe,"trim",.051,.041);let K=D-I/2,tt=C(K),j=B(K);L(K,2.36,.42,4.72,p,"concrete",.13,.26),L(K,7.6,.117,6.3,qe,"trim",.18,.31),L(K,5.47,.31,10.88,mn,"trim",.297,.071),h(tt+.14*M,5.47,j+.14*w,M?.32:.41,10.94,M?.41:.32,"concrete"),y(1,()=>{L(K,.4,.39,.78,Im,"metal",.333,.05);for(let W of[.18,.66,4.12,4.48,6.82])for(let O of[-.107,.107])c("satin",C(K+O)+M*.38,W,B(K+O)+w*.38,.035,.05,Wi,M?"x":"z",6);d()<.65&&i("stain"+G%3,k+M*.018,3.35,Y+w*.018,M,w,I,2.44)})}}_(0,-18,0,1,50,10),_(0,18,0,-1,50,10),_(-25,0,1,0,36,6),_(25,0,-1,0,36,6),h(0,11.24,0,50,.42,36,"metal");let b=-25;for(let[x,v]of[[-20,-16],[-13,-8],[-3.5,1.5],[6.1,10.8],[17,20],[25,25]]){if(x>b){t("plain",(b+x)/2,11.14,0,x-b,.22,36,7633270);let M=Math.floor((x-b)/.34);y(1,()=>{for(let w=0;w<M;w++)t("trim",b+(w+.5)*(x-b)/M,11.004,0,.07,.087,36,9804691)})}if(x===v)break;t("skylight",(x+v)*.5,11.28,0,v-x,.018,36,14872057);for(let M=0;M<=4;M++)t("trim",Yl(x,v,M/4),11.058,0,M%2?.041:.093,.13,36,qe);for(let M=0;M<36;M++)t("trim",(x+v)*.5,11.033,M-17.5,v-x,.08,.054,mn);b=v}for(let x=-15;x<=15;x+=6){for(let v of[8.86,10.57]){for(let M of[-.1,.1])t("trim",0,v+M,x,50,.042,.25,x===-9?5460819:x===9?7042931:x===3?8817026:x===-3?6911090:5528413);t("metal",0,v,x,50,.23,.052,10329748)}for(let v=0;v<25;v++){let M=v*2-25;o("trim",M,8.99,x,M+1,10.42,x,.115,.129,Wi),o("trim",M+1,10.42,x,M+2,8.99,x,.115,.129,Wi),y(1,()=>{for(let w of[-.083,.083])t("trim",M+1,10.35,x+w,.262,.293,.044,qe);v%2===0&&t("trim",M,9.63,x,.061,1.55,.075,Wi)})}for(let v of[-1,1])o("trim",v*24.72,6.6,x,v*21.87,8.8,x,.193,.193,qe);for(let v=-2;v<3;v++){let M=v*9+(x<0?1:-1),w=!(Math.abs(x)===3&&v===2)&&d()<.5;for(let S of[-.55,.55])a("trim",M+S,8.81,x,M+S,7.76,x,.017,mn,6);t("trim",M,7.72,x,1.48,.147,.398,8158066);for(let S of[-.087,.087])c(w?"tube":"trim",M,7.632,x+S,.036,1.36,w?15657177:11120292,"x",8);y(1,()=>{for(let S=0;S<=7;S++)t("trim",M+S*.198-.693,7.59,x,.013,.016,.403,qe)})}}for(let x=-24;x<=24;x+=3)t("trim",x,10.77,0,.09,.197,36,6516075);for(let x of[-23,-15,0,15,23])for(let v=-15;v<15;v+=6)o("trim",x,10.43,v,x,8.97,v+6,.082,.085,qe);for(let x of[-17,-16.52,-5,5,16.43,16.76]){let v=x===-17?.14:x===16.43?.111:.078;c("trim",x,8.47,0,v,36,x===-17?10306865:8420201,"z",12);for(let M=-15;M<16;M+=6)c("trim",x,8.47,M,v+.024,.14,mn,"z",10),t("trim",x,8.625,M,.063,.31,.06,mn)}for(let x of[-9,-3,3,9])for(let v=0;v<2;v++){let M=f(.33,1.55),w=S=>[-17+S*34,8.47-M*Math.abs(Rm(S*2*Math.PI)),x+Rm(S*2*Math.PI)*.12-v*.09];for(let S=0;S<28;S++)a("plain",...w(S/28),...w((S+1)/28),.019,d2,5)}t("concrete",0,3.035,-13.25,49.85,.33,9.5,p,"concrete"),t("metal",0,2.97,-8.47,49.85,.437,.134,10132113,"metal"),t("trim",0,3.173,-8.4,49.85,.09,.11,wa);for(let x of[-21,-15,-8,8,15,21]){t("concrete",x,1.45,-9.1,.43,2.9,.43,p,"concrete"),t("trim",x,.67,-9.1,.48,1.34,.48,9590834);for(let v of[-1,1])t("trim",x,.557+v*.3,-9.1,.485,.14,.485,13413225)}t("metal",0,2.755,-9.1,49.7,.32,.33,12109772,"metal");for(let x of[-20,-12,-3,3,12,20]){t("trim",x,2.802,-15,.245,.137,5.84,qe),t("trim",x,2.793,-10.22,.246,.135,3.9,qe);for(let v of[-10.4,-14.5])t("trim",x,2.66,v,1.39,.1,.23,mn),t("tube",x,2.598,v,1.31,.04,.18,15461084)}for(let[x,v]of[[-24.86,-14.35],[-12.05,12.05],[14.35,24.86]]){let M=Math.ceil((v-x)/1.6);for(let w=0;w<=M;w++){let S=Yl(x,v,w/M);t("trim",S,3.752,-8.57,.052,1.106,.069,qe),t("satin",S,3.23,-8.57,.13,.054,.145,mn)}for(let w of[3.345,3.812,4.3])c("trim",(x+v)/2,w,-8.57,.04,v-x,w>4?wa:qe,"x",8);for(let w of[3.345,3.812,4.3])h((x+v)/2,w,-8.57,v-x,.09,.09,"metal");h((x+v)/2,3.29,-8.57,v-x,.19,.1,"metal")}for(let x of[-13.2,13.2]){for(let v=0;v<20;v++){let M=(v+1)*.16,w=-1.7-(v+.5)*.34;t("trim",x,M-.048,w,2.14,.096,.34,7106672),t("metal",x,M-.1,w+.146,2.14,.17,.035,10132117),(v%4===3||v===0)&&t("trim",x,M-.022,w+.17,2.14,.055,.059,wa),h(x,M/2,w,2.14,M,.34,"metal"),y(1,()=>{for(let S of[-1,1])c("satin",x+.92*S,M+.002,w,.025,.018,Wi,"y",6)})}for(let v of[-1,1]){let M=x+v*1.085;for(let w=0;w<20;w++){let S=-1.7-(w+.5)*.34,A=(w+1)*.16;t("metal",M,A/2,S,.063,A,.34,7629916),h(M,A+.48,S,.086,1.08,.34,"metal")}for(let w=0;w<=5;w++){let S=-1.7-w*1.36,A=.64*w;t("trim",M,A+.54,S,.067,1.08,.073,mn)}for(let w of[.514,1.103])a("trim",M,w,-1.7,M,w+3.2,-8.5,.042,w>1?wa:qe,9);o("trim",M,.045,-1.61,M,3.252,-8.5,.184,.156,7960170)}}for(let x of[-1,1])i(x<0?"vortex":"mast",x*4.7,3.57,-8.325,0,1,6.84,1.29),t("trim",x*4.7,3.57,-8.367,6.88,1.32,.037,mn),h(x*4.7,3.57,-8.37,6.88,1.32,.053,"metal");for(let x of[-19,-10,0,10,19]){i(x===0?"mast":x<0?"vortex":"bolt",x,5.62,-17.65,0,1,x===0?7.5:5.6,1.74);for(let v of[17.6])i(x===0?"mast":x<0?"track":"logo",x,5.69,v,0,-1,x===0?7.5:5.6,1.75)}for(let x of[-24.6,24.6])for(let v=0;v<5;v++)i(["vortex","bolt","logo","track","mast"][v],x,5.68,v*6-12,-Math.sign(x),0,5.64,1.81);function T(x,v,M,w,S,A,I,C,B,N,L=4416615){let G=(S+A)/2,D=A-S,k=x+G*w,Y=v-G*M,Z=M?.21:D,K=M?D:.21;if(t(B,k,I+C/2,Y,Z,C,K,N,B==="plaster"?"concrete":B),!(C<1.7))for(let tt of[-1,1]){let j=k+M*.107*tt,W=Y+w*.107*tt;e("concrete",j,I+.46,W,M*tt,w*tt,D,.92,L,[G*.33,0,D/2.3,.4],[.42,.4,.93,.91]),t("trim",k+M*.116*tt,I+.935,Y+w*.116*tt,M?.025:D,.062,M?D:.025,15063997),t("trim",k+M*.12*tt,I+.028,Y+w*.12*tt,M?.04:D,.077,M?D:.04,mn),D>2.3&&(i("stain"+Math.floor(d()*3),k+.11*M*tt,I+C*.75,Y+.11*w*tt,M*tt,w*tt,D*.98,C*.49),d()<.33&&i("tag"+Math.floor(d()*2),k+.121*M*tt,I+1.27,Y+.121*w*tt,M*tt,w*tt,u2(3.5,D-.22),1.69))}}function E(x,v,M,w,S,A,I,C=0,B=3.29,N="plaster",L=13882829){let G=S;for(let[D,k,Y]of I){let Z=D-k*.5,K=D+k*.5;Z>G&&T(x,v,M,w,G,Z,C,B,N,L);let tt=Y==="glass",j=x+D*w,W=v-D*M,O=tt?2.27:2.42;if(B>O&&T(x,v,M,w,Z,K,C+O,B-O,N,L),tt){T(x,v,M,w,Z,K,C,1.09,N,L);let V=k/2-.04;for(let q of[-1,1])l(j+q*w*k/4,C+1.685,W-q*M*k/4,M?.029:V,1.14,M?V:.029);t("trim",j,C+1.66,W,M?.14:.046,1.2,M?.046:.14,qe),t("trim",j,C+1.092,W,M?.32:k,.05,M?k:.32,Wi)}for(let V of[Z,K]){let q=x+V*w,et=v-V*M;t("trim",q,C+O/2,et,M?.233:.082,O,M?.082:.233,mn),y(1,()=>{if(!tt)for(let ot of[-1,1])c("satin",q,C+1.19+ot*.795,et,.056,.19,12168849,"y",8)})}if(t("trim",j,C+O,W,M?.244:k,.093,M?k:.244,mn),Y&&!tt){let V=C+O+(B-O)*.5;t("trim",j+M*.136,V,W+w*.136,M?.07:1.27,.427,M?1.27:.07,Pm),i(Y,j+M*.176,V,W+w*.176,M,w,1.24,.41)}G=K}A>G&&T(x,v,M,w,G,A,C,B,N,L)}E(-17,0,1,0,-11,8.5,[[-8.9,2.32,"office"],[-5.35,2.9,"glass"],[-1.7,2.26,"exit"],[4.6,2.38,"office"]]),E(17,0,-1,0,-8.5,11,[[-5.65,2.7,"service"],[.62,2.6,"glass"],[5.1,2.75,"pit"],[9.32,1.78]]),E(0,-.8,0,-1,17,24.95,[[20.15,1.92,"office"]],0,3.34,"wood",12960687),E(0,2.7,0,1,17,24.95,[[21.31,2.12,"service"]],0,3.3,"metal",14277327),E(0,-12.8,0,1,-13.5,13.5,[[-9.95,2.32],[-2.94,3.02],[8,2.98]],0,2.87,"wood",13227482),E(0,-13.2,0,1,-13.5,13.5,[[-7.3,2.32,"exit"],[1.32,2.8,"glass"],[8.4,2.1,"store"]],3.2,3.55,"plaster",14080986);for(let x of[-13.4,13.4])E(x,0,-1,0,-18,-13.22,[[-15.53,1.84]],3.2,3.55,"wood",12829372);t("plain",0,6.86,-15.6,27.1,.22,4.8,6908260,"concrete"),E(0,11.5,0,-1,-24.88,24.88,[[-21.62,2.19,"service"],[-12.8,2.88,"pit"],[-7.32,2.9,"glass"],[-1.48,2.51,"exit"],[6.91,2.46,"office"],[14.37,2.72,"store"],[21.7,1.99]],0,3.46,"plaster",14343378),E(-10.19,0,-1,0,11.56,18,[[13.91,1.69,"store"]],0,3.4,"wood",13553352),E(9.06,0,-1,0,11.56,18,[[16.14,1.86,"exit"]],0,3.4,"plaster",12632255),t("plain",0,3.54,14.68,49.94,.16,6.8,7830136,"concrete");for(let x of[-1,1]){let v=21*x;t("plain",v,3.39,1.43,8.2,.2,19.83,7436153,"concrete"),t("trim",x*16.85,3.39,1.43,.1,.24,19.83,qe);for(let M of x<0?[-5,1,4.2,8.4]:[-5,1,7]){let S=x<0&&M===4.2?16769195:M===1?12773119:15657175;t("trim",v,3.218,M,1.82,.14,.394,qe),t("trim",v,3.158,M,1.682,.054,.362,mn);for(let A of[-1,1])c("tube",v,3.11,M+A*.079,.041,1.581,S,"x",9),t("trim",v+A*.808,3.11,M,.058,.118,.331,Wi);y(1,()=>{for(let A=-3;A<=3;A++)t("trim",v+A*.256,3.065,M,.014,.018,.347,qe)})}for(let M of[-.13,.13])c("trim",v+x*1.05+M,2.944,1.44,.077,19.85,M<0?mn:Im,"z",8)}for(let x of[-20,-15,-10,-5,0,5,10,15,20])t("trim",x,3.27,14.74,.31,.16,1.35,Pm),t("tube",x,3.173,14.74,.19,.062,1.25,14414845);for(let[x,v,M,w]of[[-21,2.746,4.2,16769195],[21,2.746,1,12773119],[3,2.298,-14.5,15069951]]){let S=new Ws(w,4.15,4.15,2);S.position.set(x,v,M),S.userData.local=!0,g.add(S)}for(let x of[-1,1])i("mural",x*16.84,1.791,x<0?-1.46:-2.42,-x,0,x<0?3.61:3.32,2.06),i(x===1?"graffB":"graffA",x*16.84,1.58,x===1?7.41:3.37,-x,0,x===1?1.76:1,1.16),i("tag0",x*24.56,1.4,4.44,-x,0,4.44,2.3),i("tag1",x*24.56,1.66,-2.15,-x,0,4.48,2.44);for(let[x,v,M,w,S,A]of[[-2.85,11.34,-1,5.21,2.61,"graffA"],[10.13,11.34,-1,2.43,1.96,"graffC"],[-4.52,-13.05,1,3.05,1.8,"graffB"],[3.51,-12.65,1,4.55,1.94,"tag1"]])i(A,x,v===-13.05?4.69:1.52,v,0,M,w,S)}var{sin:Ie,cos:sn,abs:f2,min:Fm,max:Dm,pow:p2,PI:jl,sqrt:m2}=Math;function Nm(s,t){let{batch:e,cyl:n,tube:i,detail:r,shade:o,rand:a,rnd:c,aabb:l,lum:h}=s;function u(p,_,b,T,E,x,v=!1){let M=v&&E>.7,w=e("concrete",p,b),S=M?32:v?20:8,A=c()*xe,I=a(-.87,.87),C=M?[[-.12,.94,.38],[.04,.95,.49],[.14,1,.78],[.235,.97,.96],[.29,.9,.73],[.36,.915,.93],[.42,.971,1],[.52,.963,1],[.596,.86,.87],[.65,.835,.65],[.663,.89,.94],[.74,.88,1],[.802,.79,.98],[.837,.719,.87],[.956,.606,.95],[1,.35,1],[1.01,.05,.96]]:[[-.125,.92,.44],[.08,.97,.49],[.29,1,.84],[.37,.873,.74],[.651,.926,1],[.8,.75,.97],[.96,.488,1],[1,.033,.97]],B=h(M?12097665:12625288,a(.72,1.13)),N=a(.04,.14),L=a(-.22,.19),G=a(-.16,.18),D=[];for(let[Z,K,tt]of C){let j=[];for(let W=0;W<S;W++){let O=W*xe/S,V=.059*Ie(3*O+A)+.088*sn(5*O-2*A)+.052*Ie(8*O+3*Z)+.025*sn(14*O+Z*13),q=K*sn(O),et=K*Ie(O),ot=1+V+a(-.027,.027),lt=q*T*ot,Ut=et*x*ot,z=p+lt*sn(I)+Ut*Ie(I)*.28+L*T*Z,Et=b+Ut*sn(I)-lt*Ie(I)*.28+G*x*Z,ut=(N+.024*Ie(A+Z))*q+.067*et+.046*Ie(O*4+A+.6*Z)*K+.039*Ie(z*4.4+Et*3.68)+a(-.007,.007);j.push({p:Ae(z,_+E*(Z+ut),Et),ao:tt*a(.83,1.08)})}D.push(j)}function k(Z,K,tt){let j=K.p.clone().sub(Z.p).cross(tt.p.clone().sub(Z.p)).normalize(),W=w.p.length/3;for(let{p:O,ao:V}of[Z,K,tt]){let q=(O.x-O.z*.4+O.y*.21)*.94,et=(O.y+O.z*.67+O.x*.31)*.93;w.vertex(O.x,O.y,O.z,j.x,j.y,j.z,q,et,B,V*(.92+.12*j.y))}w.i.push(W,W+1,W+2)}let Y=D.at(-1);for(let Z=0;Z<S;Z++){let K=(Z+1)%S;for(let tt=1;tt<D.length;tt++){let j=D[tt-1],W=D[tt];(tt+Z)%2?(k(j[Z],W[Z],W[K]),k(j[Z],W[K],j[K])):(k(j[Z],W[Z],j[K]),k(j[K],W[Z],W[K]))}Z>0&&Z<S-1&&k(Y[0],Y[K],Y[Z])}v&&l(p,_+E*.46,b,T*1.69,E*.92,x*1.69,"dirt")}function d(p,_,b,T,E,x,v,M,w,S,A,I=6){let C=e("leaf",p,b),B=C.p.length/3,N=Ae(sn(T),0,Ie(T)),L=Ae(-Ie(T),0,sn(T)),G=a(-.22,.22);for(let D=0;D<=I;D++){let k=D/I,Y=w*k*k,Z=k*(M-Y),K=v*p2(Dm(0,Ie((.06+k*.94)*jl)),.58)*(.78+.22*k),tt=G*x*k*k,j=x*k*(.93+.07*k),W=Ae(p+j*N.x+tt*L.x,_+E*Z,b+j*N.z+tt*L.z),O=Ae(-E*(M-3*Y)*N.x,x,-E*(M-3*Y)*N.z).normalize();for(let V=-1;V<=1;V++){let q=O.clone().addScaledVector(L,V*.51).normalize(),et=K*(V&&D>1&&A?a(D%3?.74:.12,1.18):1),ot=V<0?.82:V>.5?.94:1.15,lt=S.clone().lerp(h(11963981,.84),k>.7?(k-.7)*.69:0);C.vertex(W.x+V*et*L.x,W.y-f2(V)*K*.46,W.z+V*et*L.z,q.x,q.y,q.z,k,V,lt,(.41+.59*k)*ot)}if(D){let V=B+D*3;for(let q=V;q<V+2;q++)C.i.push(q-3,q-2,q,q,q-2,q+1)}}}function f(p,_,b,T,E=!1){let x=14+Math.round(12*T),v=c()*xe;for(let M=0;M<x;M++){let w=M*2.399+v,S=M/x,A=a(.82,1.09)*T,I=h(E?9993553:S>.86?7695926:6913100,a(.53,1.18));d(p,_,b,w,A*(1.18-.54*S),A*(.16+.74*S),T*a(.034,.084),1.18,.12+S*.73,I,!1,6)}o(p,b,T*.55,T*.5,.31)}function m(p,_,b,T,E){let x=a(-.7,.65),v=a(-.22,.33),M=N=>[p+x*(.9*N*N+.1*N),_+T*N,b+v*Ie(N*1.94)],w=M(1),S=18;for(let N=0;N<S;N++){let L=N/S,G=.132+.067*(1-L)+.04*L**5,D=h(8939086,a(.69,1));i("wood",...M(L),...M((N+1.15)/S),G,D,11,G*.86),N%2===0&&i("wood",...M(L+.019),...M(L+.054),G*.972,10450001,11,G*1.065)}let[A,I,C]=w,B=xe*c();for(let N=0;N<36;N++){let L=N/36,G=B+N*2.399,D=E*a(.8,1.21),k=h(L>.91?10055998:L>.7?4873767:6716716,a(.64,1.27));d(A,I-.115*L,C,G,D*(1.03-.28*L),D*(.14+L*.81),E*a(.063,.112),1.5-.7*L,.17+L*1.49,k,N%3===0,11)}r(1,()=>{for(let N=0;N<31;N++){let L=N/31,G=B+N*2.399+1.31,D=E*a(.64,1.22),k=h(L>.86?7625009:5005352,a(.59,1.12));d(A,I-.16*L,C,G,D*.97,D*(.31+L*.6),E*a(.021,.063),1.34-.47*L,.28+L*1.42,k,!0,10)}for(let N=0;N<25;N++){let L=N/25,G=N*2.399,[D,k,Y]=M(L);d(D,k,Y,G,.11,.26,.071,1,.27,h(8672824,a(.59,1.16)),!1,3)}})}function y(p,_,b,T,E,x=0){let w=e("leaf",p,b),S=w.p.length/3,A=a(.18,.42),I=a(-.12,.12),C=L=>{let G=x?Fm(L*2.04,1)*jl*.5:0,D=x*Ie(G)+L*L*I,k=x?T*(1-sn(L*jl/2)):T*L;return Ae(p+D,_+k,b+.13*D+.017*Ie(L*4.7))},B=h(7898182,a(.69,1));for(let L=0;L<=21;L++){let G=Fm(1,L/16),D=Dm(0,(L-16)*jl/10),k=C(G),Y=C(G+.001).sub(C(G-.001)).normalize(),Z=Ae(Y.y,-Y.x,0).normalize(),K=Z.clone().cross(Y).normalize();k.addScaledVector(Y,Ie(D)*E*.95);for(let tt=0;tt<40;tt++){let j=tt*xe/40+G*A,W=Z.clone().multiplyScalar(sn(j)).addScaledVector(K,Ie(j)),O=sn(tt*xe*.25),V=E*(.945+.046*Ie(G*3)+O*.078)*sn(D),q=k.clone().addScaledVector(W,V);if(W.multiplyScalar(sn(D)).addScaledVector(Y,Ie(D)),w.vertex(q.x,q.y,q.z,W.x,W.y,W.z,tt/40,G,B,(.86+O*.21)*(.59+.46*m2(G))),L){let et=S+L*40+tt,ot=S+L*40+(tt+1)%40;w.i.push(et-40,et,ot-40,ot-40,et,ot)}L<18&&L>1&&L%2===1&&tt%4===0&&r(2,()=>{let et=W.clone().multiplyScalar(.019),ot=q.clone().add(et);ot.y+=.012,i("plain",q.x,q.y,q.z,ot.x,ot.y,ot.z,.0063,15322004,3,.0015)})}}let N=C(1);if(!x)for(let L=0;L<3;L++){let G=L*xe/3;i("leaf",N.x,N.y+E*.81,N.z,N.x+E*.49*sn(G),N.y+E*1.23,N.z+E*.49*Ie(G),E*.064,11425832,5,E*.117)}}let g=[[4.37,1.67,1.58,1.48,1.2],[6.49,1.63,1.22,1.03,.91],[4.16,-.06,1.17,.88,.85],[5.7,.16,.78,.63,.72],[3.45,3.11,1.13,.66,.64],[-7.74,.36,1.18,1.18,1.02],[-8.08,1.61,.9,.73,.77],[-1.91,-.64,1.22,.98,1.14],[-.49,-1.16,1.18,.59,.58],[14.68,7.2,1.48,.82,1.27]];for(let[p,_,b,T,E]of g)u(p,0,_,b,T,E,!0),r(1,()=>{for(let x=0;x<9;x++){let v=x*2.399,M=a(.09,.334),w=p+sn(v)*b,S=_+Ie(v)*E;u(w,0,S,M,M*a(.62,1.27),M*.84),x%4===0&&f(w,.064,S,a(.21,.56),c()<.32)}});m(5.36,.57,1.09,2.09,1.2),m(4.4,1.14,1.77,.87,.74),m(-7.56,.84,.67,1.71,1.02),m(14.61,.5,7.14,1.82,1.23);for(let[p,_,b,T]of[[6.43,2.53,.967,.111],[4.41,3.52,1.06,.153],[-7.04,-.74,.69,.104],[13.37,7.68,1.2,.139],[-1.83,.62,.69,.117],[7.2,.6,1.14,.115]])y(p,0,_,b,T),y(p,b*.41,_,b*.48,T*.59,-T*1.9),b>.9&&y(p,b*.31,_,b*.359,T*.67,T*2.37),o(p,_,T*2,T*2,.42);for(let[p,_,b]of[[4.81,3.46,.53],[5.29,3.62,.294],[5.18,3.07,.62],[7.1,2.16,.547],[6.92,2.33,.341],[7.63,1.86,.327],[7.5,1.36,.27],[4.1,3.48,.342],[3.88,3.61,.191],[-.72,-1.91,.55]])f(p,.019,_,b);r(2,()=>{let p=e("concrete");for(let _=0;_<1700;_++){let b=c(),T=t.getPointAt(b),E=t.getTangentAt(b),x=a(1.76,2.43)*(c()<.48?-1:1),v=a(.007,.049),M=T.x-x*E.z,w=T.z+x*E.x,S=h(12759708,a(.46,1.27)),A=p.p.length/3;for(let I=0;I<5;I++){let C=I*xe/5;p.vertex(M+v*sn(C),.001,w+v*.94*Ie(C),.52*sn(C),.854,.52*Ie(C),M,w,S,.55),p.i.push(A+I,A+5,A+(I+1)%5)}p.vertex(M+v*.22,v*a(.53,1.14),w,0,1,0,M,w,S)}})}var{sin:Zl,cos:ud,abs:sr,max:dd,min:g2,pow:Ma,floor:_E}=Math,fd=11906975,$l=3552559,x2=2237221,Bm=14195005,pd=11815219;function Um(s){let{aabb:t,wall:e,box:n,label:i,plan:r,beam:o,tube:a,cyl:c,detail:l,batch:h,lum:u,rnd:d,rand:f,shade:m}=s,y=new hs([[-6,6.33],[0,6.33],[6,6.33],[9.7,5.9],[11,3],[10.13,.22],[9.1,-3.6],[6.2,-4.52],[-.5,-4.45],[-5.1,-4.44],[-9,-3.52],[-10.42,.23],[-8.88,4.93]].map(([S,A])=>Ae(S,0,A)),!0),g=204,p=1.64,_=[],b,T=h("gravel");function E(S,A){let I=S+.027*Zl(A*1.3)+.019*ud(A*2.3),C=(B,N,L)=>Ma(dd(0,1-sr(I-B)*N),1.59)*L;return 1-C(.17,26,.152)-C(.26,42,.19)-C(.291,37,.11)-C(.465,19,.087)-C(.53,31,.116)-C(.581,42,.185)-C(.736,32,.141)-C(.829,28,.193)}let x=u(16771800,1.13);for(let S=0;S<=g;S++){let A=S/g,I=y.getPointAt(A),C=y.getTangentAt(A),B=Ae(-C.z,0,C.x),N=sr(C.z),L=[],G=36,D=T.p.length/3;for(let k=0;k<=G;k++){let Y=k/G,Z=Y*2-1,K=I.clone().addScaledVector(B,p*Z),tt=.011*Zl((I.x+I.z+Y)*4)+.015*d()+.019*ud(A*xe*7),j=.026+.023*(1-Z*Z)+N*.202*Ma(Y,4)+tt*.52;(k===0||k===G)&&L.push([K.x,j+.049,K.z]);let W=(.96+.06*d()-.32*Ma(sr(Z),4))*E(Y,A*xe*2);if(T.vertex(K.x,j,K.z,-B.x*N*Y**3*.23,1,-B.z*N*Y**3*.23,K.x*.51+.3,K.z*.51+.7,x,W),S&&k){let O=D+k,V=O-G-1;T.i.push(V-1,O,O-1,V-1,V,O)}}if(S)for(let k=0;k<2;k++){let Z=k===1&&S>91&&S<169?4471857:S%13===0?pd:S%13===1?Bm:12691588;a("hose",..._[k],...L[k],.089,u(Z,f(.81,1.18)),9);let K=h("concrete"),tt=K.p.length/3,j=k?1:-1;for(let[[W,O,V],q]of[[_[k],b],[L[k],B]])K.vertex(W+q.x*.21*j,0,V+q.z*.21*j,q.x*j,.38,q.z*j,W+V,0,x,.38),K.vertex(W,O-.039,V,q.x*j,.38,q.z*j,W+V,O,x,.63);k?K.i.push(tt,tt+2,tt+3,tt,tt+3,tt+1):K.i.push(tt,tt+3,tt+2,tt,tt+1,tt+3)}_=L,b=B}function v(S,A,I,C,B,N){let L=C*.5,G=h("gravel"),D=N/2,k=I+D;for(let tt of[-1,1])t(S+tt*(D+I*.5),B/2,A,I,B,C,"dirt",{slope:"x",sign:-tt});t(S,B/2,A,N,B,C,"dirt");let Y=28,Z=26,K=[];for(let tt=0;tt<=Y;tt++){let j=(tt/Y*2-1)*k,W=S+j,O=G.p.length/3,V=g2(1,(k-sr(j))/I),q=.053+V*(B-.038),et=Math.sign(j)*(1-Math.max(0,Math.min(1,(D+.14-sr(j))/.28)))*B/I,ot=[];for(let lt=0;lt<=Z;lt++){let Ut=lt/Z,z=2*Ut-1,Et=A+L*z,ut=.015*Zl(W*5+Et*4)+f(-.009,.009),wt=dd(.023,q+ut-.051*Ma(sr(z),7));if(G.vertex(W,wt,Et,et,1,z**7*.17,W*.57,Et*.57,x,E(Ut,W*.6)*(.99-.17*sr(z)**5)),(lt===0||lt===Z)&&ot.push([W,wt,Et]),tt&&lt){let gt=O+lt,Ht=gt-Z-1;G.i.push(Ht-1,Ht,gt,Ht-1,gt,gt-1)}}K.push(ot)}for(let tt=0;tt<2;tt++){let j=tt===0?-1:1,W;for(let O=0;O<=Y;O++){let[V,q,et]=K[O][tt],ot=G.p.length/3;W&&a("hose",W[0],W[1]+.071,W[2],V,q+.071,et,.056,11835761,8),W=K[O][tt];for(let lt=0;lt<=6;lt++){let Ut=lt/6,z=et+j*(Ut*.27+f(-.034,.034))*Ma(q,.63),Et=dd(0,q*(1-Ut)+f(-.036,.032));if(G.vertex(V,lt===6?0:Et,z,0,.21,j,V*.72,Et*.72,x,.84-.33*Ut),O&&lt){let ut=ot+lt,wt=ut-7;tt?G.i.push(wt-1,ut-1,ut,wt-1,ut,wt):G.i.push(wt-1,ut,ut-1,wt-1,wt,ut)}}}}}v(.21,6.33,2.25,3.16,.9375,1.5),v(-2.63,-4.45,2.57,3.16,1.26,2.36),v(4.11,-4.44,1.78,3.02,.62,.94);for(let S of[4.34,8.31]){n("concrete",-4.66,.29,S,.58,.58,.58,15328465,"concrete"),n("trim",-4.66,.55,S,.42,.14,.42,Bm),n("trim",-4.66,1.99,S,.202,2.94,.202,$l,"metal"),n("trim",-4.66,2.97,S,.249,.49,.261,pd),a("trim",-4.66,2.32,S,-4.66,3.31,S+(S<6?.91:-.91),.053,$l);for(let I of[-1,1])i("warning",-4.66+.114*I,.92,S,I,0,.19,.46),i("flag",-4.66+.114*I,1.71,S,I,0,.192,.95)}let M=-4.66;n("trim",M,3.19,6.325,.35,.91,4.56,$l,"metal");for(let S of[-1,1])i("track",M+.19*S,3.19,6.325,S,0,4.49,.86);n("trim",M,2.66,6.32,.31,.25,1.36,x2);for(let S=-2;S<=2;S++)c(S===2?"tube":"trim",M,2.68,6.32+S*.246,.082,.345,S===2?13390893:7612452,"x");r("flag",M,.089,6.325,1.01,3.11,16777215);function w(S,A,I,C){for(let N=0;N<I;N++){let L=S+(N-(I-1)*.5)*1.45,G=u(N%3===2?14669760:pd,f(.84,1.1));n("trim",L,.122,A,1.41,.235,.564,G),n("trim",L,.43,A,1.411,.57,.33,G);for(let D of[-1,1]){n("trim",L+D*.6,.399,A,.16,.646,.452,G);for(let k=-2;k<3;k++)n("rubber",L+k*.21,.423,A+D*.169,.09,.181,.012,$l);n("trim",L+D*.42,.72,A,.228,.026,.19,fd)}if(C){for(let D of[-.7,.7])a("trim",L+D,.72,A,L+D,1.291,A,.023,fd);for(let D of[.752,1.27])a("trim",L-.7,D,A,L+.7,D,A,.024,fd);i("grid",L,1.01,A,0,1,1.38,.506),t(L,.99,A,1.413,.58,.05,"metal")}}t(S,.36,A,I*1.45,.72,.48,"metal")}w(6.43,8.52,3,!0),w(-8.62,8.88,4,!1),w(6.17,-6.94,4,!1),w(-8.59,-6.78,3,!0),w(-4.73,2.03,3,!0);for(let[S,A,I]of[[11.86,-1.08,5],[11.13,-1.7,3],[10.4,-2.28,4],[-12.87,4.5,5],[-12.01,4.48,7],[-12.45,5.23,3],[9.24,9.71,4],[8.36,9.87,3],[-2,3.83,4],[-1.1,3.81,5],[2.17,-6.88,3],[1.33,-6.85,6],[-5.9,-1.12,8],[-5.04,-.77,4]]){for(let C=0;C<I;C++){let B=S+f(-.038,.038),N=A+f(-.038,.038),L=.122+C*.24,G=C===I-2&&d()<.44?10176568:u(2631722,f(.71,1.4)),D=h("tire",B,N),k=20,Y=[[.237,-.092,-1,0,.06],[.285,-.117,-.31,-.96,.24],[.384,-.117,.11,-1,.14],[.413,-.089,.83,-.59,.12],[.423,0,1,0,.51],[.413,.089,.83,.59,.88],[.384,.117,.11,1,.93],[.285,.117,-.31,.96,.87],[.237,.092,-1,0,.97]],Z=D.p.length/3,K=d()*xe;for(let tt=0;tt<=k;tt++){let j=tt*xe/k+K,W=ud(j),O=Zl(j);for(let V=0;V<Y.length;V++){let[q,et,ot,lt,Ut]=Y[V];if(D.vertex(B+W*q,L+et,N+O*q,W*ot,lt,O*ot,tt/k,Ut,G,q<.27?.54:.9),tt){let z=Z+tt*Y.length+V,Et=z-Y.length,ut=(V+1)%Y.length-V;D.i.push(Et,Et+ut,z,z,Et+ut,z+ut)}}}}t(S,.12*I,A,.812,.24*I,.812,"metal")}Nm(s,y)}var{cos:Kl,sin:ps,abs:zm,floor:SE}=Math;function Om(s,t){let{box:e,wall:n,label:i,plan:r,beam:o,cyl:a,tube:c,aabb:l,shade:h,lum:u,rand:d,rnd:f,detail:m}=s,y=7698802,g=3491138,p=2434601,_=10242102,b=14472636,T=12231559,E=14723415;function x(v,M,w,S=0,A=0){let{b:I,tag:C,pin:B,pt:N}=t(v,S,M,w),L=A===2?1.4:.61;if(A===2){I("trim",0,1.68,.029,L,.81,.059,g),I("wood",0,1.68,.066,L-.049,.764,.024,13084026),C("poster",-.371,1.68,.091,.49,.637);for(let D=0;D<3;D++){let k=-.01+.24*D,Y=d(1.61,1.83);C("paper",k,Y,.091,.217,.34,u(b,d(.71,1.4))),B(k,Y+.156,.099,.014,.019,_)}C("paper",.153,1.454,.1,.274,.137)}else if(A===1)C("poster",-.08,1.731,.018,.553,.839),C("paper",.368,1.542,.016,.282,.382);else{I("trim",0,1.59,.081,L,.86,.16,y),I("trim",0,1.588,.174,L-.043,.815,.038,g),I("trim",.196,1.517,.214,.035,.191,.045,p),I("satin",-.064,1.781,.207,.238,.133,.029,y),C("warning",-.063,1.775,.23,.207,.096);for(let D=0;D<6;D++)I("trim",-.023,1.263+D*.031,.207,.316,.012,.015,p);for(let D of[-1,1]){for(let k of[1.224,1.959])B(.245*D,k,.197,.015,.027);c("trim",...N(.16*D,2.019,.073),...N(.16*D,3.24,.073),.036,y),I("trim",D*.159,2.54,.065,.102,.051,.143,p),I("trim",D*.139,.363,.053,.122,.218,.102,G()),c("trim",...N(.14*D,.431,.062),...N(.14*D,1.17,.062),.019,p)}C("stain1",.05,1.43,.014,1.25,2.58)}function G(){return u(b,d(.61,.93))}}for(let v of[[16.87,10.75,3],[-16.87,-6.71,1],[-17.139,-2.74,3,0,1],[-17.15,7.36,3],[-22.49,-.65,0,0,2],[-24.67,2.61,1,0,1],[-23,-.94,2],[24.77,1.31,3,0,2],[17.15,-2.96,1],[19.07,2.56,2,0,1],[24.71,9.57,3,0,1],[-11.95,11.36,2,0,1],[3.73,11.36,2],[10.13,11.651,0,0,1],[-8.76,11.65,0,0,2],[20.1,11.65,0],[12.11,17.7,2,0,1],[-11.46,17.69,2],[-5.01,17.7,2,0,1],[-12.13,-13.051,0,3.2],[10.38,-13.05,0,3.2,2],[3.95,-13.05,0,3.2,1],[-2.48,-17.79,0,3.2,2],[-15.61,-17.71,0,0,1],[-5.23,-12.96,2,0,1]])x(...v);for(let v of[-1,1]){for(let M of[-7,-3,1,5,9]){e("trim",21*v,3.226,M,7.82,.098,.135,y),e("trim",21*v,3.148,M,7.8,.04,.22,g);for(let w of[-1.24,1.24])e("trim",21*v+w,2.994,M,.052,.303,.046,g),e("satin",21*v+w,2.869,M,.057,.056,.13,y);e("trim",21*v,2.832,M,2.55,.054,.118,y)}for(let M of[19.71,22.82])e("trim",M*v,3.17,1.46,.073,.067,19.73,g),e("trim",M*v+.12,3.17,1.46,.053,.056,19.73,y);for(let M of[-6.51,3.8,8.45]){let w=21*v,S=(A,I)=>[w-.82+ps(A*3)+I,3.01-ps(A*3.142)*.52,M+A*1.97];for(let A of[0,1]){let[I,C,B]=S(A,0);e("trim",I+.022,C+.151,B,.115,.32,.07,y),e("trim",I+.022,C,B,.22,.111,.123,g)}for(let A of[0,.05])for(let I=0;I<9;I++)c("rubber",...S(I/9,A),...S((I+1)/9,A),.012,A?_:p,5)}}for(let v of[-23,-18,-12,-6,0,6,12,18,23])e("trim",v,3.362,14.7,.174,.183,6.38,y),e("trim",v,3.248,14.7,.276,.059,6.38,g);for(let v of[12.64,12.81,13.32,15.97]){a("trim",0,3.093,v,.052,49.89,v===12.81?_:y,"x",7);for(let M=-24;M<25;M+=3)e("trim",M,3.168,v,.041,.24,.154,g)}for(let[v,M,w]of[[-11.04,10.33,0],[4.74,10.67,0],[16.47,7.23,1.57],[16.49,-1.29,1.57],[-12.35,-10.36,0],[9.43,-10.26,0],[4.39,14.57,1.57],[23.16,8.36,1.57],[22.81,-4.36,1.57],[-11.38,14.1,1.57]])r("drain",v,.007,M,2.44,1.68,16777215,w),r("grate",v,.01,M,1.096,.384,b,w);i("lane",16.869,1.66,2.864,-1,0,1.67,.77),i("arrows",0,1.665,-12.647,0,1,2.53,.844),i("mural",-7.67,1.98,17.627,0,-1,3.72,2.12),i("graffB",11.69,1.42,-12.66,0,1,2.81,1.87),i("graffC",20.47,2.04,17.634,0,-1,4.61,2.51),i("graffA",-22.34,4.93,-17.62,0,1,4.09,2.17),i("tag1",18.68,4.87,-17.62,0,1,4.39,2.48),r("lane",13.441,.01,13.091,2.54,1.07,14931118),r("arrows",-.773,.008,15.49,1.98,.846,b);for(let v of[-1,1])for(let M=0;M<4;M++){let w=v*13.2;r("warning",w,.16*(5*M+1)+.006,-1.917-1.7*M,1.91,.119,b)}for(let v of[-1,1]){let M=-9.67+.114*v;a("trim",0,2.426,M,.098,49.95,v<0?y:_,"x",9);for(let w=-24;w<25;w+=3)a("trim",w,2.426,M,.13,.073,g,"x",8),e("trim",w,2.61,M,.047,.464,.073,g)}for(let v of[-21,-15,-8,8,15,21])i("warning",v,1.68,-8.866,0,1,.419,.377),i("stain2",v,1.8,-8.87,0,1,.436,1.649);for(let v=0;v<11;v++){for(let M of[18.57,22.75])e("plain",M,.004,-7.11+1.52*v,.061,.01,1.04,u(E,d(.63,.99)));for(let M of[-16.68,-14.29])e("plain",-19.84+3.92*v,3.203,M,1.48,.009,.049,u(T,d(.48,1.08)))}m(1,()=>{for(let[v,M,w]of[[-18.7,5.58,.42],[18.94,1.08,-.48],[21.51,-1.38,.42],[16.71,16.18,2.41],[-9.26,15.77,2.96],[-22.47,-12.11,1.16],[-21.92,-4.61,.72],[11.66,-10.54,.93],[8.11,9.72,.68]]){let S=A=>{let I=A*1.61-.76+.35*ps(4*A*xe),C=ps(A*7)*.3+.36*Kl(A*4*xe);return[v+I*Kl(w)+C*ps(w),.018+zm(ps(A*6*xe))*.016,M-I*ps(w)+C*Kl(w)]};for(let A=0;A<73;A++)c("rubber",...S(A/73),...S((A+1)/73),.014,p,4);e("trim",...S(1),.121,.058,.063,_),e("trim",...S(0),.094,.048,.082,g)}for(let v=0;v<81;v++){let M=d(-24.39,24.39),w=d(-17.53,17.53);if(zm(M)<15&&w<10.54&&w>-7.64)continue;let S=d(.57,1.85);if(r("drain",M,.006,w,S*2,S*1.7,b,f()*xe),v%2===0&&r("crack"+v%3,M,.009,w,S*1.5,S,u(b,.75),f()*xe),v%5===1&&r("wear",M,.012,w,1.4,1.71,b,f()*xe),v%3===0)for(let A=0;A<3;A++)r(A===1?"poster":"paper",M+d(-.4,.4),.014+A*.001,w+d(-.44,.44),.196,.274,u(T,d(.76,1.69)),d(0,xe));for(let A=0;A<13;A++){let I=d(.016,.097),C=M+d(-1,1),B=w+d(-.75,.75);e("plain",C,.008,B,I,.016,I*d(.34,1.06),u(A%2?T:g,d(.49,1.38)),null,f()*xe)}}for(let v=0;v<16;v++)r("drain",d(-23,23),3.205,d(-17.28,-9.14),2.06,1.41,T,f()*xe)});for(let v of[-23.44,-20.84]){a("trim",v,1.17,15.12+.124,.058,.408,g,"z",8),a("trim",v,1.17,15.12,.247,.044,_,"z",18,.247,.217);for(let S=0;S<5;S++){let A=S*xe/5;c("trim",v,1.17,15.12,v+.231*Kl(A),1.17+.231*ps(A),15.12,.021,_,6)}a("satin",v,1.17,15.12-.036,.068,.056,y,"z",7)}}var{sin:y2,cos:v2,abs:_2,PI:km,floor:b2}=Math,rr=14998984,or=11248531,Pe=6186850,gn=3425864,Vm=14195005,ar=10373940,Sa=2368548,w2=1382425;var M2=5472899;function Hm(s){let{aabb:t,box:e,plan:n,wall:i,label:r,tube:o,beam:a,cyl:c,detail:l,rand:h,rnd:u,shade:d,lum:f,prop:m}=s;function y(v,M,w,S=0){let A=Math.round(y2(S*km/2)),I=Math.round(v2(S*km/2)),C=(D,k,Y)=>[v+D*I+Y*A,M+k,w-D*A+Y*I];return{pt:C,b:(D,k,Y,Z,K,tt,j,W,O)=>e(D,...C(k,Y,Z),A?j:K,tt,A?K:j,W,O),collision:(D,k,Y,Z,K,tt,j)=>t(...C(D,k,Y),A?tt:Z,K,A?Z:tt,j),tag:(D,k,Y,Z,K,tt,j)=>r(D,...C(k,Y,Z),A,I,K,tt,j),pin:(D,k,Y,Z,K,tt=or)=>c("trim",...C(D,k,Y),Z,K,tt,A?"x":"z",6),nx:A,nz:I}}function g(v,M,w,S=1.2,A=1.02,I=1.2){let C=f(15853516,h(.69,1.06));e("wood",v,M+A/2,w,S-.08,A-.02,I-.08,C),t(v,M+A/2,w,S,A,I,"wood");for(let B of[-1,1]){for(let N of[-1,1])e("wood",v+B*(S/2-.064),M+A/2,w+N*(I/2-.06),.126,A,.116,rr),e("wood",v+B*(S/2-.061),M+A/2+N*(A/2-.061),w,.125,.118,I,rr),e("wood",v,M+A/2+N*(A/2-.061),w+B*(I/2-.061),S-.25,.115,.12,rr);a("wood",v-S/2+.078,M+.12,w+B*(I/2-.015),v+S/2-.078,M+A-.12,w+B*(I/2-.015),.053,.13,14669247)}l(1,()=>{r("paper",v+S/2-.03,M+A*.58,w+.124,1,0,.31,.33),r("paper",v-S/2+.03,M+A*.41,w-.137,-1,0,.296,.315)})}function p(v,M,w,S=1,A=0){let{pt:I,b:C,collision:B,tag:N,pin:L}=y(v,A,M,w),G=2.16;for(let D=0;D<=S;D++){let k=(D-S*.5)*G;for(let Y of[-.401,.397])C("trim",k,1.15,Y,.07,2.3,.073,gn),C("trim",k,.039,Y,.151,.081,.133,Pe);a("trim",...I(k,.16,-.39),...I(k,1.988,.395),.046,.03,Pe),a("trim",...I(k,.16,.39),...I(k,1.988,-.395),.046,.03,Pe),l(2,()=>{for(let Y=0;Y<19;Y++)L(k,.12+Y*.113,.44,.011,.013,Sa)})}for(let D=0;D<S;D++){let k=(D+.5-S*.5)*G;B(k,1.08,0,G,2.16,.84,"metal");for(let Y=0;Y<4;Y++){let Z=.18+Y*.62;C("wood",k,Z-.038,0,G,.074,.85,13285530);for(let j of[-1,1])C("trim",k,Z-.049,j*.43,G,.091,.048,ar);let K=2+b2(3*u()),tt=(G-.16)/K;for(let j=0;j<K;j++){let W=k+(j-(K-1)/2)*tt,O=h(.22,.49),V=h(.49,.73),q=f(u()<.27?8423817:12162407,h(.71,1.14));Y===3&&u()<.68||(C("plain",W,Z+O/2,0,tt-.032,O,V,q),C("trim",W,Z+O*.57,V*.502,.073,O*.86,.014,f(q,.68)),l(1,()=>{C("plain",W,Z+O-.013,0,tt-.017,.034,V+.016,q),C("plain",W-tt*.227,Z+O*.54,V*.51,.104,.079,.009,rr),u()<.6&&N("paper",W+tt*.2,Z+O*.419,V*.52,.121,.13)}))}}}}function _(v,M,w,S=1){for(let A=0;A<S;A++){let I=M+A*.155;for(let C=-1;C<=1;C++)e("wood",v+C*.53,I+.077,w,.11,.141,.99,13154450),e("wood",v,I+.019,w+C*.417,1.21,.038,.153,14602428);for(let C=-3;C<=3;C++)e("wood",v+.005,I+.141,w+C*.144,1.22,.03,.109,f(14996152,h(.72,1.12)))}t(v,M+.078*S,w,1.22,.156*S,1,"wood")}for(let v of[-17.8,-6.24,3.11,12.71,21.04])p(v,-17.09,0,2);p(-23.96,-12.11,1,2),p(24.08,-13.44,-1,2),p(-5.91,-11.99,0,2),p(3.89,-11.99,0,1);for(let[v,M,w]of[[-19,-10.35,2],[-16.08,-10.42,1],[18.83,-10.67,2],[-.44,-14.91,1],[11.5,-11.73,1],[-12.54,-14.07,2],[-12.78,16.33,2],[-18.38,13.66,1],[14.41,16.82,1],[23.99,14.47,2],[-14.31,3,1]])g(v,0,M,1.26,.963,1.27),w===2&&g(v+.063,.963,M-.1,.98,.91,1.04);_(19.97,0,-10.65,4),_(-17.6,0,-10.25,5),_(-1.51,0,-11.42,3),_(19.57,0,16.87,8),_(-15.07,0,4.16,3);function b(v,M,w,S,A=4,I=6452339){let{b:C,pin:B,tag:N,collision:L}=y(v,M,w,S);L(0,1.003,0,A*.535,2.006,.57,"metal"),C("trim",0,1.007,0,A*.535,1.98,.56,gn);for(let G=0;G<A;G++){let D=(G-(A-1)*.5)*.535;C("trim",D,1.02,.295,.526,1.913,.055,f(I,h(.72,1.12))),C("satin",D+.182,.99,.331,.039,.177,.034,Pe),C("trim",D,1.639,.333,.131,.077,.025,or),l(1,()=>{for(let k of[-1,1])for(let Y=0;Y<4;Y++)C("trim",D,1+k*(.718+Y*.047),.324,.256,.021,.017,gn);B(D+.18,1.013,.357,.017,.021,w2),u()<.7&&N("paper",D-.05,1.384,.333,.18,.198);for(let k of[.41,1.44])C("trim",D-.247,k,.33,.043,.073,.018,Pe)})}}function T(v,M,w,S,A=1,I=!0){let{b:C,collision:B,pt:N,tag:L,pin:G}=y(v,M,w,S),D=A*1.94;C("wood",0,.813,0,D,.086,.862,15260092),C("trim",0,.759,.409,D,.067,.048,Pe);for(let k=0;k<=A;k++)C("trim",(k-A*.5)*(D-.09)/A,.381,0,.065,.765,.767,gn);B(0,.427,0,D,.854,.861,"wood");for(let k=0;k<A;k++){let Y=(k-(A-1)*.5)*1.94;C("trim",Y-.617,.395,0,.597,.693,.754,Pe);for(let Z=0;Z<3;Z++){let K=.184+Z*.216;C("trim",Y-.617,K,.392,.577,.193,.036,11578512),C("trim",Y-.617,K+.036,.431,.176,.029,.041,gn)}I&&(C("trim",Y+.174,.905,-.105,.35,.095,.318,or),C("trim",Y+.174,1.141,-.118,.437,.392,.404,10722951),C("trim",Y+.174,1.136,.083,.488,.412,.103,12366750),C("rubber",Y+.174,1.143,.14,.415,.331,.038,Sa),C("satin",Y+.174,1.146,.158,.374,.292,.027,1450791),C("trim",Y+.174,.88,.299,.476,.046,.169,or),B(Y+.174,1.105,0,.484,.524,.414,"metal"),l(2,()=>{for(let Z=0;Z<5;Z++)C("trim",Y+.174,.904,.243+.027*Z,.446,.014,.012,gn);G(Y+.338,.959,.147,.01,.031,M2);for(let Z=0;Z<7;Z++)C("trim",Y+.174,1.342,.015-Z*.029,.292,.016,.013,Pe)})),l(1,()=>{for(let Z=0;Z<5;Z++)C("plain",Y-.62+Z*.005,.893+Z*.066,-.133,.34,.065,.43,[ar,Pe,or,gn,Vm][Z]);for(let Z=0;Z<2;Z++){let[K,tt,j]=N(Y+.701+Z*.126,.936,-.175+u()*.29);c("trim",K,tt,j,.056,.16,Z?Sa:ar,"y",10),c("satin",K,tt+.079,j,.05,.014,E,"y",10)}})}}let E=9607573;function x(v,M,w,S){let{b:A,pt:I,collision:C}=y(v,M,w,S);A("trim",0,.467,0,.434,.078,.463,gn),A("trim",0,.827,-.214,.439,.253,.059,7881523);for(let B of[-1,1])o("trim",...I(B*.17,.009,-.228),...I(B*.17,.9,-.214),.019,Pe),o("trim",...I(B*.17,.007,.218),...I(B*.17,.499,.18),.019,Pe);C(0,.475,0,.44,.95,.461,"metal")}T(-17.79,0,5.29,-1,2),x(-18.75,0,4.5,-1),x(-19.12,0,6.78,-1),b(-24.19,0,6.55,1,6),T(-22.61,0,.006,0),T(-24,0,-4.77,1,2),x(-22.61,0,-5,1),x(-22.57,0,-3.37,1),b(-18.22,0,-1.37,2,3,8616293),b(-23.19,0,10.92,2,5),T(-20.94,0,3.4,2,1,!1),T(1.49,3.2,-13.9,2,2),x(2.42,3.2,-14.93,2),x(.27,3.2,-14.86,2),T(10.87,3.2,-17.24,0,2),b(-9.1,3.2,-17.39,0,8),b(5.41,3.2,-17.38,0,5),b(-3.18,3.2,-13.77,2,6,9921356);for(let v of[-20.83,-16.84,-6.19,6.27,17.44,21.35]){let M=_2(v)>13?-11.41:-12.29,w=v>0?7554863:3037800;for(let S=-2;S<=2;S++){let A=v+S*.642;e("trim",A,3.649,M,.597,.101,.492,w),e("trim",A,3.915,M-.22,.597,.518,.073,w),e("trim",A,3.435,M,.074,.451,.118,Pe),e("trim",A,3.23,M,.319,.06,.231,Pe),l(1,()=>e("plain",A,4.082,M-.176,.126,.052,.011,rr))}t(v,3.696,M,3.19,.992,.498,"metal")}g(-23.72,3.2,-10.77),g(-15.43,3.2,-16.6),g(15.3,3.2,-13.81),_(21.72,3.2,-15.31,4),p(23.91,-15.29,-1,2,3.2),b(23.97,0,-5.47,-1,6,8280384),p(23.94,7.14,-1,3),T(23.91,0,-.075,-1,2,!1),T(18.32,0,2.06,2,1,!1),T(18.09,0,10.69,2),x(18.92,0,9.83,2),_(19.27,0,-7.63,4),g(20.38,0,-7.5);for(let[v,M,w]of[[20.58,-2.12,-1],[20.02,6.4,1],[23.67,12.33,0],[-16.94,16.29,0]]){let{b:S,pt:A,collision:I}=y(v,0,M,w);I(0,.526,0,1.43,1.052,.696,"metal"),S("trim",0,.542,0,1.388,.887,.662,ar);for(let C=0;C<5;C++){let B=.216+C*.147;S("trim",0,B,.344,1.23,.127,.041,10437426),S("satin",0,B+.048,.375,1.185,.035,.044,Pe)}S("metal",0,1.016,0,1.43,.067,.714,12897990);for(let C of[-1,1])for(let B of[-1,1])c("rubber",...A(.58*C,.084,.246*B),.085,.061,Sa,"x");l(1,()=>{for(let C=0;C<8;C++)S("trim",h(-.56,.51),1.067,h(-.28,.25),h(.055,.17),.04,.033,C%2?or:Pe)})}for(let v of[18.19,23.18]){let M=v<20?7.78:-3.58;e("metal",v,1.074,M,.34,2.149,.49,12290925,"metal"),e("trim",v,2.07,M,.406,.294,1.56,Vm),e("trim",v,.093,M,.72,.183,.931,Pe),r("warning",v-.178,1.039,M,-1,0,.455,.91);for(let w of[-.29,.29])c("trim",v,1.05,M+w,.038,1.96,gn);c("trim",v,1.77,M+.57,.044,.41,Sa),c("satin",v,1.533,M+.57,.093,.108,Pe,"y",10,.093,.038)}for(let v of[-23.44,-20.84]){c("metal",v,1.58,16.45,.971,2.68,12436148,"y",20),t(v,1.475,16.45,1.81,2.95,1.81,"metal");for(let w of[.301,1.68,2.84])c("trim",v,w,16.45,.995,.112,Pe,"y",20);for(let w of[-1,1])e("trim",v+.48*w,.156,16.45,.17,.315,1.32,gn);for(let w of[-.19,.19])c("trim",v+w,2.49,16.45-1.12,.063,1.36,w<0?gn:ar),c("trim",v+w,1.86,16.45-1.08,.065,.49,gn,"z"),c("trim",v+w,1.86,16.45-1.326,.134,.031,11354672,"z",10,.134,.098);r("paper",v,1.123,16.45-.989,0,-1,.539,.568)}for(let v=0;v<4;v++){let M=v===2?ar:Pe,w=15.45+v*.27;c("trim",-17.54,3.07,w,.101,14.54,M,"x"),c("trim",-10.67,1.52,w,.099,3.084,M);for(let S of[.47,.612,1.93,2.58])c("trim",-10.67,S,w,.129,.081,gn)}b(-5.16,0,17.37,2,7,8741707),b(2.69,0,17.42,2,5),T(-2,0,12.26,0,2,!1),x(-3.27,0,13.43,0),p(5.61,12.27,0),p(15.41,12.29,0),p(10.29,13.19,1),T(16.8,0,16.94,2,1,!1),g(11.87,0,14.51);for(let[v,M,w]of[[-22.6,-14.6,0],[-1.72,-16.89,0],[-6.07,-16.91,3.2],[12.83,-11.3,0],[15.97,3,0],[-15.68,-1.66,0],[-10.9,9.84,0],[24.09,16.83,0],[8.28,13.26,0],[15.71,-16.73,3.2]]){let S=u()<.4?5079165:10045229;c("trim",v,w+.485,M,.312,.97,S,"y",16),t(v,w+.485,M,.613,.97,.613,"metal");for(let A of[.026,.343,.677,.957])c("trim",v,w+A,M,.326,.044,A>.9?gn:Pe,"y",16);c("satin",v+.211,w+.99,M,.054,.038,gn,"y",8)}for(let[v,M,w=0]of[[8.26,3.76],[14.92,1.41],[-12.46,7.58],[-5.53,.53],[-16.11,-6.1],[-20.6,-2.78],[18.47,-4.35],[20.32,7.66],[18.51,14.93],[-8.68,15.81],[-16.55,13.62],[3.53,-10.44],[-5.13,-14.36],[-10.61,-12.18,3.2],[14.82,-10.32,3.2],[5.77,-14.28,3.2]])if(u()<.55){let S=u()<.5?4685193:ar;m(v,w+.316,M,.427,.628,.427,"metal",6,()=>{c("trim",0,0,0,.202,.621,S,"y",12);for(let A of[-.298,-.122,.122,.298])c("trim",0,A,0,.214,.027,A>.29?or:Pe,"y",12);c("trim",.108,.312,0,.043,.021,Pe,"y",8)})}else m(v,w+.242,M,.541,.48,.488,"wood",4,()=>{e("wood",0,0,0,.52,.467,.462,15193521);for(let S of[-1,1])for(let A of[-1,1])e("wood",.238*S,0,.21*A,.061,.482,.068,rr);for(let S of[-1,1])e("wood",0,.22*S,0,.534,.041,.49,rr)});Om(s,y)}function S2(s,t,e){return e<-8.5?t>=3?"North Gallery":"Storage":e>11.5?s<-10.19?"Boiler Room":s>9.06?"Pit Lane":"South Arcade":s<-17?"Timing Office":s>17?"Workshop":"Track Hall"}function Gm(s={}){let t=Cm(s);Lm(t),t.reseed(88712),Um(t),t.reseed(211726),Hm(t),t.finish();let{group:e,boxes:n,props:i,update:r,dispose:o}=t,a={x:10.73,y:1.37,z:9.11,yaw:.422,pitch:.073},c=[[10.5,0,8.8,.46],[-11.25,0,-6.76,-2.39],[9.9,3.2,-11,2.64],[-11,3.2,-10.62,-2.71],[-14.8,0,8.92,-.81],[22.4,0,-6.66,1.87],[-21.71,0,8.94,-1.11],[21.26,0,9.83,.61],[-22.09,0,-6.4,-2.42],[-21.92,0,14.34,-.67],[5.32,0,15.54,.28],[-9.97,0,-15.83,-2.89],[8.26,0,-15.8,2.93],[21.57,0,15.2,.78],[3.72,3.2,-15.44,-2.75],[-15.5,0,-13.5,-1.94],[-6.92,0,14.5,-.32],[13.26,0,.11,.56],[17.1,0,-14.73,2.11],[-18.99,3.2,-15.88,-2.21]].map(([h,u,d,f])=>({x:h,y:u,z:d,yaw:f})),l=[[6,1.43,6.02],[10.62,1.56,1.13],[14.75,1.44,-.5],[6.38,1.53,-5.77],[2.21,1.44,-1.91],[4.27,1.52,9.13],[-2.9,1.55,7.65],[-8.73,1.61,5.42],[-13.31,1.42,2.48],[-10.18,1.57,-5.33],[-4.61,1.33,-6.39],[.57,1.57,-9.75],[7.62,1.46,-11.26],[12.21,1.36,5.43],[-6.31,4.66,-10.91],[4.37,4.65,-11.73],[-2.8,1.28,2.44],[-15.35,1.74,-3.37]].map(([h,u,d])=>({x:h,y:u,z:d}));return{group:e,boxes:n,props:i,update:r,dispose:o,spawns:c,targets:l,hero:a,room:S2}}var Ra=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},gs=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new P);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new P);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],m=n[8],y=i[0],g=i[1],p=i[2],_=i[3],b=i[4],T=i[5],E=i[6],x=i[7],v=i[8];return r[0]=o*y+a*_+c*E,r[1]=o*g+a*b+c*x,r[2]=o*p+a*T+c*v,r[3]=l*y+h*_+u*E,r[4]=l*g+h*b+u*x,r[5]=l*p+h*T+u*v,r[6]=d*y+f*_+m*E,r[7]=d*g+f*b+m*x,r[8]=d*p+f*T+m*v,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new P);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=T2,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do u=h-l,i[u+n*r]+=i[u+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let d=i[r+n*o]/i[r+n*r];l=h;do u=h-l,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=i[r+n*o]/i[r+n*r];l=n;do u=n-l,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/i[r+n*r];l=n;do u=n-l,i[u+n*r]=i[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,m=i*c,y=r*o,g=r*a,p=r*c,_=this.elements;return _[0]=1-(d+m),_[1]=h-p,_[2]=u+g,_[3]=h+p,_[4]=1-(l+m),_[5]=f-y,_[6]=u-g,_[7]=f+y,_[8]=1-(l+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},T2=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],P=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new gs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=E2,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=A2;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Wm),Wm.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};P.ZERO=new P(0,0,0);P.UNIT_X=new P(1,0,0);P.UNIT_Y=new P(0,1,0);P.UNIT_Z=new P(0,0,1);var E2=new P,A2=new P,Wm=new P,Nn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new P,this.upperBound=new P,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,qm),l=qm),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Xm,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Xm,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(m<0||f>m)}},qm=new P,Xm=[new P,new P,new P,new P,new P,new P,new P,new P],ih=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},sh=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},xn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new P),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=C2,i=R2;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new P);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,u=l*i+c*n-o*r,d=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,m,y,g;return f=i*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),y=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(y=1-e,g=e),n.x=y*i+g*c,n.y=y*r+g*l,n.z=y*o+g*h,n.w=y*a+g*u,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*l),i.y+=d*(o*u+a*c-r*h),i.z+=d*(a*u+r*l-o*c),i.w+=d*(-r*c-o*l-a*h),i}},C2=new P,R2=new P,I2={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Pt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Pt.idCounter=0;Pt.types=I2;var le=class s{constructor(t){t===void 0&&(t={}),this.position=new P,this.quaternion=new xn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),n.vsub(t,i),e.conjugate(Ym),Ym.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new P),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new P),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new P),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Ym=new xn,Ia=class s extends Pt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Pt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new P;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new P;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new P,o=new P;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new P,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let y=h.dot(o);y>d&&(d=y,u=m)}let f=[];for(let m=0;m<n.faces[u].length;m++){let y=n.vertices[n.faces[u][m]],g=new P;g.copy(y),r.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new P,h=new P,u=new P,d=new P,f=new P,m=new P,y=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],l);let _=g.testSepAxis(l,t,e,n,i,r);if(_===!1)return!1;_<y&&(y=_,o.copy(l))}else{let p=a?a.length:g.faces.length;for(let _=0;_<p;_++){let b=a?a[_]:_;l.copy(g.faceNormals[b]),n.vmult(l,l);let T=g.testSepAxis(l,t,e,n,i,r);if(T===!1)return!1;T<y&&(y=T,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let _=g.testSepAxis(h,t,e,n,i,r);if(_===!1)return!1;_<y&&(y=_,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let _=0;_<p;_++){let b=c?c[_]:_;h.copy(t.faceNormals[b]),r.vmult(h,h);let T=g.testSepAxis(h,t,e,n,i,r);if(T===!1)return!1;T<y&&(y=T,o.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],d);for(let _=0;_!==t.uniqueEdges.length;_++)if(r.vmult(t.uniqueEdges[_],f),d.cross(f,m),!m.almostZero()){m.normalize();let b=g.testSepAxis(m,t,e,n,i,r);if(b===!1)return!1;b<y&&(y=b,o.copy(m))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,md),s.project(e,t,r,o,gd);let c=md[0],l=md[1],h=gd[0],u=gd[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new P,i=new P;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new P,l=new P,h=new P,u=new P,d=new P,f=new P,m=new P,y=new P,g=this,p=[],_=i,b=p,T=-1,E=Number.MAX_VALUE;for(let S=0;S<g.faces.length;S++){c.copy(g.faceNormals[S]),n.vmult(c,c);let A=c.dot(t);A<E&&(E=A,T=S)}if(T<0)return;let x=g.faces[T];x.connectedFaces=[];for(let S=0;S<g.faces.length;S++)for(let A=0;A<g.faces[S].length;A++)x.indexOf(g.faces[S][A])!==-1&&S!==T&&x.connectedFaces.indexOf(S)===-1&&x.connectedFaces.push(S);let v=x.length;for(let S=0;S<v;S++){let A=g.vertices[x[S]],I=g.vertices[x[(S+1)%v]];A.vsub(I,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[T]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(A),n.vmult(f,f),e.vadd(f,f);let C=x.connectedFaces[S];m.copy(this.faceNormals[C]);let B=this.getPlaneConstantOfFace(C);y.copy(m),n.vmult(y,y);let N=B-y.dot(e);for(this.clipFaceAgainstPlane(_,b,y,N);_.length;)_.shift();for(;b.length;)_.push(b.shift())}m.copy(this.faceNormals[T]);let M=this.getPlaneConstantOfFace(T);y.copy(m),n.vmult(y,y);let w=M-y.dot(e);for(let S=0;S<_.length;S++){let A=y.dot(_[S])+w;if(A<=r&&(console.log(`clamped: depth=${A} to minDist=${r}`),A=r),A<=o){let I=_[S];if(A<=1e-6){let C={point:I,normal:y,depth:A};a.push(C)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let u=new P;u.copy(l),e.push(u)}else{let u=new P;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new P;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new P);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new P);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,u,d=new P;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(u===void 0||m.z>u)&&(u=m.z)}n.set(o,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new P);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new P;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new P;t.vsub(l,h);let u=c.dot(h),d=new P;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=L2,c=0,l=0,h=F2,u=t.vertices;h.setZero(),le.vectorToLocalFrame(n,i,e,a),le.pointToLocalFrame(n,i,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},md=[],gd=[],P2=new P,L2=new P,F2=new P,Pa=class s extends Pt{constructor(t){super({type:Pt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=P,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new Ia({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new P),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)ms.set(r[o][0],r[o][1],r[o][2]),e.vmult(ms,ms),t.vadd(ms,ms),n(ms.x,ms.y,ms.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;wi[0].set(r.x,r.y,r.z),wi[1].set(-r.x,r.y,r.z),wi[2].set(-r.x,-r.y,r.z),wi[3].set(-r.x,-r.y,-r.z),wi[4].set(r.x,-r.y,-r.z),wi[5].set(r.x,r.y,-r.z),wi[6].set(-r.x,r.y,-r.z),wi[7].set(r.x,-r.y,r.z);let o=wi[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=wi[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},ms=new P,wi=[new P,new P,new P,new P,new P,new P,new P,new P],Id={DYNAMIC:1,STATIC:2,KINEMATIC:4},Pd={AWAKE:0,SLEEPY:1,SLEEPING:2},$t=class s extends sh{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new P,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new P,this.previousPosition=new P,this.interpolatedPosition=new P,this.initPosition=new P,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new P,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new P,this.force=new P;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new P,this.quaternion=new xn,this.initQuaternion=new xn,this.previousQuaternion=new xn,this.interpolatedQuaternion=new xn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new P,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new P,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new P,this.invInertia=new P,this.invInertiaWorld=new gs,this.invMassSolve=0,this.invInertiaSolve=new P,this.invInertiaWorldSolve=new gs,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new P(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new P(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Nn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new P,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new P),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new P),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new P),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new P,r=new xn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=D2,o=N2,a=this.quaternion,c=this.aabb,l=B2;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=U2,i=z2;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=k2;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=V2,i=H2;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=G2;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=W2;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new P),this.type!==s.DYNAMIC)return;let n=q2,i=X2;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Y2;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Pa.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new P;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let m=u.elements,y=this.angularFactor,g=c.x*y.x,p=c.y*y.y,_=c.z*y.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*_),r.y+=t*(m[3]*g+m[4]*p+m[5]*_),r.z+=t*(m[6]*g+m[7]*p+m[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};$t.idCounter=0;$t.COLLIDE_EVENT_NAME="collide";$t.DYNAMIC=Id.DYNAMIC;$t.STATIC=Id.STATIC;$t.KINEMATIC=Id.KINEMATIC;$t.AWAKE=Pd.AWAKE;$t.SLEEPY=Pd.SLEEPY;$t.SLEEPING=Pd.SLEEPING;$t.wakeupEvent={type:"wakeup"};$t.sleepyEvent={type:"sleepy"};$t.sleepEvent={type:"sleep"};var D2=new P,N2=new xn,B2=new Nn,U2=new gs,z2=new gs,O2=new gs,k2=new P,V2=new P,H2=new P,G2=new P,W2=new P,q2=new P,X2=new P,Y2=new P,La=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&$t.STATIC)!==0||t.sleepState===$t.SLEEPING)&&((e.type&$t.STATIC)!==0||e.sleepState===$t.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=j2;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Z2,i=$2,r=K2,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new P;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},j2=new P;new P;new xn;new P;var Z2={keys:[]},$2=[],K2=[];new P;var BE=new P;new P;var bd=class extends La{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},oo=class{constructor(){this.rayFromWorld=new P,this.rayToWorld=new P,this.hitNormalWorld=new P,this.hitPointWorld=new P,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},r0,o0,a0,c0,l0,h0,u0,Ld={CLOSEST:1,ANY:2,ALL:4};r0=Pt.types.SPHERE;o0=Pt.types.PLANE;a0=Pt.types.BOX;c0=Pt.types.CYLINDER;l0=Pt.types.CONVEXPOLYHEDRON;h0=Pt.types.HEIGHTFIELD;u0=Pt.types.TRIMESH;var Xn=class s{get[r0](){return this._intersectSphere}get[o0](){return this._intersectPlane}get[a0](){return this._intersectBox}get[c0](){return this._intersectConvex}get[l0](){return this._intersectConvex}get[h0](){return this._intersectHeightfield}get[u0](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new P),e===void 0&&(e=new P),this.from=t.clone(),this.to=e.clone(),this.direction=new P,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new oo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new oo,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(jm),xd.length=0,t.broadphase.aabbQuery(t,jm,xd),this.intersectBodies(xd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=J2,r=Q2;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(mb(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new P(0,0,1);e.vmult(l,l);let h=new P;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new P,y=new P,g=new P;o.vsub(n,m);let p=-l.dot(m)/f;c.scale(p,y),o.vadd(y,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=tb;o.from.copy(this.from),o.to.copy(this.to),le.pointToLocalFrame(n,e,o.from,o.from),le.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=eb,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new Nn;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),le.pointToWorldFrame(n,e,t.pillarOffset,Jl),this._intersectConvex(t.pillarConvex,e,Jl,i,r,Zm),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),le.pointToWorldFrame(n,e,t.pillarOffset,Jl),this._intersectConvex(t.pillarConvex,e,Jl,i,r,Zm)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=nb,m=ib;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let y=(-h-Math.sqrt(d))/(2*l),g=(-h+Math.sqrt(d))/(2*l);if(y>=0&&y<=1&&(o.lerp(a,y,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=sb,c=$m,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,y=this.to,g=m.distanceTo(y),p=l?l.length:h.length,_=this.result;for(let b=0;!_.shouldStop&&b<p;b++){let T=l?l[b]:b,E=h[T],x=d[T],v=e,M=n;c.copy(u[E[0]]),v.vmult(c,c),c.vadd(M,c),c.vsub(m,c),v.vmult(x,a);let w=f.dot(a);if(Math.abs(w)<this.precision)continue;let S=a.dot(c)/w;if(!(S<0)){f.scale(S,wn),wn.vadd(m,wn),ci.copy(u[E[0]]),v.vmult(ci,ci),M.vadd(ci,ci);for(let A=1;!_.shouldStop&&A<E.length-1;A++){Mi.copy(u[E[A]]),Si.copy(u[E[A+1]]),v.vmult(Mi,Mi),v.vmult(Si,Si),M.vadd(Mi,Mi),M.vadd(Si,Si);let I=wn.distanceTo(m);!(s.pointInTriangle(wn,ci,Mi,Si)||s.pointInTriangle(wn,Mi,ci,Si))||I>g||this.reportIntersection(a,wn,r,i,T)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=ab,c=fb,l=pb,h=$m,u=cb,d=lb,f=hb,m=db,y=ub,g=t.indices;t.vertices;let p=this.from,_=this.to,b=this.direction;l.position.copy(n),l.quaternion.copy(e),le.vectorToLocalFrame(n,e,b,u),le.pointToLocalFrame(n,e,p,d),le.pointToLocalFrame(n,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let T=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let E=0,x=c.length;!this.result.shouldStop&&E!==x;E++){let v=c[E];t.getNormal(v,a),t.getVertex(g[v*3],ci),ci.vsub(d,h);let M=u.dot(a),w=a.dot(h)/M;if(w<0)continue;u.scale(w,wn),wn.vadd(d,wn),t.getVertex(g[v*3+1],Mi),t.getVertex(g[v*3+2],Si);let S=wn.distanceSquared(d);!(s.pointInTriangle(wn,Mi,ci,Si)||s.pointInTriangle(wn,ci,Mi,Si))||S>T||(le.vectorToWorldFrame(e,a,y),le.pointToWorldFrame(n,e,wn,m),this.reportIntersection(y,m,r,i,v))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,lr),n.vsub(e,Ta),t.vsub(e,yd);let r=lr.dot(lr),o=lr.dot(Ta),a=lr.dot(yd),c=Ta.dot(Ta),l=Ta.dot(yd),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};Xn.CLOSEST=Ld.CLOSEST;Xn.ANY=Ld.ANY;Xn.ALL=Ld.ALL;var jm=new Nn,xd=[],Ta=new P,yd=new P,J2=new P,Q2=new xn,wn=new P,ci=new P,Mi=new P,Si=new P;new P;new oo;var Zm={faceList:[0]},Jl=new P,tb=new Xn,eb=[],nb=new P,ib=new P,sb=new P,rb=new P,ob=new P,$m=new P,ab=new P,cb=new P,lb=new P,hb=new P,ub=new P,db=new P;new Nn;var fb=[],pb=new le,lr=new P,Ql=new P;function mb(s,t,e){e.vsub(s,lr);let n=lr.dot(t);return t.scale(n,Ql),Ql.vadd(s,Ql),e.distanceTo(Ql)}var rh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},wd=class s{constructor(t,e,n){n===void 0&&(n={}),n=rh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};wd.idCounter=0;var oh=class{constructor(){this.spatial=new P,this.rotational=new P}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Fa=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new oh,this.jacobianElementB=new oh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Km),a.scale(h,Jm),n.invInertiaWorldSolve.vmult(o,Qm),i.invInertiaWorldSolve.vmult(c,t0),t.multiplyVectors(Km,Qm)+e.multiplyVectors(Jm,t0)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,th),l+=th.dot(t.rotational),c.vmult(e.rotational,th),l+=th.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=gb;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Fa.idCounter=0;var Km=new P,Jm=new P,Qm=new P,t0=new P,th=new P,gb=new P,Md=class extends Fa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new P,this.rj=new P,this.ni=new P}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=xb,l=yb,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=vb,y=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(y.spatial),c.negate(y.rotational),g.spatial.copy(p),g.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let _=p.dot(m),b=this.restitution+1,T=b*d.dot(p)-b*h.dot(p)+f.dot(l)-u.dot(c),E=this.computeGiMf();return-_*e-T*n-t*E}getImpactVelocityAlongNormal(){let t=_b,e=bb,n=wb,i=Mb,r=Sb;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},xb=new P,yb=new P,vb=new P,_b=new P,bb=new P,wb=new P,Mb=new P,Sb=new P;var UE=new P,zE=new P;var OE=new P,kE=new P;new P;new P;var VE=new P,HE=new P;var GE=new P,WE=new P,ah=class extends Fa{constructor(t,e,n){super(t,e,-n,n),this.ri=new P,this.rj=new P,this.t=new P}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=Tb,o=Eb,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Tb=new P,Eb=new P,ch=class s{constructor(t,e,n){n=rh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};ch.idCounter=0;var ao=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ao.idCounter=0;var qE=new P,XE=new P,YE=new P,jE=new P,ZE=new P,$E=new P,KE=new P,JE=new P,QE=new P,tA=new P,eA=new P;var nA=new P,iA=new P;new P;new P;new P;var sA=new P,rA=new P,oA=new P;new Xn;new P;var aA=new P,cA=new P,lA=[new P(1,0,0),new P(0,1,0),new P(0,0,1)],hA=new P;var uA=new P,dA=new P,fA=new P;var pA=new P,mA=new P,gA=new P,xA=new P;var yA=new P,vA=new P,_A=new P;var bA=new P,wA=new P;var MA=new P,SA=new P,TA=new P,EA=new P,AA=new P,CA=new P,RA=new P;var IA=new P;var PA=new P,LA=new P,FA=new P,DA=new P,NA=new P,BA=new P,UA=new P,zA=new P,OA=new P;var kA=new P,VA=new Nn;var HA=new P,GA=new Nn,WA=new P,qA=new P,XA=new P,YA=new P,jA=new P,ZA=new P,$A=new P,KA=new Nn,JA=new P,QA=new le,tC=new Nn,Sd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Td=class extends Sd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,m,y,g;if(a!==0)for(let T=0;T!==l;T++)c[T].updateSolveMassProperties();let p=Cb,_=Rb,b=Ab;p.length=a,_.length=a,b.length=a;for(let T=0;T!==a;T++){let E=o[T];b[T]=0,_[T]=E.computeB(h),p[T]=1/E.computeC()}if(a!==0){for(let x=0;x!==l;x++){let v=c[x],M=v.vlambda,w=v.wlambda;M.set(0,0,0),w.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let x=0;x!==a;x++){let v=o[x];u=_[x],d=p[x],g=b[x],y=v.computeGWlambda(),f=d*(u-y-v.eps*g),g+f<v.minForce?f=v.minForce-g:g+f>v.maxForce&&(f=v.maxForce-g),b[x]+=f,m+=f>0?f:-f,v.addToWlambda(f)}if(m*m<r)break}for(let x=0;x!==l;x++){let v=c[x],M=v.velocity,w=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),M.vadd(v.vlambda,M),v.wlambda.vmul(v.angularFactor,v.wlambda),w.vadd(v.wlambda,w)}let T=o.length,E=1/h;for(;T--;)o[T].multiplier=b[T]*E}return n}},Ab=[],Cb=[],Rb=[];var eC=$t.STATIC;var Ed=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Ad=class extends Ed{constructor(){super(...arguments),this.type=P}constructObject(){return new P}},be={sphereSphere:Pt.types.SPHERE,spherePlane:Pt.types.SPHERE|Pt.types.PLANE,boxBox:Pt.types.BOX|Pt.types.BOX,sphereBox:Pt.types.SPHERE|Pt.types.BOX,planeBox:Pt.types.PLANE|Pt.types.BOX,convexConvex:Pt.types.CONVEXPOLYHEDRON,sphereConvex:Pt.types.SPHERE|Pt.types.CONVEXPOLYHEDRON,planeConvex:Pt.types.PLANE|Pt.types.CONVEXPOLYHEDRON,boxConvex:Pt.types.BOX|Pt.types.CONVEXPOLYHEDRON,sphereHeightfield:Pt.types.SPHERE|Pt.types.HEIGHTFIELD,boxHeightfield:Pt.types.BOX|Pt.types.HEIGHTFIELD,convexHeightfield:Pt.types.CONVEXPOLYHEDRON|Pt.types.HEIGHTFIELD,sphereParticle:Pt.types.PARTICLE|Pt.types.SPHERE,planeParticle:Pt.types.PLANE|Pt.types.PARTICLE,boxParticle:Pt.types.BOX|Pt.types.PARTICLE,convexParticle:Pt.types.PARTICLE|Pt.types.CONVEXPOLYHEDRON,cylinderCylinder:Pt.types.CYLINDER,sphereCylinder:Pt.types.SPHERE|Pt.types.CYLINDER,planeCylinder:Pt.types.PLANE|Pt.types.CYLINDER,boxCylinder:Pt.types.BOX|Pt.types.CYLINDER,convexCylinder:Pt.types.CONVEXPOLYHEDRON|Pt.types.CYLINDER,heightfieldCylinder:Pt.types.HEIGHTFIELD|Pt.types.CYLINDER,particleCylinder:Pt.types.PARTICLE|Pt.types.CYLINDER,sphereTrimesh:Pt.types.SPHERE|Pt.types.TRIMESH,planeTrimesh:Pt.types.PLANE|Pt.types.TRIMESH},Cd=class{get[be.sphereSphere](){return this.sphereSphere}get[be.spherePlane](){return this.spherePlane}get[be.boxBox](){return this.boxBox}get[be.sphereBox](){return this.sphereBox}get[be.planeBox](){return this.planeBox}get[be.convexConvex](){return this.convexConvex}get[be.sphereConvex](){return this.sphereConvex}get[be.planeConvex](){return this.planeConvex}get[be.boxConvex](){return this.boxConvex}get[be.sphereHeightfield](){return this.sphereHeightfield}get[be.boxHeightfield](){return this.boxHeightfield}get[be.convexHeightfield](){return this.convexHeightfield}get[be.sphereParticle](){return this.sphereParticle}get[be.planeParticle](){return this.planeParticle}get[be.boxParticle](){return this.boxParticle}get[be.convexParticle](){return this.convexParticle}get[be.cylinderCylinder](){return this.convexConvex}get[be.sphereCylinder](){return this.sphereConvex}get[be.planeCylinder](){return this.planeConvex}get[be.boxCylinder](){return this.boxConvex}get[be.convexCylinder](){return this.convexConvex}get[be.heightfieldCylinder](){return this.heightfieldCylinder}get[be.particleCylinder](){return this.particleCylinder}get[be.sphereTrimesh](){return this.sphereTrimesh}get[be.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ad,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Md(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,y=m.length?m.pop():new ah(n,i,d*f),g=m.length?m.pop():new ah(n,i,d*f);return y.bi=g.bi=n,y.bj=g.bj=i,y.minForce=g.minForce=-d*f,y.maxForce=g.maxForce=d*f,y.ri.copy(t.ri),y.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(y.t,g.t),y.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),y.enabled=g.enabled=t.enabled,e.push(y,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];cr.setZero(),so.setZero(),ro.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(cr.vadd(e.ni,cr),so.vadd(e.ri,so),ro.vadd(e.rj,ro)):(cr.vsub(e.ni,cr),so.vadd(e.rj,so),ro.vadd(e.ri,ro));let o=1/t;so.scale(o,n.ri),ro.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),cr.normalize(),cr.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=Lb,l=Fb,h=Ib,u=Pb;for(let d=0,f=t.length;d!==f;d++){let m=t[d],y=e[d],g=null;m.material&&y.material&&(g=n.getContactMaterial(m.material,y.material)||null);let p=m.type&$t.KINEMATIC&&y.type&$t.STATIC||m.type&$t.STATIC&&y.type&$t.KINEMATIC||m.type&$t.KINEMATIC&&y.type&$t.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],c),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let b=m.shapes[_];for(let T=0;T<y.shapes.length;T++){y.quaternion.mult(y.shapeOrientations[T],l),y.quaternion.vmult(y.shapeOffsets[T],u),u.vadd(y.position,u);let E=y.shapes[T];if(!(b.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&b.collisionFilterGroup)||h.distanceTo(u)>b.boundingSphereRadius+E.boundingSphereRadius)continue;let x=null;b.material&&E.material&&(x=n.getContactMaterial(b.material,E.material)||null),this.currentContactMaterial=x||g||n.defaultContactMaterial;let v=b.type|E.type,M=this[v];if(M){let w=!1;b.type<E.type?w=M.call(this,b,E,h,u,c,l,m,y,b,E,p):w=M.call(this,E,b,u,h,l,c,y,m,b,E,p),w&&p&&(n.shapeOverlapKeeper.set(b.id,E.id),n.bodyOverlapKeeper.set(m.id,y.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,eh),d.ni.scale(d.ni.dot(eh),e0),eh.vsub(e0,d.rj),-eh.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}sphereBox(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool,f=rw;n.vsub(i,nh),e.getSideNormals(f,o);let m=t.radius,y=!1,g=aw,p=cw,_=lw,b=null,T=0,E=0,x=0,v=null;for(let L=0,G=f.length;L!==G&&y===!1;L++){let D=nw;D.copy(f[L]);let k=D.length();D.normalize();let Y=nh.dot(D);if(Y<k+m&&Y>0){let Z=iw,K=sw;Z.copy(f[(L+1)%3]),K.copy(f[(L+2)%3]);let tt=Z.length(),j=K.length();Z.normalize(),K.normalize();let W=nh.dot(Z),O=nh.dot(K);if(W<tt&&W>-tt&&O<j&&O>-j){let V=Math.abs(Y-k-m);if((v===null||V<v)&&(v=V,E=W,x=O,b=k,g.copy(D),p.copy(Z),_.copy(K),T++,u))return!0}}}if(T){y=!0;let L=this.createContactEquation(a,c,t,e,l,h);g.scale(-m,L.ri),L.ni.copy(g),L.ni.negate(L.ni),g.scale(b,g),p.scale(E,p),g.vadd(p,g),_.scale(x,_),g.vadd(_,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let M=d.get(),w=ow;for(let L=0;L!==2&&!y;L++)for(let G=0;G!==2&&!y;G++)for(let D=0;D!==2&&!y;D++)if(M.set(0,0,0),L?M.vadd(f[0],M):M.vsub(f[0],M),G?M.vadd(f[1],M):M.vsub(f[1],M),D?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,w),w.vsub(n,w),w.lengthSquared()<m*m){if(u)return!0;y=!0;let k=this.createContactEquation(a,c,t,e,l,h);k.ri.copy(w),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(m,k.ri),k.rj.copy(M),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(i,k.rj),k.rj.vsub(c.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}d.release(M),M=null;let S=d.get(),A=d.get(),I=d.get(),C=d.get(),B=d.get(),N=f.length;for(let L=0;L!==N&&!y;L++)for(let G=0;G!==N&&!y;G++)if(L%3!==G%3){f[G].cross(f[L],S),S.normalize(),f[L].vadd(f[G],A),I.copy(n),I.vsub(A,I),I.vsub(i,I);let D=I.dot(S);S.scale(D,C);let k=0;for(;k===L%3||k===G%3;)k++;B.copy(n),B.vsub(C,B),B.vsub(A,B),B.vsub(i,B);let Y=Math.abs(D),Z=B.length();if(Y<f[k].length()&&Z<m){if(u)return!0;y=!0;let K=this.createContactEquation(a,c,t,e,l,h);A.vadd(C,K.rj),K.rj.copy(K.rj),B.negate(K.ni),K.ni.normalize(),K.ri.copy(K.rj),K.ri.vadd(i,K.ri),K.ri.vsub(n,K.ri),K.ri.normalize(),K.ri.scale(m,K.ri),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(i,K.rj),K.rj.vsub(c.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}}d.release(S,A,I,C,B)}planeBox(t,e,n,i,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}convexConvex(t,e,n,i,r,o,a,c,l,h,u,d,f){let m=Sw;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,d,f)){let y=[],g=Tw;t.clipAgainstHull(n,r,e,i,o,m,-100,100,y);let p=0;for(let _=0;_!==y.length;_++){if(u)return!0;let b=this.createContactEquation(a,c,t,e,l,h),T=b.ri,E=b.rj;m.negate(b.ni),y[_].normal.negate(g),g.scale(y[_].depth,g),y[_].point.vadd(g,T),E.copy(y[_].point),T.vsub(n,T),E.vsub(i,E),T.vadd(n,T),T.vsub(a.position,T),E.vadd(i,E),E.vsub(c.position,E),this.result.push(b),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(b,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(i,hw);let f=e.faceNormals,m=e.faces,y=e.vertices,g=t.radius,p=!1;for(let _=0;_!==y.length;_++){let b=y[_],T=pw;o.vmult(b,T),i.vadd(T,T);let E=fw;if(T.vsub(n,E),E.lengthSquared()<g*g){if(u)return!0;p=!0;let x=this.createContactEquation(a,c,t,e,l,h);x.ri.copy(E),x.ri.normalize(),x.ni.copy(x.ri),x.ri.scale(g,x.ri),T.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(c.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult);return}}for(let _=0,b=m.length;_!==b&&p===!1;_++){let T=f[_],E=m[_],x=mw;o.vmult(T,x);let v=gw;o.vmult(y[E[0]],v),v.vadd(i,v);let M=xw;x.scale(-g,M),n.vadd(M,M);let w=yw;M.vsub(v,w);let S=w.dot(x),A=vw;if(n.vsub(v,A),S<0&&A.dot(x)>0){let I=[];for(let C=0,B=E.length;C!==B;C++){let N=d.get();o.vmult(y[E[C]],N),i.vadd(N,N),I.push(N)}if(ew(I,x,n)){if(u)return!0;p=!0;let C=this.createContactEquation(a,c,t,e,l,h);x.scale(-g,C.ri),x.negate(C.ni);let B=d.get();x.scale(-S,B);let N=d.get();x.scale(-g,N),n.vsub(i,C.rj),C.rj.vadd(N,C.rj),C.rj.vadd(B,C.rj),C.rj.vadd(i,C.rj),C.rj.vsub(c.position,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),d.release(B),d.release(N),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);for(let L=0,G=I.length;L!==G;L++)d.release(I[L]);return}else for(let C=0;C!==E.length;C++){let B=d.get(),N=d.get();o.vmult(y[E[(C+1)%E.length]],B),o.vmult(y[E[(C+2)%E.length]],N),i.vadd(B,B),i.vadd(N,N);let L=uw;N.vsub(B,L);let G=dw;L.unit(G);let D=d.get(),k=d.get();n.vsub(B,k);let Y=k.dot(G);G.scale(Y,D),D.vadd(B,D);let Z=d.get();if(D.vsub(n,Z),Y>0&&Y*Y<L.lengthSquared()&&Z.lengthSquared()<g*g){if(u)return!0;let K=this.createContactEquation(a,c,t,e,l,h);D.vsub(i,K.rj),D.vsub(n,K.ni),K.ni.normalize(),K.ni.scale(g,K.ri),K.rj.vadd(i,K.rj),K.rj.vsub(c.position,K.rj),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult);for(let tt=0,j=I.length;tt!==j;tt++)d.release(I[tt]);d.release(B),d.release(N),d.release(D),d.release(Z),d.release(k);return}d.release(B),d.release(N),d.release(D),d.release(Z),d.release(k)}for(let C=0,B=I.length;C!==B;C++)d.release(I[C])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,u){let d=_w,f=bw;f.set(0,0,1),r.vmult(f,f);let m=0,y=ww;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,y),f.dot(y)<=0){if(u)return!0;let _=this.createContactEquation(a,c,t,e,l,h),b=Mw;f.scale(f.dot(y),b),d.vsub(b,b),b.vsub(n,_.ri),_.ni.copy(f),d.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(c.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=t.radius,m=e.elementSize,y=Uw,g=Bw;le.pointToLocalFrame(i,o,n,g);let p=Math.floor((g.x-f)/m)-1,_=Math.ceil((g.x+f)/m)+1,b=Math.floor((g.y-f)/m)-1,T=Math.ceil((g.y+f)/m)+1;if(_<0||T<0||p>d.length||b>d[0].length)return;p<0&&(p=0),_<0&&(_=0),b<0&&(b=0),T<0&&(T=0),p>=d.length&&(p=d.length-1),_>=d.length&&(_=d.length-1),T>=d[0].length&&(T=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);let E=[];e.getRectMinMax(p,b,_,T,E);let x=E[0],v=E[1];if(g.z-f>v||g.z+f<x)return;let M=this.result;for(let w=p;w<_;w++)for(let S=b;S<T;S++){let A=M.length,I=!1;if(e.getConvexTrianglePillar(w,S,!1),le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,c,t,e,u)),u&&I||(e.getConvexTrianglePillar(w,S,!0),le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,c,t,e,u)),u&&I))return!0;if(M.length-A>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,y=Dw,g=Nw,p=Fw;le.pointToLocalFrame(i,o,n,p);let _=Math.floor((p.x-m)/f)-1,b=Math.ceil((p.x+m)/f)+1,T=Math.floor((p.y-m)/f)-1,E=Math.ceil((p.y+m)/f)+1;if(b<0||E<0||_>d.length||T>d[0].length)return;_<0&&(_=0),b<0&&(b=0),T<0&&(T=0),E<0&&(E=0),_>=d.length&&(_=d.length-1),b>=d.length&&(b=d.length-1),E>=d[0].length&&(E=d[0].length-1),T>=d[0].length&&(T=d[0].length-1);let x=[];e.getRectMinMax(_,T,b,E,x);let v=x[0],M=x[1];if(!(p.z-m>M||p.z+m<v))for(let w=_;w<b;w++)for(let S=T;S<E;S++){let A=!1;if(e.getConvexTrianglePillar(w,S,!1),le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,c,null,null,u,g,null)),u&&A||(e.getConvexTrianglePillar(w,S,!0),le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,c,null,null,u,g,null)),u&&A))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,u){let d=Rw;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(c,a,e,t,l,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,u){let d=Ew;d.set(0,0,1),a.quaternion.vmult(d,d);let f=Aw;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let y=this.createContactEquation(c,a,e,t,l,h);y.ni.copy(d),y.ni.negate(y.ni),y.ri.set(0,0,0);let g=Cw;d.scale(d.dot(i),g),i.vsub(g,g),y.rj.copy(g),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexParticle(t,e,n,i,r,o,a,c,l,h,u){let d=-1,f=Pw,m=Lw,y=null,g=Iw;if(g.copy(i),g.vsub(n,g),r.conjugate(n0),n0.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,_=t.faces.length;p!==_;p++){let b=[t.worldVertices[t.faces[p][0]]],T=t.worldFaceNormals[p];i.vsub(b[0],i0);let E=-T.dot(i0);if(y===null||Math.abs(E)<Math.abs(y)){if(u)return!0;y=E,d=p,f.copy(T)}}if(d!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(y,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);let _=p.ri,b=p.rj;_.vadd(i,_),_.vsub(c.position,_),b.vadd(n,b),b.vsub(a.position,b),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=Vb,f=Hb,m=Gb,y=Wb,g=qb,p=Xb,_=$b,b=kb,T=zb,E=Kb;le.pointToLocalFrame(i,o,n,g);let x=t.radius;_.lowerBound.set(g.x-x,g.y-x,g.z-x),_.upperBound.set(g.x+x,g.y+x,g.z+x),e.getTrianglesInAABB(_,E);let v=Ob,M=t.radius*t.radius;for(let C=0;C<E.length;C++)for(let B=0;B<3;B++)if(e.getVertex(e.indices[E[C]*3+B],v),v.vsub(g,T),T.lengthSquared()<=M){if(b.copy(v),le.pointToWorldFrame(i,o,b,v),v.vsub(n,T),u)return!0;let N=this.createContactEquation(a,c,t,e,l,h);N.ni.copy(T),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(v),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let C=0;C<E.length;C++)for(let B=0;B<3;B++){e.getVertex(e.indices[E[C]*3+B],d),e.getVertex(e.indices[E[C]*3+(B+1)%3],f),f.vsub(d,m),g.vsub(f,p);let N=p.dot(m);g.vsub(d,p);let L=p.dot(m);if(L>0&&N<0&&(g.vsub(d,p),y.copy(m),y.normalize(),L=p.dot(y),y.scale(L,p),p.vadd(d,p),p.distanceTo(g)<t.radius)){if(u)return!0;let D=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),le.pointToWorldFrame(i,o,p,p),p.vsub(c.position,D.rj),le.vectorToWorldFrame(o,D.ni,D.ni),le.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}let w=Yb,S=jb,A=Zb,I=Ub;for(let C=0,B=E.length;C!==B;C++){e.getTriangleVertices(E[C],w,S,A),e.getNormal(E[C],I),g.vsub(w,p);let N=p.dot(I);if(I.scale(N,p),g.vsub(p,p),N=p.distanceTo(g),Xn.pointInTriangle(p,w,S,A)&&N<t.radius){if(u)return!0;let L=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,L.ni),L.ni.normalize(),L.ni.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),le.pointToWorldFrame(i,o,p,p),p.vsub(c.position,L.rj),le.vectorToWorldFrame(o,L.ni,L.ni),le.vectorToWorldFrame(o,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}E.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=new P,f=Db;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let y=new P;y.copy(d),le.pointToWorldFrame(i,o,y,d);let g=Nb;if(d.vsub(n,g),f.dot(g)<=0){if(u)return!0;let _=this.createContactEquation(a,c,t,e,l,h);_.ni.copy(f);let b=Bb;f.scale(g.dot(f),b),d.vsub(b,b),_.ri.copy(b),_.ri.vsub(a.position,_.ri),_.rj.copy(d),_.rj.vsub(c.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},cr=new P,so=new P,ro=new P,Ib=new P,Pb=new P,Lb=new xn,Fb=new xn,Db=new P,Nb=new P,Bb=new P,Ub=new P,zb=new P;new P;var Ob=new P,kb=new P,Vb=new P,Hb=new P,Gb=new P,Wb=new P,qb=new P,Xb=new P,Yb=new P,jb=new P,Zb=new P,$b=new Nn,Kb=[],eh=new P,e0=new P,Jb=new P,Qb=new P,tw=new P;function ew(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=Jb;s[(r+1)%i].vsub(o,a);let c=Qb;a.cross(t,c);let l=tw;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var nh=new P,nw=new P,iw=new P,sw=new P,rw=[new P,new P,new P,new P,new P,new P],ow=new P,aw=new P,cw=new P,lw=new P,hw=new P,uw=new P,dw=new P,fw=new P,pw=new P,mw=new P,gw=new P,xw=new P,yw=new P,vw=new P;new P;new P;var _w=new P,bw=new P,ww=new P,Mw=new P,Sw=new P,Tw=new P,Ew=new P,Aw=new P,Cw=new P,Rw=new P,n0=new xn,Iw=new P;new P;var Pw=new P,i0=new P,Lw=new P,Fw=new P,Dw=new P,Nw=[0],Bw=new P,Uw=new P,lh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||s0(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||s0(e,h)}}};function s0(s,t){s.push((t&4294901760)>>16,t&65535)}var vd=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Rd=class{constructor(){this.data={keys:[]}}get(t,e){let n=vd(t,e);return this.data[n]}set(t,e,n){let i=vd(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=vd(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},hh=class extends sh{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new P,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new P,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new bd,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Td,this.constraints=[],this.narrowphase=new Cd(this),this.collisionMatrix=new ih,this.collisionMatrixPrevious=new ih,this.bodyOverlapKeeper=new lh,this.shapeOverlapKeeper=new lh,this.contactmaterials=[],this.contactMaterialTable=new Rd,this.defaultMaterial=new ao("default"),this.defaultContactMaterial=new ch(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof oo?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Xn.ALL,n.from=t,n.to=e,n.callback=i,_d.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Xn.ANY,n.from=t,n.to=e,n.result=i,_d.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Xn.CLOSEST,n.from=t,n.to=e,n.result=i,_d.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof $t&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=ke.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=ke.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(ke.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Hw,i=Gw,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=$t.DYNAMIC,d=-1/0,f=this.constraints,m=Vw;c.length();let y=c.x,g=c.y,p=c.z,_=0;for(l&&(d=ke.now()),_=0;_!==r;_++){let C=o[_];if(C.type===u){let B=C.force,N=C.mass;B.x+=N*y,B.y+=N*g,B.z+=N*p}}for(let C=0,B=this.subsystems.length;C!==B;C++)this.subsystems[C].update();l&&(d=ke.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=ke.now()-d);let b=f.length;for(_=0;_!==b;_++){let C=f[_];if(!C.collideConnected)for(let B=n.length-1;B>=0;B-=1)(C.bodyA===n[B]&&C.bodyB===i[B]||C.bodyB===n[B]&&C.bodyA===i[B])&&(n.splice(B,1),i.splice(B,1))}this.collisionMatrixTick(),l&&(d=ke.now());let T=kw,E=e.length;for(_=0;_!==E;_++)T.push(e[_]);e.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,T,this.frictionEquations,m),l&&(h.narrowphase=ke.now()-d),l&&(d=ke.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let v=e.length;for(let C=0;C!==v;C++){let B=e[C],N=B.bi,L=B.bj,G=B.si,D=B.sj,k;if(N.material&&L.material?k=this.getContactMaterial(N.material,L.material)||this.defaultContactMaterial:k=this.defaultContactMaterial,k.friction,N.material&&L.material&&(N.material.friction>=0&&L.material.friction>=0&&N.material.friction*L.material.friction,N.material.restitution>=0&&L.material.restitution>=0&&(B.restitution=N.material.restitution*L.material.restitution)),a.addEquation(B),N.allowSleep&&N.type===$t.DYNAMIC&&N.sleepState===$t.SLEEPING&&L.sleepState===$t.AWAKE&&L.type!==$t.STATIC){let Y=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),Z=L.sleepSpeedLimit**2;Y>=Z*2&&(N.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===$t.DYNAMIC&&L.sleepState===$t.SLEEPING&&N.sleepState===$t.AWAKE&&N.type!==$t.STATIC){let Y=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),Z=N.sleepSpeedLimit**2;Y>=Z*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,L,!0),this.collisionMatrixPrevious.get(N,L)||(Ea.body=L,Ea.contact=B,N.dispatchEvent(Ea),Ea.body=N,L.dispatchEvent(Ea)),this.bodyOverlapKeeper.set(N.id,L.id),this.shapeOverlapKeeper.set(G.id,D.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=ke.now()-d,d=ke.now()),_=0;_!==r;_++){let C=o[_];C.wakeUpAfterNarrowphase&&(C.wakeUp(),C.wakeUpAfterNarrowphase=!1)}for(b=f.length,_=0;_!==b;_++){let C=f[_];C.update();for(let B=0,N=C.equations.length;B!==N;B++){let L=C.equations[B];a.addEquation(L)}}a.solve(t,this),l&&(h.solve=ke.now()-d),a.removeAllEquations();let M=Math.pow;for(_=0;_!==r;_++){let C=o[_];if(C.type&u){let B=M(1-C.linearDamping,t),N=C.velocity;N.scale(B,N);let L=C.angularVelocity;if(L){let G=M(1-C.angularDamping,t);L.scale(G,L)}}}this.dispatchEvent(Ow),l&&(d=ke.now());let S=this.stepnumber%(this.quatNormalizeSkip+1)===0,A=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(t,S,A);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=ke.now()-d),this.stepnumber+=1,this.dispatchEvent(zw);let I=!0;if(this.allowSleep)for(I=!1,_=0;_!==r;_++){let C=o[_];C.sleepTick(this.time),C.sleepState!==$t.SLEEPING&&(I=!0)}this.hasActiveBodies=I}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(qi,Xi),t){for(let r=0,o=qi.length;r<o;r+=2)Aa.bodyA=this.getBodyById(qi[r]),Aa.bodyB=this.getBodyById(qi[r+1]),this.dispatchEvent(Aa);Aa.bodyA=Aa.bodyB=null}if(e){for(let r=0,o=Xi.length;r<o;r+=2)Ca.bodyA=this.getBodyById(Xi[r]),Ca.bodyB=this.getBodyById(Xi[r+1]),this.dispatchEvent(Ca);Ca.bodyA=Ca.bodyB=null}qi.length=Xi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(qi,Xi),n){for(let r=0,o=qi.length;r<o;r+=2){let a=this.getShapeById(qi[r]),c=this.getShapeById(qi[r+1]);Yi.shapeA=a,Yi.shapeB=c,a&&(Yi.bodyA=a.body),c&&(Yi.bodyB=c.body),this.dispatchEvent(Yi)}Yi.bodyA=Yi.bodyB=Yi.shapeA=Yi.shapeB=null}if(i){for(let r=0,o=Xi.length;r<o;r+=2){let a=this.getShapeById(Xi[r]),c=this.getShapeById(Xi[r+1]);ji.shapeA=a,ji.shapeB=c,a&&(ji.bodyA=a.body),c&&(ji.bodyB=c.body),this.dispatchEvent(ji)}ji.bodyA=ji.bodyB=ji.shapeA=ji.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Nn;var _d=new Xn,ke=globalThis.performance||{};if(!ke.now){let s=Date.now();ke.timing&&ke.timing.navigationStart&&(s=ke.timing.navigationStart),ke.now=()=>Date.now()-s}new P;var zw={type:"postStep"},Ow={type:"preStep"},Ea={type:$t.COLLIDE_EVENT_NAME,body:null,contact:null},kw=[],Vw=[],Hw=[],Gw=[],qi=[],Xi=[],Aa={type:"beginContact",bodyA:null,bodyB:null},Ca={type:"endContact",bodyA:null,bodyB:null},Yi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ji={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var{min:hr,max:uh,abs:Xe,hypot:Ww,sin:sC,cos:rC,sqrt:oC,floor:Ti,ceil:aC,exp:qw}=Math,we=(s,t=0,e=1)=>hr(e,uh(t,s)),Zi=(s,t,e,n)=>s+(t-s)*(1-qw(-e*n)),li=.32,Mn=.5,Fd=(s,t)=>s*4096+t;function Ei(s,t,e){return s.slope==="x"?s.y+s.sign*s.hy*we((t-s.x)/s.hx,-1,1):s.slope==="z"?s.y+s.sign*s.hy*we((e-s.z)/s.hz,-1,1):s.y+s.hy}var hi=(s,t,e,n)=>uh(0,Xe(s.x-t)-s.hx)**2+uh(0,Xe(s.z-e)-s.hz)**2<n*n;function Xw(s){if(!s.slope)return new Pa(new P(s.hx,s.hy,s.hz));let t=[],e=s.hx,n=s.hy,i=s.hz,r=s.sign;for(let a of[-1,1])s.slope==="x"?t.push(new P(-r*e,-n,a*i),new P(r*e,-n,a*i),new P(r*e,n,a*i)):t.push(new P(a*e,-n,-r*i),new P(a*e,-n,r*i),new P(a*e,n,r*i));let o=[[0,2,1],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]];if(s.slope==="z"?r>0:r<0)for(let a of o)a.reverse();return new Ia({vertices:t,faces:o})}var Dd=class{constructor(t){this.buckets=new Map,this.stamp=0;for(let e of t){e.tag=0;let n=Ti((e.x-e.hx)*Mn),i=Ti((e.x+e.hx)*Mn),r=Ti((e.z-e.hz)*Mn),o=Ti((e.z+e.hz)*Mn);for(let a=n;a<=i;a++)for(let c=r;c<=o;c++){let l=Fd(a,c);this.buckets.has(l)||this.buckets.set(l,[]),this.buckets.get(l).push(e)}}}at(t,e,n,i,r){r.length=0;let o=++this.stamp,a=Ti((t-n)*Mn),c=Ti((t+n)*Mn),l=Ti((e-i)*Mn),h=Ti((e+i)*Mn);for(let u=a;u<=c;u++)for(let d=l;d<=h;d++){let f=this.buckets.get(Fd(u,d));if(f)for(let m of f)!m.disabled&&m.tag!==o&&Xe(t-m.x)<=n+m.hx&&Xe(e-m.z)<=i+m.hz&&(m.tag=o,r.push(m))}return r}},Nd=class extends La{constructor(t,e){super(),this.grid=t,this.props=e,this.set=[],this.useBoundingBoxes=!0}collisionPairs(t,e,n){for(let i=0;i<this.props.length;i++){let r=this.props[i].body;if(r.sleepState!==$t.SLEEPING){let{x:o,z:a}=r.position,c=r.boundingRadius;for(let l of this.grid.at(o,a,c,c,this.set))this.intersectionTest(r,l.body,e,n)}for(let o=i+1;o<this.props.length;o++){let a=this.props[o].body;this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}}}};function d0(s,t,e){let n=s.x,i=s.y,r=s.z,o=-2*(t.y*r-t.z*i),a=-2*(t.z*n-t.x*r),c=-2*(t.x*i-t.y*n);return e.x=n+t.w*o-t.y*c+t.z*a,e.y=i+t.w*a-t.z*o+t.x*c,e.z=r+t.w*c-t.x*a+t.y*o,e}var co=new P,lo=new P,xs=new P;function f0(s,t,e,n,i,r,o,a){let c=-1/0,l=s.distance,h=0,u=1;if(Xe(r)<1e-9){if(Xe(e)>t.hx)return}else{let f=r<0?1:-1,m=(f*t.hx-e)/r;m>c&&(c=m,h=0,u=f),l=hr(l,(-f*t.hx-e)/r)}if(Xe(a)<1e-9){if(Xe(i)>t.hz)return}else{let f=a<0?1:-1,m=(f*t.hz-i)/a;m>c&&(c=m,h=2,u=f),l=hr(l,(-f*t.hz-i)/a)}if(c>=l||l<0)return;if(Xe(o)<1e-9){if(Xe(n)>t.hy)return}else{let f=o<0?1:-1,m=(f*t.hy-n)/o;m>c&&(c=m,h=1,u=f),l=hr(l,(-f*t.hy-n)/o)}if(c>=l||l<0)return;let d=0;if(t.slope){d=t.sign*t.hy/(t.slope==="x"?t.hx:t.hz);let f=n-d*(t.slope==="x"?e:i),m=o-d*(t.slope==="x"?r:a);if(Xe(m)<1e-9){if(f>0)return}else if(m<0){let y=-f/m;y>c&&(c=y,h=3)}else l=hr(l,-f/m);if(c>l||l<0)return}s.distance=uh(0,c),s.box=t,xs.set(h===0?u:0,h===1?u:0,h===2?u:0),h===3&&(xs.set(t.slope==="x"?-d:0,1,t.slope==="z"?-d:0),xs.normalize()),t.dynamic&&t.body.quaternion.vmult(xs,xs),s.nx=xs.x,s.ny=xs.y,s.nz=xs.z}function p0(s){let t=s.body;t.aabbNeedsUpdate&&t.updateAABB(),s.x=t.position.x,s.y=t.position.y,s.z=t.position.z,s.hx=t.aabb.upperBound.x-s.x,s.hy=t.aabb.upperBound.y-s.y,s.hz=t.aabb.upperBound.z-s.z;let e=s.mesh;e&&(e.position.copy(t.position),e.quaternion.copy(t.quaternion))}var dh=class{constructor(t,e,n){var r;this.emit=n,this.time=0,this.next=0,this.quality=e,this.static=t.boxes.map(o=>({...o,disabled:!1,mat:o.mat||"concrete",sign:o.sign===-1?-1:1})),this.props=(t.props||[]).map(o=>({...o,dynamic:!0,base:o,mass:we(o.mass||4,.85,150)})),this.grid=new Dd(this.static),this.nearby=[],this.hit={},this.ceilingList=[],this.world=new hh({gravity:new P(0,-9.81,0),allowSleep:!0,broadphase:new Nd(this.grid,this.props)}),this.world.collisionMatrix=new Ra,this.world.collisionMatrixPrevious=new Ra,this.world.defaultContactMaterial.friction=.49,this.world.defaultContactMaterial.restitution=.12,this.world.defaultContactMaterial.contactEquationStiffness=1e7,this.world.defaultContactMaterial.contactEquationRelaxation=4;let i={};if(this.props.length)for(let o of[...this.static,...this.props]){let a=i[r=o.mat]??(i[r]=new ao({friction:o.mat==="metal"?.59:.78,restitution:o.mat==="wood"?.28:.39})),c=o.body=new $t({mass:o.dynamic?o.mass:0,position:new P(o.x,o.y,o.z),material:a,shape:Xw(o),linearDamping:.15,angularDamping:.25,sleepSpeedLimit:.105,sleepTimeLimit:.6});this.world.addBody(c),o.breakable&&o.mesh&&(o.mesh.visible=!0),o.dynamic&&(o.last=-1,c.addEventListener("collide",l=>{let h=Xe(l.contact.getImpactVelocityAlongNormal());h>1.15&&this.time-o.last>.12&&(o.last=this.time,n({type:"collision",x:o.x,y:o.y,z:o.z,mat:o.mat,speed:h,mass:o.mass}))}),p0(o))}}cast(t,e,n,i,r,o,a=120){let c=this.hit;c.distance=a,c.box=null,c.nx=c.ny=c.nz=0;let l=this.grid,h=++l.stamp,u=Ti(t*Mn),d=Ti(n*Mn),f=i<0?-1:1,m=o<0?-1:1,y=i===0?1/0:1/(Xe(i)*Mn),g=o===0?1/0:1/(Xe(o)*Mn),p=i===0?1/0:((u+(i>0?1:0))/Mn-t)/i,_=o===0?1/0:((d+(o>0?1:0))/Mn-n)/o;for(let b=0;b<256;b++){let T=l.buckets.get(Fd(u,d));if(T)for(let E of T)!E.disabled&&E.tag!==h&&(E.tag=h,f0(c,E,t-E.x,e-E.y,n-E.z,i,r,o));if(hr(p,_)>c.distance)break;p<_?(u+=f,p+=y):(d+=m,_+=g)}for(let b of this.props){if(Xe(t-b.x)>b.hx+Xe(i)*c.distance||Xe(n-b.z)>b.hz+Xe(o)*c.distance)continue;let T=(b.x-t)*i+(b.z-n)*o+(b.y-e)*r;if((t-b.x)**2+(e-b.y)**2+(n-b.z)**2-T*T>b.body.boundingRadius**2+1e-4)continue;let E=b.body.quaternion;d0(co.set(t-b.x,e-b.y,n-b.z),E,co),d0(lo.set(i,r,o),E,lo);let x=b.obb??(b.obb={hx:b.base.hx,hy:b.base.hy,hz:b.base.hz,dynamic:!0,body:b.body});f0(c,x,co.x,co.y,co.z,lo.x,lo.y,lo.z),c.box===x&&(c.box=b)}return c}impact(t,e,n,i,r,o,a,c){if(t.breakable){t.disabled=!0,t.mesh&&(t.mesh.visible=!1);for(let{body:l}of this.props)l.sleepState===$t.SLEEPING&&Ww(l.position.x-e,l.position.z-i)<2&&l.wakeUp()}else if(t.dynamic){let l=hr(c,t.mass*6.2);t.body.applyImpulse(lo.set(r*l,(o+.19)*l,a*l),co.set(e-t.x,n-t.y,i-t.z))}}run(t,e){this.time+=t;let n=1/[40,60,60,120][e];if(this.next+=t,!(this.next<n-1e-6)&&(this.next-=n,!!this.props.some(i=>i.body.sleepState!==$t.SLEEPING))){for(let i of this.props){let r=i.body,o=r.velocity,a=r.angularVelocity;o.lengthSquared()>100&&o.scale(10/o.length(),o),a.lengthSquared()>100&&a.scale(10/a.length(),a)}this.world.solver.iterations=[6,9,12,16][e],this.world.step(n);for(let i of this.props){let r=i.body;(r.position.y<-5||!Number.isFinite(r.position.x+r.position.y+r.position.z))&&(r.position.set(i.base.x,i.base.y,i.base.z),r.quaternion.set(0,0,0,1),r.velocity.setZero(),r.angularVelocity.setZero(),r.wakeUp(),r.aabbNeedsUpdate=!0),p0(i)}}}dispose(){for(let t of this.static)t.breakable&&t.mesh&&(t.mesh.visible=!0);for(let t of this.props)t.mesh&&(t.mesh.position.set(t.base.x,t.base.y,t.base.z),t.mesh.quaternion.identity());this.world.bodies.length=0}};var{abs:uo,sin:Yw,cos:jw,hypot:fh,max:Bd,min:ho}=Math,Zw=new P,$w=new P,Kw=.219;function Jw(s,t,e){let n=s.x-we(s.x,t.x-t.hx,t.x+t.hx),i=s.z-we(s.z,t.z-t.hz,t.z+t.hz),r=n*n+i*i;if(r>=li*li)return!1;let o=Math.sqrt(r);if(o<1e-7){let c=t.hx-uo(s.x-t.x),l=t.hz-uo(s.z-t.z);c<l?(n=s.x<t.x?-1:1,i=0,o=-c):(i=s.z<t.z?-1:1,n=0,o=-l)}else n/=o,i/=o;s.x+=n*(li-o),s.z+=i*(li-o);let a=s.vx*n+s.vz*i;if(t.dynamic&&e>0){let c=t.body,l=c.velocity.x*n+c.velocity.z*i-a;if(l>.06){let h=ho(490*e,l*ho(5,t.mass)*.83);c.applyImpulse(Zw.set(-n*h,0,-i*h),$w.set(n*t.hx,.32*t.hy,i*t.hz))}}return a<0&&(s.vx-=n*a,s.vz-=i*a),!0}function Qw(s,t){let e=1e3;for(let n of t)n.y-n.hy>s.y+.6&&hi(n,s.x,s.z,li)&&(e=ho(e,n.y-n.hy));return e}function Ud(s,t,e){let n=s.x,i=s.z,r=t.grid.at(s.x,s.z,.69,.69,t.nearby);for(let p of t.props)uo(p.x-s.x)<p.hx+.69&&uo(p.z-s.z)<p.hz+.69&&r.push(p);let o=Qw(s,r);s.stance=we(Bd(s.stance,(1.78+s.y-o)/.57)),s.height=1.78-s.stance*.57,e&&(s.x+=s.vx*e,s.z+=s.vz*e);let a=s.grounded?Kw:0,c=Bd(a,.065),l=s.y-.002,h=s.y+s.height-.002;for(let p=0;p<4;p++){let _=!1;for(let b of r)b.y-b.hy>=h||b.hy+b.y<=l||!hi(b,s.x,s.z,li)||Ei(b,s.x,s.z)<=s.y+(b.slope?c:a)+.002||Jw(s,b,p?0:e)&&(_=!0);if(!_)break;if(p===3&&e){for(let b of r)if(!(b.dynamic||b.y-b.hy>=h||!hi(b,s.x,s.z,li-1e-4))&&!(Ei(b,s.x,s.z)<=s.y+(b.slope?c:a)+.002)){s.x=n,s.z=i;break}}}if(!e)return;let u=s.vy-=e*17.8,d=-1e3,f=1e3,m="concrete";for(let p of r){if(!hi(p,s.x,s.z,li-1e-5))continue;let _=Ei(p,s.x,s.z);if(_>s.y+(p.slope?c:a)+.003){p.y-p.hy>s.y+1&&(f=ho(f,p.y-p.hy));continue}_>d&&(d=_,m=p.mat)}let y=s.y,g=s.grounded;s.y+=u*e,s.y+s.height>f&&f>y+1&&(s.y=f-s.height,s.vy=ho(0,s.vy)),s.grounded=u<=0&&d>=s.y-(g?.255:0)-.001||d>s.y+.001,s.grounded&&(s.y=d,s.vy=0,s.surface=m,!g&&u<-2.4&&(s.land=we((-u-1.75)*.15),t.emit({type:"land",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:m,speed:-u})),g&&(s.stepOffset=we(s.stepOffset+y-s.y,-.19,.23))),s.stepOffset=Zi(s.stepOffset,0,19,e),s.eye=we(1.6-.54*s.stance+s.stepOffset,.97,ho(s.height-.03,f-s.y-.06))}function m0(s,t,e,n){let i=we(t.pitch||0,-1.49,1.49);s.pitch=i,s.yaw=Number.isFinite(t.yaw)?t.yaw:0;let r=we(t.forward||0,-1,1),o=we(t.right||0,-1,1),a=t.sprint&&r>.2&&!t.crouch&&!t.aim&&!t.shoot&&!s.reload&&!s.inspect;s.sprint=Zi(s.sprint,a?1:0,8,n),s.stance=Zi(s.stance,t.crouch?1:0,13,n),s.aim=Zi(s.aim,t.aim&&!s.swap&&!s.inspect&&!s.reload?1:0,16,n);let l=(3.57+2.19*s.sprint)*(1-.48*s.stance)*(1-.36*s.aim)*(s.speedScale||1)/Bd(1,fh(r,o)),h=Yw(s.yaw),u=jw(s.yaw),d=s.x,f=s.z,m=s.grounded?r||o?12.6:16.8:1.9;s.vx=Zi(s.vx,(o*u-r*h)*l,m,n),s.vz=Zi(s.vz,(-o*h-r*u)*l,m,n),t.jump&&!s.jumpWas&&s.grounded&&s.stance<.6&&(s.vy=5.25,s.grounded=!1,e.emit({type:"jump",actor:s,x:s.x,y:s.y+.1,z:s.z,mat:s.surface})),s.jumpWas=!!t.jump,Ud(s,e,n),s.grounded&&(s.travel+=fh(s.x-d,s.z-f),s.travel>.98+s.sprint*.58-s.stance*.22&&(s.travel=0,e.emit({type:"step",actor:s,x:s.x,y:s.y+.06,z:s.z,mat:s.surface,speed:fh(s.vx,s.vz)})))}function g0(s,t){for(let e=0;e<s.length;e++){let n=s[e];if(!n.dead)for(let i=e+1;i<s.length;i++){let r=s[i];if(r.dead||uo(n.x-r.x)>.65||uo(n.z-r.z)>.65||n.y+n.height<=r.y||r.y+r.height<=n.y)continue;let o=n.x-r.x,a=n.z-r.z,c=fh(o,a);if(c>=2*li)continue;let l=.5*(2*li-c),h=c>0?o*l/c:l,u=c>0?a*l/c:0;n.x+=h,n.z+=u,r.x-=h,r.z-=u,Ud(n,t,0),Ud(r,t,0)}}}var{abs:ur,max:Da,min:ph,hypot:fC,round:x0,ceil:y0,floor:v0}=Math,Ai=.405,zd=(s,t)=>s*4096+t,tM=.392,_0=(s,t)=>Math.sqrt((s.x-t.x)**2+(s.z-t.z)**2+(s.y-t.y)**2*1.8),mh=class{constructor(t){let e=t.static,n=t.grid,i=[],r=[];this.columns=new Map,this.nodes=[],this.zones=[],this.serial=0;let o=1e5,a=-1e5,c=1e5,l=-1e5;for(let u of e)o=ph(o,u.x-u.hx),a=Da(a,u.x+u.hx),c=ph(c,u.z-u.hz),l=Da(l,u.z+u.hz);for(let u=y0(Da(-56,o)/Ai);u<=v0(ph(56,a)/Ai);u++)for(let d=y0(Da(-56,c)/Ai);d<=v0(ph(56,l)/Ai);d++){let f=u*Ai,m=d*Ai;r.length=0,n.at(f,m,.35,.35,i);for(let y of i)if(ur(y.x-f)<y.hx+.001&&ur(y.z-m)<y.hz+.001){let g=Ei(y,f,m);g>=-.1&&g<5&&!r.some(p=>ur(p-g)<.025)&&r.push(g)}for(let y of r){if(r.some(b=>b>y&&b<=y+.221))continue;let g=!0;for(let b of i)if(b.y-b.hy<y+1.78&&Ei(b,f,m)>y+.221&&hi(b,f,m,.349)){if(Ei(b,f,m)<=y+.341&&i.some(T=>T!==b&&Ei(T,f,m)>y+.08&&Ei(T,f,m)<y+.207&&hi(T,f,m,.344)))continue;g=!1;break}if(!g)continue;let p=zd(u,d);this.columns.has(p)||this.columns.set(p,[]);let _={x:f,z:m,y,i:u,j:d,edges:[],zone:-1,g:0,f:0,stamp:0,closed:0,slot:-1};this.nodes.push(_),this.columns.get(p).push(_)}}let h=(u,d,f)=>this.columns.get(zd(u.i+d,u.j+f))?.find(m=>ur(u.y-m.y)<=tM);for(let u of this.nodes)for(let[d,f]of[[-1,0],[0,-1],[1,0],[0,1],[1,1],[1,-1],[-1,1],[-1,-1]]){let m=h(u,d,f);m&&(d&&f&&(!h(u,d,0)||!h(u,0,f)||!h(m,-d,0)||!h(m,0,-f))||u.edges.push(m))}this.main=[];for(let u of this.nodes){if(u.zone>=0)continue;let d=this.zones.length,f=[u];this.zones.push(f),u.zone=d;for(let m=0;m<f.length;m++)for(let y of f[m].edges)y.zone<0&&(y.zone=d,f.push(y));f.length>this.main.length&&(this.main=f)}this.zone=this.main[0]?.zone??-1,this.heap=[]}nearest(t,e=9){let n=x0(t.x/Ai),i=x0(t.z/Ai),r,o=1/0;for(let a=0;a<=e;a++){for(let c=-a;c<=a;c++)for(let l=-a;l<=a;l++){if(Da(ur(c),ur(l))!==a)continue;let h=this.columns.get(zd(n+c,i+l));if(h){for(let u of h)if(u.zone===this.zone){let d=_0(u,t);d<o&&(r=u,o=d)}}}if(o<(a+.45)*Ai)return r}return r}up(t){let e=this.heap,n=t.slot;for(n<0&&(n=e.length);n>0;){let i=n-1>>1,r=e[i];if(r.f<=t.f)break;e[n]=r,r.slot=n,n=i}e[n]=t,t.slot=n}pop(){let t=this.heap,e=t[0],n=t.pop();if(t.length){let i=0;for(;;){let r=i*2+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=n.f))break;t[i]=t[r],t[i].slot=i,i=r}t[i]=n,n.slot=i}return e.slot=-1,e}path(t,e,n=null){let i=this.nearest(t),r=e?.edges?e:e&&this.nearest(e);if(!i||!r||i===r)return[];let o=++this.serial;for(this.heap.length=0,i.parent=null,i.stamp=o,i.slot=-1,i.g=0,i.f=0,this.up(i);this.heap.length;){let a=this.pop();if(a===r){let c=[];for(let l=a;l!==i;l=l.parent)c.push(l);return c.reverse()}a.closed=o;for(let c of a.edges){if(c.closed===o||c.zone!==this.zone)continue;let l=n&&(c.x-n.x)**2+(c.z-n.z)**2<.9?1.4:0,h=a.g+(c.x!==a.x&&c.z!==a.z?.573:Ai)+ur(c.y-a.y)*.2+l;c.stamp===o&&h>=c.g||(c.stamp!==o&&(c.slot=-1),c.stamp=o,c.parent=a,c.g=h,c.f=h+_0(c,r)*1.14,this.up(c))}}return[]}};var{abs:Od,min:kd,max:b0,hypot:dr,sin:fo,cos:po,atan2:gh,PI:gC}=Math,Vd=s=>gh(fo(s),po(s)),w0=[{kind:"Runner",speed:1.1,gap:5.5,aggression:.85},{kind:"Warden",speed:.89,gap:11,aggression:.4},{kind:"Rover",speed:1,gap:7.8,aggression:.62},{kind:"Relay",speed:1.04,gap:7.2,aggression:.5}];function M0(s,t){let e=t.random,n=w0[(s.id-1)%w0.length];s.personality=n.kind,s.speedScale=n.speed*(.93+.13*e()),s.ai={p:n,nextScan:t.time+.1+e()*.33,path:[],way:0,focus:null,memory:null,noise:null,noiseAt:-2,footAt:t.time+.9,anchor:{x:s.x,z:s.z},patience:t.time,evade:0,stuck:0,lane:e()>.5?-1:1,laneTime:0,jumpTime:0,nextError:0,errX:0,errY:0,respond:0,breakUntil:0,burst:0,stance:0,input:{slot:s.weapon,yaw:s.yaw,pitch:s.pitch}}}function S0(s,t){for(let e=1;e<s.actors.length;e++){let n=s.actors[e],i=n.ai;if(!i||n.dead||i.focus!==null||!s.hostile(n,t)||s.time-i.noiseAt<1.8)continue;let r=t.x-n.x,o=t.z-n.z,a=t.y-n.y,c=dr(r,o,a);if(c>17||c<.2)continue;let l=s.ray(n.x,n.y+1.31,n.z,r/c,a/c,o/c,c)>.95*c;if(!l&&c>7)continue;let h=l?1.8:4;i.noise={x:t.x+(s.random()-.5)*h,y:t.y,z:t.z+(s.random()-.5)*h},i.noiseAt=s.time,i.reactToNoise=s.time+.23+s.random()*.37}}function eM(s,t,e){let n=s.options,i=n.difficulty-1,r=s.random,o=s.time,a=s.player,c=(t.x-a.x)**2+(t.z-a.z)**2>24**2;e.nextScan=o+(.169-.015*i+r()*.052)*(c?1.35:1);let l=1/0,h=null,u=fo(t.yaw),d=po(t.yaw),f=t.y+t.eye;for(let m of s.actors){if(m.dead||m.protection>.16||!s.hostile(t,m))continue;let y=m.x-t.x,g=m.z-t.z,p=dr(y,g);if(p>32||p<.05)continue;let _=(-u*y-d*g)/p,b=p<1.3?-.5:.51-i*.057;if(_<b)continue;let T=p*(m.id===e.focus?.57:1)+(1-_)*2;if(T>=l)continue;let E=m.y+m.height*.665;for(let x=0;x<2;x++){x&&(E=m.y+m.height*.91);let v=E-f,M=dr(p,v);if(s.ray(t.x,f,t.z,y/M,v/M,g/M,M)>=M-.055){h={x:m.x,y:m.y,z:m.z,at:E,vx:m.vx,vz:m.vz,id:m.id,seen:o},l=T;break}}}h?(e.focus!==h.id&&(e.respond=o+[.88,.62,.395,.265,.164][i]*(.86+.42*r())*n.reaction,e.nextError=0,e.breakUntil=0,e.burst=0),e.memory=h,e.focus=h.id,e.noise=null):e.focus!==null&&(e.focus=null,e.patience=o,e.path.length=0,e.way=0)}function nM(s,t,e){let n=s.time,i=s.random,r=s.nav,o=e.memory&&n-e.memory.seen<3.1,a=e.noise&&n-e.noiseAt<3.3&&n>e.reactToNoise;if(a&&!o&&!e.pursuing&&(e.patience=n,e.path.length=0),e.way>=e.path.length||n>e.patience){let c;if(e.pursuing=!1,o||a)c=o?e.memory:e.noise,e.memory=null,e.noise=null,e.pursuing=!0;else{for(let l=0;l<14;l++){let h=s.map.targets?.length&&i()<.36?s.map.targets:r.main,u=h[Math.floor(i()*h.length)];if(!u)break;let d=dr(u.x-t.x,u.z-t.z);if(d>4&&d<15+e.p.aggression*17){c=u;break}}c?.radius&&(c={x:c.x,y:c.y-1.2,z:c.z}),c||(c=r.main[Math.floor(i()*r.main.length)])}e.path=r.path(t,c,e.avoid),e.way=0,e.avoid=null,e.patience=n+(e.pursuing?4.4:6+i()*4)}for(;e.way<e.path.length;e.way++){let c=e.path[e.way];if((t.x-c.x)**2+(t.z-c.z)**2>.095)break}return e.path[e.way]}function T0(s,t,e){let n=t.ai,i=s.time,r=n.input,o=s.random,a=s.options,c=a.difficulty-1;i>=n.nextScan&&eM(s,t,n),r.jump=!1,r.shoot=!1,r.aim=!1,r.crouch=!1,r.sprint=!1,r.reload=!1;let l=0,h=0,u=0,d=t.yaw,f=0;if(i>n.laneTime&&(n.laneTime=i+.82+1.12*o(),n.lane*=-1,n.stance=o()>.87?1:0),n.focus!==null){let p=n.memory,_=kd(i-p.seen,.18),b=p.x-t.x+_*p.vx*.71,T=p.z-t.z+_*p.vz*.71,E=b0(.1,dr(b,T));if(d=gh(-b,-T),f=gh(p.at-t.y-t.eye,E),i>n.nextError){let x=[.177,.123,.075,.05,.028][c]/a.accuracy*(1+kd(E/24,1)*.11);n.errX=(o()-.5)*2*x,n.errY=(o()-.5)*1.66*x,n.nextError=i+.091+o()*.17}if(d+=n.errX,f+=n.errY,i>=n.respond){i>n.breakUntil&&i>n.burst&&(n.burst=i+.36+o()*.45+.045*c,n.breakUntil=n.burst+.18+(.54-.094*c)*o());let x=Vd(d-t.yaw);r.shoot=i<n.burst&&Od(x)<.17&&Od(t.pitch-f)<.18,r.aim=E>7,r.crouch=!!n.stance&&E>7;let v=n.lane*(.46+.04*c),M=we((E-n.p.gap)*.18,-.62,1);l=(b*M-T*v)/E,h=(T*M+b*v)/E,u=kd(1,dr(l,h))}}else{let p=nM(s,t,n);if(p){let _=n.path[Math.min(n.way+1,n.path.length-1)];l=p.x-t.x,h=p.z-t.z,d=gh(t.x-_.x,t.z-_.z),f=we((_.y-t.y)*.28,-.22,.22),u=.91,r.sprint=n.p.aggression>.58&&Od(Vd(d-t.yaw))<.38&&n.path.length-n.way>5}t.ammo<s.weapons[t.weapon].capacity*.47&&!t.reload&&(r.reload=!0)}if(i>=n.footAt){let p=(t.x-n.anchor.x)**2+(t.z-n.anchor.z)**2<.102&&u>.25;if(n.footAt=i+.87,n.anchor.x=t.x,n.anchor.z=t.z,p){n.stuck++,n.lane*=-1;let _=n.path[n.way];_&&(n.avoid={x:_.x,z:_.z}),n.evade=i+.42,n.path.length=0,n.patience=i,n.stuck>=2&&t.grounded&&(n.jumpTime=i+.03)}else n.stuck=0}i<n.evade&&(l=po(t.yaw)*n.lane+fo(t.yaw)*.64,h=-fo(t.yaw)*n.lane+po(t.yaw)*.64,u=.93),r.jump=n.jumpTime>i;let m=Vd(d-t.yaw),y=(4.2+.57*c)*e;r.yaw=t.yaw+we(m*(1-Math.exp(-(n.focus!==null?12+2.2*c:9)*e)),-y,y),r.pitch=Zi(t.pitch,f,12,e);let g=u/b0(.05,dr(l,h));return r.forward=-(fo(r.yaw)*l+po(r.yaw)*h)*g,r.right=(po(r.yaw)*l-fo(r.yaw)*h)*g,r}var{abs:MC,min:mo,max:je,sin:xh,cos:Hd,hypot:Gd,sqrt:R0,floor:E0}=Math,iM=["Kite","Pacer","Silt","Forge","Proxy","Talon","Echo","Soma","Vale","Rivet","Arrow","Circuit"],go=[{name:"Vela 9",capacity:12,damage:34,period:.235,charge:1.36,spread:.006,impulse:11},{name:"Kestrel",capacity:32,damage:15,period:.078,charge:1.67,spread:.016,impulse:7},{name:"Axis C",capacity:24,damage:22,period:.128,charge:1.84,spread:.008,impulse:10},{name:"Meridian",capacity:15,damage:39,period:.249,charge:2.13,spread:.003,impulse:16}],A0=s=>we((s>4?s/100:s)||1,.5,1.5);function sM(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function rM(s){return{mode:["ffa","team","target"].includes(s.mode)?s.mode:"ffa",bots:[2,4,6,8,12].includes(+s.bots)?+s.bots:6,difficulty:we(Math.round(s.difficulty||3),1,5),duration:we(+s.duration||180,1,3600),limit:we(Math.floor(+s.limit||20),1,5e3),respawn:we(+s.respawn||3,.3,30),physics:we(Math.floor(s.physics??2),0,3),accuracy:A0(s.accuracy),reaction:A0(s.reaction)}}function C0(s,t){return{id:s,team:t,name:s===0?"You":iM[s-1],score:0,kills:0,deaths:0,shots:0,hits:0,dead:!0,respawn:0,weapon:s===0?2:[1,2,0,3,2][(s-1)%5],streak:0,maxStreak:0,chargeCount:0,speedScale:1}}function oM(s,t){s.kick=je(0,s.kick-t/.14),s.land=je(0,s.land-t/.24),s.hurt=je(0,s.hurt-t/.34),s.shieldHit=je(0,s.shieldHit-t/.42),s.protection=je(0,s.protection-t),s.cooldown-=t,s.age+=t,s.since+=t,s.since>4.2&&(s.shield=mo(50,s.shield+t*17))}function qd(s,t,e,n,i,r,o){let a=-(s*n+t*i+e*r),c=o*o-s*s-t*t-e*e+a*a;return c<0||a<0?1/0:je(.01,a-R0(c))}function aM(s,t,e,n,i,r,o){let c=s-o.x,l=e-o.z,h=t-o.y,u=n*n+r*r,d=c*n+l*r,f=c*c+l*l-.326*.326;if(u>1e-4&&d*d-u*f>=0){let m=(-d-R0(d*d-u*f))/u;if(m>0&&h+m*i>=.326&&h+m*i<=o.height-.326)return m}return mo(qd(c,h-.326,l,n,i,r,.326),qd(c,h-o.height+.326,l,n,i,r,.326))}var Wd=new WeakMap,Na=class{constructor(t,e={},n=()=>{}){if(this.map=t,this.options=rM(e),this.weapons=go,this.emit=n,this.random=sM(e.seed??E0(Math.random()*4294967295)),this.time=0,this.ended=!1,this.result=null,this.scores=[0,0],this.combo=1,this.comboUntil=0,this.space=new dh(t,this.options.physics,n),this.props=this.space.props,Wd.has(t)||Wd.set(t,new mh(this.space)),this.nav=Wd.get(t),this.actors=[],this.player=C0(0,0),this.leader=this.player,this.actors.push(this.player),this.targets=[],this.team=this.options.mode==="team",this.challenge=this.options.mode==="target",this.spawn(this.player,!0),this.challenge)this.setupTargets();else for(let i=1;i<=this.options.bots;i++){let r=C0(i,this.team&&i%2===0?0:1);this.actors.push(r),this.spawn(r,!0)}}ray(t,e,n,i,r,o,a=120){return this.space.cast(t,e,n,i,r,o,a).distance}hostile(t,e){return t!==e&&(!this.team||t.team!==e.team)}spawn(t,e=!1){let n=this.map.spawns[0];if(t.id||!e){let c=-1/0;for(let l of this.map.spawns){let h=26,u=0;for(let f of this.actors){if(t===f||f.dead)continue;let m=f.x-l.x,y=f.z-l.z,g=f.y-l.y,p=Gd(m,g,y);if(p<1.55&&(u+=1e3),!this.hostile(t,f)){p<4&&(u+=4);continue}h=mo(h,p),!e&&p>.1&&p<20&&this.ray(l.x,l.y+1.41,l.z,m/p,g/p,y/p,p)>=p-.1&&(u+=3)}for(let f of this.props)f.y-f.hy<l.y+1.78&&f.y+f.hy>l.y+.01&&hi(f,l.x,l.z,.36)&&(u+=50);let d=h-u+this.random()*2;d>c&&(n=l,c=d)}if(!n||c<-38)for(let l=0;l<160;l++){let h=this.nav.main[E0(this.random()*this.nav.main.length)];if(!h)break;if(!this.actors.some(u=>t!==u&&!u.dead&&Gd(h.x-u.x,h.z-u.z)<3)&&!this.props.some(u=>hi(u,h.x,h.z,.4))){n=h;break}}}let{x:i,y:r,z:o}=n,a=go.map(c=>c.capacity);Object.assign(t,{x:i,y:r,z:o,yaw:n.yaw??Math.atan2(i,o),pitch:0,vx:0,vy:0,vz:0,grounded:!0,jumpWas:!1,stance:0,aim:0,sprint:0,eye:1.6,height:1.78,hp:100,shield:50,shieldHit:0,protection:e?1.15:1.8,hurt:0,dead:!1,deathAge:0,respawn:0,reload:0,inspect:0,swap:0,kick:0,land:0,travel:0,surface:"concrete",stepOffset:0,since:0,age:0,charges:a,ammo:a[t.weapon],cooldown:0,reloadAlt:!1,heldReload:!1,heldInspect:!1}),t.id&&M0(t,this),e||this.event(t,"spawn")}setupTargets(){let t=this.map.targets?.length?this.map.targets:this.map.spawns;for(let e=0;e<t.length;e++){let n=t[e],i=n.x,r=n.y+(this.map.targets?.length?0:1.6),o=n.z,a=n.radius||.35,c=e%2,l=1-c,h=je(0,mo(1.4,this.ray(i,r,o,c,0,l,2)-a-.12,this.ray(i,r,o,-c,0,-l,2)-a-.12));this.targets.push({id:e,x:i,y:r,z:o,bx:i,by:r,bz:o,phase:this.random()*6.28,period:1.25+this.random()*.9,amp:e%4===0?0:h,dx:c,dz:l,radius:a,bonus:e%5===2,active:!0,delay:0})}}targetsStep(t){let e=.56+this.options.difficulty*.147;for(let n of this.targets){n.active||(n.delay=je(0,n.delay-t),n.delay||(n.active=!0));let i=n.amp*xh(this.time*n.period*e+n.phase);n.x=n.bx+n.dx*i,n.z=n.bz+n.dz*i,n.y=n.by+.105*xh(this.time*2.7+n.phase)}this.time>this.comboUntil&&(this.combo=1)}event(t,e,n={}){this.emit({type:e,actor:t,x:t.x,y:t.y+t.eye-.14,z:t.z,weapon:t.weapon,...n})}equipment(t,e,n){let i=go[t.weapon],r=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<4?e.slot:t.weapon;if(r!==t.weapon&&!t.swap&&(t.swap=.001,t.requested=r,t.inspect=t.reload=0,this.event(t,"swap",{to:r})),t.swap){let o=t.swap;t.swap+=n/.56,o<.5&&t.swap>=.5&&(t.weapon=t.requested,t.ammo=t.charges[t.weapon]),t.swap>=1&&(t.swap=0);return}if(t.reload){t.reload+=n/(i.charge*(t.reloadAlt?1.04:1)),t.reload>=1&&(t.reload=0,t.ammo=t.charges[t.weapon]=i.capacity);return}if(e.reload&&!t.heldReload&&t.ammo<i.capacity||!t.ammo&&t.cooldown<=0){t.reload=.001,t.inspect=0,t.reloadAlt=!!(t.chargeCount++%2),this.event(t,"reload",{alt:t.reloadAlt});return}e.inspect&&!t.heldInspect&&!e.shoot&&!t.inspect&&(t.inspect=.001,this.event(t,"inspect")),t.inspect&&(t.inspect+=n/1.9,(e.shoot||e.sprint||e.aim||t.inspect>=1)&&(t.inspect=0)),e.shoot&&t.cooldown<=0&&t.ammo>0&&!t.inspect&&t.sprint<.62&&(t.protection=0,t.cooldown=je(0,t.cooldown+n)+i.period-n,t.kick=1,t.shots++,t.charges[t.weapon]=--t.ammo,this.fire(t,i))}fire(t,e){let{x:n,z:i}=t,r=t.y+t.eye,o=e.spread*(t.grounded?1:2.45)*(1-.86*t.aim)*(1-.34*t.stance)*(.33+.15*Gd(t.vx,t.vz)),a=t.yaw+(this.random()-.5)*2*o,c=t.pitch+(this.random()-.5)*2*o,l=-xh(a)*Hd(c),h=xh(c),u=-Hd(a)*Hd(c),{distance:d,box:f,nx:m,ny:y,nz:g}=this.space.cast(n,r,i,l,h,u),p=d,_=null;if(this.challenge)for(let x of this.targets){if(!x.active)continue;let v=qd(n-x.x,r-x.y,i-x.z,l,h,u,x.radius);v<p&&(p=v,_=x)}else for(let x of this.actors){if(x===t||x.dead)continue;let v=aM(n,r,i,l,h,u,x);v<p&&(p=v,_=x)}let b={x:n+l*p,y:r+h*p,z:i+u*p};if(this.event(t,"shot",{x:n,y:r,z:i,dx:l,dy:h,dz:u,distance:p}),this.challenge||S0(this,t),!_){f&&(this.space.impact(f,b.x,b.y,b.z,l,h,u,e.impulse),this.event(t,"impact",{...b,nx:m,ny:y,nz:g,mat:f.mat,prop:!!f.dynamic,glass:!!f.breakable,surface:f}));return}if(this.challenge){t.hits++,_.active=!1,_.delay=2.2+this.random()*1.6;let x=this.combo,v=x*(_.bonus?2:1);this.combo=mo(5,this.combo+1),this.comboUntil=this.time+2.7,t.score+=v,this.event(t,"target",{...b,points:v,combo:x,bonus:_.bonus,target:_});return}if(!this.hostile(t,_)||_.protection>0)return;t.hits++;let T=_.shield,E=mo(e.damage,T+_.hp);_.shield=je(0,T-E),_.hp=je(0,_.hp-je(0,E-T)),_.since=0,_.hurt=1,T&&(_.shieldHit=1),this.event(t,"hit",{...b,victim:_,damage:E,shield:T>0,broke:T>0&&!_.shield}),_.hp||(_.dead=!0,_.deaths++,_.streak=0,_.deathAge=0,_.respawn=this.options.respawn,_.reload=_.inspect=_.swap=0,_.vx=_.vz=0,t.kills++,t.score++,t.streak++,t.maxStreak=je(t.streak,t.maxStreak),this.scores[t.team]++,t.score>this.leader.score&&(this.leader=t),this.event(t,"kill",{...b,victim:_}))}finish(){let t=!1,e,n,i=this.player;if(this.challenge)t=i.score>=this.options.limit,e=t?"Challenge complete":"Time expired",n=i.score+" / "+this.options.limit+" points";else if(this.team){let[r,o]=this.scores;t=r>o,e=r===o?"Draw":t?"Team victory":"Team defeat",n=r+" \u2013 "+o}else{let r=this.actors.filter(o=>o.score===this.leader.score).length>1;t=!r&&this.leader===i,e=r?"Draw":t?"Victory":"Defeat",n=r?"Tied on "+this.leader.score:this.leader.name+" \xB7 "+this.leader.score+" points"}this.result={won:t,title:e,reason:n},this.ended=!0,this.emit({type:"end",result:this.result,x:i.x,y:i.y,z:i.z})}step(t,e={}){if(this.ended||t<=0)return;this.time+=t;let n=this.options.limit;this.challenge&&this.targetsStep(t),this.space.run(t,this.options.physics);for(let r of this.actors){if(r.dead){r.hurt=je(0,r.hurt-t/.34),r.shieldHit=je(0,r.shieldHit-t/.42),r.deathAge+=t,r.respawn=je(0,r.respawn-t),r.respawn||this.spawn(r);continue}oM(r,t);let o=r.id?T0(this,r,t):e;m0(r,o,this.space,t),this.equipment(r,o,t),r.heldReload=!!o.reload,r.heldInspect=!!o.inspect,(!Number.isFinite(r.x+r.y+r.z)||r.y<-8)&&this.spawn(r)}g0(this.actors,this.space),((this.team?je(...this.scores):this.leader.score)>=n||this.time>=this.options.duration-1e-7)&&this.finish()}dispose(){this.space.dispose()}};var Ba=new H;function Yn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ba.copy(t),Ba[n]=0,Ba.normalize();let l=.5*o/(o+a),h=1-Ba.angleTo(s)/c;return Math.sign(Ba[e])===1?h*l:a/(o+a)+l+l*(1-h)}var yh=class s extends xi{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new H,g=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:y.set(1,0,0),f[_+0]=Yn(y,l,"z","y",r,n),f[_+1]=1-Yn(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[_+0]=1-Yn(y,l,"z","y",r,n),f[_+1]=1-Yn(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[_+0]=1-Yn(y,l,"x","z",r,t),f[_+1]=Yn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[_+0]=1-Yn(y,l,"x","z",r,t),f[_+1]=1-Yn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[_+0]=1-Yn(y,l,"x","y",r,t),f[_+1]=1-Yn(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[_+0]=Yn(y,l,"x","y",r,t),f[_+1]=1-Yn(y,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var pe=(s=0,t=0,e=0)=>new H(s,t,e),Zd=pe(0,1,0),{abs:$i,min:pr,max:Zn,sin:te,cos:Ce,sqrt:$d,PI:$n}=Math,Ki=$n*2,Kt=$n/2,ys=s=>Zn(0,pr(1,s)),Ze=(s,t,e)=>s+(t-s)*e,xo=s=>ys(s)**2*(3-2*ys(s)),Kn=(s,t,e,n)=>Ze(s,t,1-Math.exp(-e*n)),Ji=(s,t,e,n,i)=>xo((s-t)/(e-t))*(1-xo((s-n)/(i-n))),fr=new Wt;function cM(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}var Ne=512;function Xd(s,t=!1){let e=new zs(s,Ne,Ne,fn);return e.wrapS=e.wrapT=gi,e.anisotropy=4,e.generateMipmaps=!0,e.magFilter=cn,e.minFilter=Wn,t&&(e.colorSpace=ge),e.needsUpdate=!0,e}function Yd(s){let t=s==="alloy",e=s==="wood",n=(u,d)=>(u&511)+((d&511)<<9),i=new Uint8ClampedArray(Ne*Ne*4),r=new Float32Array(Ne*Ne),o=new Uint8ClampedArray(Ne*Ne*4),a=cM(t?8246:e?7417:2246),c=new Float32Array(Ne*Ne);for(let u=0;u<c.length;u++)c[u]=a()-.5;let l=(u,d,f)=>{let m=Math.floor(u/f)*f,y=Math.floor(d/f)*f,g=(u-m)/f,p=(d-y)/f;return Ze(Ze(c[n(m,y)],c[n(m+f,y)],g),Ze(c[n(m,y+f)],c[n(m+f,y+f)],g),p)};for(let u=0;u<Ne;u++)for(let d=0;d<Ne;d++){let f=n(u,d),m=c[f],y=l(u,d,32)*.67+l(u,d,8)*.33,g,p,_;if(t){let b=l(6*u,d,16);g=.08*m+.01*b,p=216+m*13+y*16+b*6,_=138+72*y+60*m+12*b}else if(e){let b=l(u,d,128)*18+l(u,d,64)*6+y*2,T=te(Ki*51*u/Ne+b)+.42*te(Ki*28*u/Ne+b*1.1);g=.068*T+m*.14,p=199+T*18+m*25+y*35,_=178+T*13+m*24}else{let b=te(Kt*u+.6*m),T=Ce(Kt*d-.5*m),E=Ce((u-d)*$n/4)>0?b:T;g=.45*E+.29*m+.11*y,p=199+28*E+m*49+y*34,_=220+30*E+m*15}r[f]=g,i[4*f]=p,i[4*f+1]=p,i[4*f+2]=p,i[4*f+3]=255,o[4*f+3]=_}if(t)for(let u=0;u<105;u++){let d=a()*Ne,f=a()*Ne,m=2+a()**2*101,y=a()*Ki,g=Ce(y),p=te(y);for(let _=0;_<m;_++){let T=function(x){return .5*te(x*.3)},b=n(Math.round(d+g*_),Math.round(f+p*_+T(_)));if(a()<.11)continue;r[b]-=.16;let E=a()*50;i[4*b]+=E,i[4*b+1]+=E,i[4*b+2]+=E,o[4*b+3]-=24}}let h=new Uint8ClampedArray(Ne*Ne*4);for(let u=0;u<Ne;u++)for(let d=0;d<Ne;d++){let f=n(u,d),m=r[n(u-1,d)]-r[n(u+1,d)],y=r[n(u,d-1)]-r[n(u,d+1)],g=127/$d(m*m+y*y+1);h[4*f]=h[4*f+2]=h[4*f+3]=255,h[4*f+1]=o[4*f+3],o[4*f]=128+g*m,o[4*f+1]=128+g*y,o[4*f+2]=128+g,o[4*f+3]=255}return{map:Xd(new Uint8Array(i.buffer),!0),roughnessMap:Xd(new Uint8Array(h.buffer)),normalMap:Xd(new Uint8Array(o.buffer))}}function P0(){let s=Yd("fabric"),t=Yd("alloy"),e=Yd("wood"),n=(r,o,a,c)=>new hn({vertexColors:!0,roughness:o,metalness:a,normalScale:new Dt(c,c),...r});return{cloth:n(s,1.05,.018,.67),leather:n(s,.93,.045,.28),metal:n(t,.82,.72,.4),poly:n(t,1.36,.15,.68),glass:new hn({vertexColors:!0,metalness:.47,roughness:.15,envMapIntensity:1.55}),wood:n(e,.97,.035,.42),lit:new Pn({vertexColors:!0,toneMapped:!1}),coating:new hn({vertexColors:!0,roughness:.16,metalness:.63,transparent:!0,opacity:.115,depthWrite:!1}),marker:new hn({color:16777215,roughness:.75,metalness:.05}),paint:new hn({vertexColors:!0,roughness:.63,metalness:.25})}}function I0(s,t){return Math.sign(s)*Math.pow($i(s),t)}var Fe=pe(),jn=pe(),lM=new Ge,jd=new tn;function hM(){return{p:[],n:[],u:[],c:[],i:[],s:[]}}var uM={cloth:.17,leather:.21,poly:.31,wood:.26,metal:.22,glass:.3},ui=class{constructor(t=!1,e=!1){this.pool={},this.simple=t,this.skin=e,this.joint=0}section(t){return this.joint=t,this}push(t,e,n,i,r,o,a=0,c=0,l=0,h=1){var E;let u=this.simple&&e!=="marker"&&e!=="glass"?this.skin?"cloth":"paint":e,d=(E=this.pool)[u]??(E[u]=hM()),f=d.p.length/3,m=1/(uM[e]||.22),{position:y,normal:g}=t.attributes,p=t.index?.array,_=t.attributes.uv,b=t.userData.grey,T=a||c||l;T&&jd.setFromEuler(lM.set(a,c,l)),fr.setHex(n);for(let x=0;x<y.count;x++){Fe.fromBufferAttribute(y,x),jn.fromBufferAttribute(g,x);let v,M;if(t.userData.scale)v=_.getX(x)*m,M=_.getY(x)*m;else{let S=$i(jn.x),A=$i(jn.y),I=$i(jn.z);S>=Zn(A,I)?(v=Fe.y*m,M=Fe.z*m):A>I?(v=Fe.x*m,M=Fe.z*m):(v=Fe.x*m,M=Fe.y*m)}T&&(Fe.applyQuaternion(jd),jn.applyQuaternion(jd));let w=h*(b?b[x]:1);if(e==="metal"&&!this.simple){let A=ys((.99-Zn($i(jn.x),$i(jn.y),$i(jn.z)))*4)*(.018+.021*te(Fe.z*251+Fe.x*250+Fe.y*71));d.c.push(fr.r*w+A,fr.g*w+A,fr.b*w+A)}else d.c.push(fr.r*w,fr.g*w,fr.b*w);d.p.push(Fe.x+i,Fe.y+r,Fe.z+o),d.n.push(jn.x,jn.y,jn.z),d.u.push(v+i*.7,M+o*.5),this.skin&&d.s.push(this.joint,0,0,0)}if(p)for(let x=0;x<p.length;x++)d.i.push(f+p[x]);else for(let x=0;x<y.count;x++)d.i.push(f+x);t.dispose()}box(t,e,n,i,r,o,a,c,l=0,h=0,u=0,d=0){let f=this.fitted&&pr(o,a,c)>.029?.006:l&&!this.simple?l:0,m=f?new yh(o,a,c,1,f):new xi(o,a,c);this.push(m,t,e,n,i,r,h,u,d)}oval(t,e,n,i,r,o,a,c,l=0,h=0,u=0,d=12){this.simple&&(d=this.fitted?10:8);let f=new Hs(1,d,Zn(4,d>>1)).scale(o*.5,a*.5,c*.5);this.push(f,t,e,n,i,r,l,h,u)}cyl(t,e,n,i,r,o,a,c=0,l=0,h=0,u=16,d=o){let f=this.simple?pr(u,8):u,m=new Jo(o,d,a,f);for(let y=0;y<2*f+2;y++){let g=m.attributes.uv;g.setXY(y,g.getX(y)*Ki*o,g.getY(y)*a)}for(let y=2*f+2;y<m.attributes.position.count;y++){let g=m.attributes.position;m.attributes.uv.setXY(y,g.getX(y),g.getZ(y))}m.userData.scale=!0,this.push(m,t,e,n,i,r,c,l,h)}loft(t,e,n,i=1,r=16,o=!1,a=0){this.simple&&(r=pr(r,this.fitted?12:10));let c=this.fitted&&a>0;if(c){let _=[];n.forEach((b,T)=>{if(_.push(b),T===n.length-1)return;let E=n[T+1],x=Math.ceil((E[0]-b[0])/.019);for(let v=1;v<x;v++)_.push([0,1,2,3,4,5].map(M=>Ze(b[M]??+(M===5),E[M]??+(M===5),v/x)))}),n=_}let l=[],h=[],u=[],d=[],f=n.reduce((_,b)=>_+b[1]+b[2],0)/n.length*.25,m=0,y=o?1:0;for(let[_,[b,T,E,x=0,v=0,M=1]]of n.entries()){for(let w=0;w<=r;w++){let S=Ki*(w%r)/r,A=c?te(3.3*Ce(S)+b*148+1.6*te(S*2+b*51)):0,I=1+a*(.44*te(S*3+_*2)+.33*Ce(S*5+_*.6)+.66*A),C=T*I0(Ce(S),i)*I*.5,B=E*I0(te(S),i)*I*.5;if(y?l.push(C+x,v-B,b):l.push(C+x,b,v+B),u.push(M*(1+.02*te(S+_)+.16*A)),h.push(Ki*f*w/r,b),_&&w){let N=m+w;d.push(N-r-2,N-1,N,N-r-2,N,N-r-1)}}m+=r+1}for(let _ of[0,n.length-1]){let b=l.length/3;for(let T=0;T<r;T++){let E=3*(_*(r+1)+T);l.push(l[E],l[E+1],l[E+2]),u.push(n[_][5]??1),h.push(l[E],l[E+(y?1:2)]),T>1&&(_?d.push(b,b+T,b+T-1):d.push(b,b+T-1,b+T))}}let g=new We;g.setAttribute("position",new re(l,3)),g.setAttribute("uv",new re(h,2)),g.userData={scale:!0,grey:u},g.setIndex(d),g.computeVertexNormals();let p=g.attributes.normal;for(let _=0;_<n.length;_++){let b=_*(r+1),T=b+r;Fe.fromBufferAttribute(p,b).add(jn.fromBufferAttribute(p,T)).normalize(),p.setXYZ(b,Fe.x,Fe.y,Fe.z),p.setXYZ(T,Fe.x,Fe.y,Fe.z)}this.push(g,t,e,0,0,0)}tube(t,e,n,i,r=6,o=1){let a=new hs(n.map(u=>pe(...u)),!1,"centripetal"),c=new na(a,Zn(2,(n.length-1)*o),i,r,!1),l=c.attributes.uv,h=a.getLength();for(let u=0;u<l.count;u++)l.setXY(u,l.getX(u)*h,l.getY(u)*Ki*i);c.userData.scale=!0,this.push(c,t,e,0,0,0)}geo(){let t={};for(let[e,n]of Object.entries(this.pool)){let i=t[e]=new We;for(let[r,o,a]of[["position",n.p,3],["normal",n.n,3],["uv",n.u,2],["color",n.c,3]])i.setAttribute(r,new re(o,a));if(this.skin){i.setAttribute("skinIndex",new Us(n.s,4));let r=new Float32Array(n.s.length);for(let o=0;o<r.length;o+=4)r[o]=1;i.setAttribute("skinWeight",new Qe(r,4))}i.setIndex(n.i),i.computeBoundingSphere()}return t}};function Ci(s,t,e=!1){let n=new Le;for(let[i,r]of Object.entries(s)){let o=new Ee(r,t[i]);e?o.layers.set(1):o.castShadow=o.receiveShadow=!0,n.add(o)}return n}var Qn=[{name:"VELA / 09",body:6646379,trim:10132888,long:.184,sight:.125,core:.078,hand:-.049,tag:16232756,cap:3157545},{name:"KESTREL",body:6778973,trim:8686454,long:.344,sight:.152,core:.068,hand:-.177,tag:8509157,cap:3422774},{name:"AXIS // C",body:8615518,trim:11640967,long:.522,sight:.163,core:.072,hand:-.259,tag:16757341,cap:4079160},{name:"MERIDIAN",body:6709077,trim:8476220,long:.611,sight:.126,core:.066,hand:-.302,tag:16750682,cap:5062710}],de=2632493,he=1316890,Ri=7894638,Tn=5198933,D0=3487544,Jn=[-1,1];function N0(){if(typeof document>"u")return null;let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d"),e=[...Qn.map(o=>o.name),"RF / SERIES 07","R  A  W  F  R  A  M  E","INDEX  05      \u25C7      REV. 2","ION // 33"];for(let o=0;o<8;o++)t.save(),t.translate(0,o*128),t.fillStyle="#f3f1d9",t.font="900 italic 86px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e[o],512,66,924),t.fillRect(14,20,9,88),t.fillRect(25,20,12,88),t.fillRect(987,20,16,88),t.restore();let n=t.getImageData(0,0,1024,1024),i=91;for(let o=3;o<n.data.length;o+=4){i=i*1664525+1013904223>>>0;let a=i>>10&255;n.data[o]&&a<90&&(n.data[o]=a*2)}t.putImageData(n,0,0);let r=new oi(s);return r.anisotropy=4,r.colorSpace=ge,new hn({map:r,roughness:.61,metalness:.16,vertexColors:!0,alphaTest:.25})}function yo(s,t,e,n,i,r,o,a=0,c=10986903){if(s.simple||typeof document>"u")return;let l=new Ln(r,o),h=l.attributes.uv;for(let u=0;u<4;u++)h.setXY(u,(h.getX(u)-e*.7)*.22,((7-t+h.getY(u))/8-i*.5)*.22);l.userData.scale=!0,s.push(l,"print",c,e,n,i,0,a,0)}function Ua(s,t,e,n,i,r=.0042){s.simple||(s.cyl("metal",he,t,e,n,r*1.28,.0018,0,0,Kt,12),s.cyl("metal",Ri,t+i*.0011,e,n,r,.0019,0,0,Kt,10),s.cyl("poly",de,t+i*.002,e,n,r*.54,9e-4,0,0,Kt,6))}function Sn(s,t,e,n,i,r,o,a=0,c=.006,l="metal"){let h=n-e,u=Math.min(c,h*.28);s.loft(l,t,[[e,i*.84,r*.87,a,o,.77],[e+u,i,r,a,o,1.12],[n-u,i,r,a,o],[n,i*.84,r*.88,a,o,.84]],.36,16,!0)}function dM(s,t){let e=Qn[t],n=e.long,i=e.core+(t===3?.01:0),r=[.024,.032,.025,.022][t];s.cyl("metal",Tn,0,i,-n+.071,r*.55,.116,Kt,0,0,18),s.cyl("poly",he,0,i,-n+.023,r,.042,Kt);for(let o=0;o<3;o++)s.cyl("metal",o===1?Ri:de,0,i,-n+.002+o*.015,r*1.056,.005,Kt,0,0,18);if(s.cyl("metal",he,0,i,-n,r*.72,.0025,Kt),s.cyl("lit",e.tag,0,i,-n-.001,r*.49,.0015,Kt),s.cyl("metal",de,0,i,-n-.002,r*.37,.001,Kt),!s.simple)for(let o=0;o<10;o++){let a=o*Ki/10;s.box("metal",Tn,(r+3e-4)*te(a),i+(r+3e-4)*Ce(a),-n+.023,.004,.002,.01,0,0,0,-a)}}function fM(s,t){let e=Qn[t],n=e.sight;if(t===0||t===3){let i=t===0?.034:.069,r=t===0?-.135:-.442;Sn(s,de,i-.019,i,.048,.009,n-.011);for(let o of Jn)s.box("metal",de,o*.014,n-.002,i-.008,.014,.018,.016,.0018),s.simple||s.cyl("lit",14801828,o*.012,n,i,.002,.0018,Kt,0,0,10);if(s.box("metal",de,0,n-.011,r,.008,.029,.013,.002),s.box("lit",e.tag,0,n,r+.0065,.004,.005,.001),t===3){s.cyl("metal",de,0,.081,r,.026,.024,Kt);for(let o of Jn)s.box("metal",he,o*.022,.102,r,.008,.054,.016,.001,0,0,-o*.14)}}else{let i=t===1?-.022:-.054,r=t===1?.03:.033,o=t===1?.022:.026;s.box("metal",he,0,n-o-.011,i,.081,.021,.062,.003),s.box("poly",de,0,n-o-.007,i,.09,.015,.049,.003);for(let a of Jn)s.box("metal",Tn,a*(r+.002),n-.004,i,.008,o*2.12,.046,.002),s.box("metal",de,a*(r+.0023),n-.007,i+.021,.009,o*1.98,.008,.001),s.box("metal",Tn,a*(r-.004),n+o-.004,i,.008,.023,.044,.002,0,0,a*.85),s.simple||(s.cyl("metal",he,a*(r+.009),n-.014,i,.012,.013,0,0,Kt,18),s.cyl("metal",Ri,a*(r+.016),n-.014,i,.006,.001,0,0,Kt,10),s.box("poly",he,a*(r+.0168),n-.014,i,.001,.002,.008),Ua(s,(r+.012)*a,n-o-.009,i+.011,a));if(s.box("metal",Tn,0,n+o+.002,i,r*1.56,.007,.044,.002),s.box("metal",de,0,n+o+.003,i+.021,r*1.57,.007,.009,.001),!s.simple){s.oval("coating",6657954,0,n-.003,i,r*1.92,o*2.18,.005,0,0,0,16),s.cyl("lit",16729106,0,n,i-.023,.0019,8e-4,Kt,0,0,12);for(let a of Jn)s.box("lit",16045715,a*.007,n,i-.023,.005,9e-4,6e-4),s.cyl("metal",he,a*.031,n-o-.01,i+.031,.0038,.002,Kt,0,0,12),s.cyl("metal",Ri,a*.031,n-o-.01,i+.032,.0027,.002,Kt,0,0,10),s.cyl("metal",he,a*.031,n-o-.01,i+.033,.0013,.002,Kt,0,0,6);s.box("poly",de,0,n-o-.01,i+.031,.051,.009,.001,4e-4),yo(s,4,0,n-o-.01,i+.0317,.042,.0066,0,12500138)}}}function pM(s,t){let e=Qn[t];s.loft("poly",de,[[-.091,.046,.058,0,.028],[-.085,.05,.06,0,.027],[-.064,.043,.057,0,.021],[-.006,.043,.055,0,.006],[.028,.051,.064,0,0],[.045,.064,.086,0,-.006]],.72),s.box("poly",he,0,-.084,.026,.051,.017,.065,.004),s.box("poly",e.cap,0,-.093,.026,.045,.005,.056,.002);for(let n of Jn)if(s.box("poly",D0,n*.022,-.029,.013,.006,.089,.043,.003,-.23),!s.simple){Ua(s,n*.024,-.064,.022,n);for(let i=0;i<4;i++)s.box("poly",he,n*.0246,.002-i*.012,.004+i*.003,.002,.003,.031,5e-4,-.23)}}function mM(s,t){if(!t)return;let e=Qn[t];if(t===1){for(let n of Jn)s.cyl("metal",Tn,.024*n,.054,.117,.008,.143,Kt,0,0,10),s.cyl("metal",he,.024*n,.054,.099,.01,.064,Kt,0,0,10);s.box("poly",de,0,.026,.177,.073,.084,.031,.011,-.08)}else{Sn(s,de,.045,.125,.055,.047,.057),t===3?s.loft("wood",8542008,[[.079,.047,.055,0,.049],[.107,.056,.063,0,.046],[.146,.065,.088,0,.035],[.188,.066,.095,0,.027],[.205,.062,.104,0,.021]],.63,16,!0):(Sn(s,e.cap,.105,.195,.066,.058,.051),s.box("poly",de,.002,.012,.166,.058,.048,.097,.008,-.36)),s.box("poly",D0,0,.016,.202,.068,.115,.023,.007,-.042);for(let n of Jn)Ua(s,n*.031,.056,.143,n),s.box("poly",he,n*.032,.012,.168,.008,.008,.031,.001,-.25)}}function L0(s,t){let e=Qn[t],n=e.core;if(t){let i=t===3,r=t===1,o=[0,-.276,-.397,-.401][t],a=[0,-.159,-.191,-.209][t],c=r?.056:.085;if(Sn(s,he,a,c,.081,.081,n-.011),Sn(s,e.body,a+.004,c-.004,.082,.069,n-.005),Sn(s,de,a,c-.017,.072,.021,n+.028),Sn(s,i?de:e.cap,a+.014,.043,.073,.042,n-.045,0,.008,"poly"),Sn(s,i?8803129:e.trim,o,a+.021,.077,.072,n-.003,0,.015,i?"wood":"poly"),Sn(s,Tn,o-.019,o+.023,.081,.084,n-.002),Sn(s,he,o-.014,o+.009,.082,.022,n+.033),i||Sn(s,he,o+.009,c-.028,.05,.008,n+.042),i){s.cyl("metal",de,0,n+.021,-.408,.019,.198,Kt),s.cyl("metal",he,0,n-.008,-.404,.014,.161,Kt);for(let l of[-.526,-.48,-.396])s.cyl("metal",Tn,0,n+.012,l,.025,.022,Kt);s.box("metal",Ri,.043,n+.003,.019,.025,.015,.031,.003),s.cyl("metal",de,.066,n+.003,.019,.011,.035,0,0,Kt),s.oval("wood",7754816,.083,n+.003,.019,.026,.029,.029)}if(!s.simple){let l=r?.05:.064,h=r?-.066:-.084;yo(s,t,-.0453,n+.007,h,l,.011,-Kt,12368296),yo(s,6,-.0453,n-.006,h,l,.0065,-Kt,9604734),s.box("metal",Tn,0,n+.011,c+5e-4,.057,.018,.003,.002),s.box("poly",de,0,n+.011,c+.0025,.048,.012,.0015,6e-4),yo(s,t,0,n+.011,c+.0034,.042,.008);for(let u of Jn)s.cyl("metal",Ri,u*.026,n+.011,c+.0024,.0023,.002,Kt,0,0,8),s.cyl("metal",he,u*.026,n+.011,c+.0034,.0011,.001,Kt,0,0,6)}if(t===2){s.cyl("metal",Tn,0,n,-.43,.022,.107,Kt);for(let l=0;l<4;l++)s.cyl("metal",he,0,n,-.415-.013*l,.025,.005,Kt)}for(let l of Jn)if(s.box("metal",de,l*.041,n+.002,(a+c)/2,.008,.038,c-a-.032,.004),s.box("metal",Tn,l*.045,n+.008,.008,.005,.018,.084,.002),s.box("poly",he,l*.048,n+.008,.008,.003,.006,.07,.001),s.box("poly",he,l*.042,n-.033,-.079,.006,.043,.071,.003),s.cyl("metal",Ri,l*.044,n-.029,-.081,.011,.008,0,0,Kt),s.box("metal",de,l*.047,n-.031,-.089,.007,.009,.029,.002,.2),s.box("poly",he,l*.037,n+.006,(o+a)/2,.009,.027,-o+a-.035,.003),!s.simple){let h=r?6:i?7:10;for(let u=0;u<h;u++){let d=Ze(a-.006,o+.034,u/(h-1));s.box(i?"metal":"poly",i?Tn:e.cap,l*.041,n+.005,d,.007,.038,.008,.001,-.31)}for(let u of[a+.027,a+.064,.029,c-.02,o+.006])Ua(s,l*.044,n-.005,u,l,.0047);for(let u=0;u<3;u++)s.box("lit",e.tag,l*.046,n+.009,a+.051-.009*u,.001,.01,.004,3e-4,.15);s.box("poly",he,l*.022,n+.036,.029,.012,.004,.03,.001)}if(!s.simple&&!i)for(let l=o+.029;l<c-.031;l+=.013)s.box("metal",de,0,n+.048,l,.055,.006,.006,.001)}else{if(Sn(s,he,-.153,.046,.061,.044,.04,0,.009,"poly"),Sn(s,Tn,-.162,.05,.059,.049,.082),Sn(s,e.body,-.162,.047,.053,.043,.087),s.box("metal",he,0,.077,.05,.047,.04,.006,.002),s.box("metal",Tn,0,.077,.054,.032,.031,.004,.002),s.box("lit",e.tag,0,.078,.056,.009,.002,.001),yo(s,0,0,.068,.0563,.025,.005),yo(s,5,-.0298,.084,-.044,.051,.0067,-Kt,2368289),!s.simple){for(let i of Jn)s.cyl("metal",de,i*.011,.088,.056,.0024,.0016,Kt,0,0,10),s.cyl("metal",he,i*.011,.088,.0567,.0015,.001,Kt,0,0,6),s.box("metal",Ri,i*.006,.083,.0563,.006,.001,.001);s.box("metal",he,0,.058,.05,.041,.002,.005)}s.box("metal",de,0,.035,.042,.052,.017,.026,.005);for(let i of Jn)if(s.box("metal",he,i*.0295,.058,-.053,.003,.006,.171,7e-4),s.box("poly",de,i*.032,.043,-.131,.007,.029,.05,.002),!s.simple){for(let r=0;r<7;r++)s.box("metal",r===0?Ri:de,i*.0294,.083,.032-r*.008,.003,.029,.003,6e-4,-.29);for(let r=0;r<4;r++)s.box("poly",he,i*.0295,.08,-.087-r*.014,.002,.015,.008,7e-4,-.45);s.box("metal",Ri,i*.031,.058,-.063,.003,.003,.043),s.box("lit",e.tag,i*.033,.044,-.084,.002,.003,.012),Ua(s,i*.032,.035,-.111,i)}}dM(s,t),fM(s,t),pM(s,t),mM(s,t)}function F0(s,t){let e=Qn[t];if(t===0){s.cyl("metal",de,0,.027,-.117,.019,.048,Kt);for(let n=0;n<4;n++)s.cyl("lit",e.tag,0,.027,-.133+.01*n,.0196,.002,Kt)}else{let n=t===1?.66:1;s.loft("poly",e.cap,[[-.14*n,.058,.075,0,-.159],[-.129*n,.061,.083,0,-.157],[-.063*n,.059,.073,0,-.136],[.014,.054,.073,0,-.131],[.041,.068,.083,0,-.127]],.48),s.box("poly",de,0,-.135*n,-.158,.062,.024,.085,.004,.22);for(let i of Jn)if(s.box("metal",he,i*.031,-.071*n,-.142,.004,.092*n,.034,.002,.28),!s.simple)for(let r=0;r<6;r++)s.box("lit",e.tag,i*.0335,(-.041-r*.012)*n,-.132-r*.003,.002,.005*n,.024,5e-4,.26)}}var Kd=(s,t)=>{let e=new ui(s);return t(e),e.geo()};function B0(){return Qn.map((s,t)=>({high:Kd(!1,e=>L0(e,t)),cell:Kd(!1,e=>F0(e,t)),low:Kd(!0,e=>{L0(e,t),F0(e,t)}),tip:pe(0,s.core+(t===3?.01:0),-s.long-.008)}))}function U0(s,t,e){let n=Ci(t[s].high,e,!0),i=Ci(t[s].cell,e,!0);n.add(i);let r=t[s].cell.lit.attributes.color,o=r.array.slice(),a=s===0?4:6,c=r.count/(s===0?4:12),l=-1;return{group:n,cell:i,indicator:u=>{let d=Math.ceil(u*a);if(l!==d){l=d;for(let f=0;f<r.count;f++){let y=Math.floor(f/c)%a<d?1:.075;for(let g=0;g<3;g++)r.array[3*f+g]=o[3*f+g]*y}r.needsUpdate=!0}}}}var Bn=2304042,z0=1514012,mr=3422265,vh=6382174,H0=5132881,Jd=4671561,gM=10130306,Qd=5921105;function _h(s,t,e){s.tube("leather",mr,t,e,12,4);for(let n=0;n<t.length;n++){let i=pe(...t[n]);if(s.oval("leather",n===t.length-1?Bn:mr,i.x,i.y,i.z,2*e,2.14*e,2.04*e),n===t.length-1)continue;let r=pe(...t[n+1]),o=r.clone().sub(i),a=o.length(),c=new tn().setFromUnitVectors(Zd,o.normalize()),l=new Ge().setFromQuaternion(c);i.lerp(r,.5),s.cyl("poly",Bn,...i.toArray(),e*1.02,a*.37,l.x,l.y,l.z,12)}}function xM(){let s=new ui;s.loft("leather",Jd,[[-.075,.032,.047,.019,.039],[-.064,.063,.071,.026,.03],[-.049,.066,.091,.028,.023],[-.012,.07,.109,.027,.016],[.012,.059,.116,.024,.012],[.025,.039,.082,.021,.022]],.79,16,!1,.02);for(let t=0;t<4;t++){let e=.014-t*.023,n=.006*t;_h(s,[[.049,e,.002+n],[.037,e+.001,-.029+n],[.008,e-.001,-.043+n],[-.017,e-.003,-.031+n],[-.028,e-.005,-.01+n]],t===3?.0112:.0126),s.oval("poly",Bn,.057,e-.003,.001+n,.027,.022,.031,0,.2),s.oval("poly",vh,.064,e,.003+n,.014,.014,.024,0,.15)}_h(s,[[.012,.002,.05],[-.011,.005,.043],[-.031,.011,.027],[-.042,.017,.005],[-.04,.016,-.018]],.015),s.oval("leather",Bn,-.024,.007,.024,.043,.051,.062,.18,.21),s.oval("leather",mr,-.019,-.02,.008,.045,.092,.054,.17,.12),s.oval("leather",Bn,.042,-.016,.046,.067,.089,.08,.26,.17),s.box("cloth",vh,.068,-.017,.035,.018,.067,.055,.008,.2,.25,-.09),s.box("leather",mr,.071,-.018,.037,.018,.055,.047,.007,.2,.25,-.09);for(let t=0;t<4;t++)s.box("poly",Bn,.08,-.001-t*.01,.039,.003,.004,.037,.001,.2,.25,-.09);return s.tube("cloth",Qd,[[.066,.007,.009],[.071,.012,.041],[.062,.009,.062],[.048,.003,.076]],.0013,5,3),s.geo()}function yM(){let s=new ui;s.oval("leather",mr,-.01,-.006,-.004,.119,.058,.106),s.loft("cloth",Jd,[[-.062,.069,.065,-.065,-.025],[-.048,.096,.061,-.042,-.019],[-.015,.115,.066,-.028,-.017],[.015,.136,.067,-.014,-.012],[.038,.105,.06,-.024,-.008],[.054,.066,.057,-.05,-.024]],.73,16,!0,.03);for(let t=0;t<4;t++){let e=-.046+t*.025;_h(s,[[.003-t*.005,-.027,e],[.036-t*.003,-.014,e],[.049-t*.001,.011,e],[.047,.038-t*.004,e],[.032,.056-t*.004,e+.005]],.012),s.oval("poly",Bn,.022,-.018,e,.034,.031,.023,0,0,.21)}_h(s,[[-.053,.002,.024],[-.057,.026,.016],[-.056,.045,-.004],[-.051,.062,-.028],[-.047,.069,-.053]],.014),s.oval("leather",Jd,-.057,.002,.013,.066,.081,.098,.16,0,-.25),s.oval("leather",mr,-.054,.028,.001,.042,.042,.065,.67,.12,-.19),s.oval("cloth",Bn,-.062,.022,.012,.033,.065,.04,.48),s.tube("leather",gM,[[-.074,.02,.018],[-.074,.033,.011],[-.071,.044,-.004],[-.065,.057,-.027],[-.058,.066,-.053]],66e-5,5,4),s.box("poly",Bn,-.079,.006,.003,.019,.058,.067,.009,.25,-.13,-.23);for(let t=0;t<4;t++)s.box("leather",H0,-.087,.007-t*.002,.022-t*.014,.011,.041,.009,.003,.19,-.13,-.23);return s.tube("cloth",Qd,[[-.073,.028,.036],[-.076,.035,.018],[-.067,.042,-.012],[-.065,.055,-.045]],.00125,6,3),s.geo()}function vM(){let s=new ui;s.loft("leather",mr,[[-.039,.068,.067],[-.017,.09,.089],[.008,.094,.089],[.05,.112,.109],[.067,.104,.107]],.89),s.cyl("poly",z0,0,.023,0,.056,.046),s.cyl("cloth",H0,0,.023,0,.0569,.038);for(let t of[0,.58,1.74,2.32,3.48,4.06,5.22,5.8])s.box("poly",Bn,.0555*te(t),.022,.0555*Ce(t),.025,.029,.005,.002,0,t),s.box("leather",vh,.0585*te(t),.022,.0585*Ce(t),.01,.019,.002,.001,0,t);for(let t=0;t<20;t++)for(let e of[.005,.04]){let n=t*$n/10;s.box("cloth",Qd,.0567*te(n),e,.0567*Ce(n),.009,.0013,.001,0,0,n)}return s.box("poly",z0,.05,.024,.029,.034,.036,.01,.003,0,1.04),s.box("metal",vh,.054,.024,.031,.03,.029,.006,.002,0,1.04),s.box("poly",Bn,.058,.024,.033,.023,.022,.003,.001,0,1.04),s.geo()}function _M(){let s=new ui,t=[[0,.09,.096,0,0,.6],[.036,.105,.105,0,0,.52],[.045,.124,.118,0,0,.74],[.059,.129,.123,0,0,1.12]],e=i=>.129+.041*(i/.31);for(let i=0;i<6;i++){let r=i*.039+.061,o=e(r),a=.005*te(i*4),c=.004*Ce(i*2);t.push([r,o-.008,o-.007,a,c,.75],[r+.008,o-.015,o-.014,a,c,.57],[r+.015,o-.001,o+.001,a,c,1.07],[r+.031,o+.006,o+.005,a,c,1.05])}t.push([.315,.168,.179],[.346,.165,.164],[.363,.129,.138]),s.loft("cloth",4540228,t,.86,20,!1,.079);let n=t.slice(3).map(([i,r,o,a=0,c=0])=>[-r*.491+a,i,c+o*.086]);s.tube("cloth",5593167,n,.0027,6),s.cyl("cloth",Bn,0,.072,0,.068,.027,0,0,0,20,.065),s.cyl("cloth",4671551,0,.072,0,.069,.017,0,0,0,20,.066);for(let i of[-1,1])s.box("cloth",3750968,i*.071,.166,.006,.029,.133,.089,.014,.089,0,-i*.135),s.box("cloth",Bn,i*.086,.16,.005,.013,.109,.068,.006,.089,0,-i*.135),s.box("cloth",4276794,i*.092,.161,.005,.007,.097,.058,.003,.089,0,-i*.135);return s.geo()}function G0(){return{left:yM(),right:xM(),cuff:vM(),sleeve:_M()}}var bM=pe(),O0=pe();function k0(s,t){let e=new Le,n=Ci(s.sleeve,t,!0),i=Ci(s.cuff,t,!0);return e.add(i,n),{base:e,sleeve:n}}function V0(s,t,e,n,i,r){O0.copy(e).applyQuaternion(t.quaternion).add(t.position),s.base.position.copy(O0).applyQuaternion(n.quaternion).add(n.position);let o=bM.copy(i).sub(s.base.position),a=o.length();s.base.quaternion.setFromUnitVectors(Zd,o.normalize()),s.base.rotateY(r),s.sleeve.scale.y=a/.333}var bh=class{constructor(t,e,n,i){this.camera=t;let r=this.group=new Le,o=this.holder=new Le,a=this.left=Ci(i.left,n,!0),c=this.right=Ci(i.right,n,!0),l=this.foreL=k0(i,n),h=this.foreR=k0(i,n);this.wristL=pe(-.065,-.028,.04),this.wristR=pe(.042,-.022,.06),this.elbowL=pe(),this.elbowR=pe(),this.models=e.map((u,d)=>U0(d,e,n));for(let u of this.models)o.add(u.group);o.add(a,c),r.add(o,l.base,h.base),t.add(r),this.sprint=0,this.move=0,this.aim=0,this.reload=0,this.inspect=0,this.swap=0,this.kick=0,this.hurt=0,this.last=-1,this.lastTime=0,this.leftTarget=pe(),this.rightTarget=pe(),this.glint=new Ee(new Vs(.017),new Pn({color:16765587,toneMapped:!1})),this.glint.layers.set(1),o.add(this.glint)}update(t,e,n,i,r,o,a){let{holder:c,foreL:l,foreR:h,left:u,right:d}=this;if(this.group.visible=!t.dead,t.dead){this.last=-1;return}let f=t.weapon,m=Qn[f],y=this.models[f],g=t.reload||0,p=a?ys(t.ammo/a):1;y.indicator(Ze(p,1,Ji(g,.22,.78,1,1.05)));let _=i.intensity??1,b=o.reduced?.53:1;this.move=Kn(this.move,i.pace||0,12,e),this.sprint=Kn(this.sprint,t.sprint||0,14,e),this.aim=Kn(this.aim,t.aim||0,27,e),this.reload=Kn(this.reload,Ji(g,0,.21,.76,1),34,e),this.inspect=Kn(this.inspect,Ji(t.inspect||0,0,.23,.73,1),28,e),this.swap=te($n*(t.swap||0))**2,this.kick=Kn(this.kick,t.kick||0,49,e),this.hurt=Kn(this.hurt,t.hurt||0,28,e);let T=this.last<0||this.lastTime>n;T&&(this.kick=this.hurt=this.move=this.reload=this.inspect=0,this.aim=t.aim||0,this.sprint=t.sprint||0),this.lastTime=n;for(let R=0;R<4;R++)this.models[R].group.visible=f===R;this.last=f;let E=this.reload,x=g*$n*2,v=t.reloadAlt?1:-1,M=this.inspect,w=t.inspect||0,S=te((w-.126)*$n*2.4),A=[.69,.96,1.1,1.24][f],I=v>0?te(x*1.5):te(x*2.5)*.63,C=this.swap,B=this.kick*b,N=this.hurt*b,L=this.sprint*(1-M)*(1-E),G=this.aim*(1-C)*(1-L)*(1-M)*(1-E),D=1-G,k=t.stance||0,Y=(t.land||0)*b,Z=_*this.move*(1-.88*G)*(1-.35*k),K=te(n*2.38)*_*(1-.85*G),tt=i.stride||0,j=Z*Ce(tt*2),W=Z*te(tt),O=Math.min(.085,Math.max(-.085,i.swayX||0))*_*D,V=Math.min(.085,Math.max(-.085,i.swayY||0))*_*D,q=[-.352,-.378,-.395,-.412][f],et=f===0?.011:.054,ot=this.camera.fov,lt=Math.min(1,this.camera.aspect/.92),Ut=Math.min(1.25,Math.max(.65,Math.tan(ot*$n/360)/Math.tan(74*$n/360))),z=1-.81*M-.5*E,ut=[.099,.133,.14,.143][f]*lt*Ut*z*D+.009*W+.002*K+.47*O-L*.043+.009*L*W-C*.017+.018*M*S+E*v*.023+N*.015+B*.002,wt=-Ze((f===0?.222:.235)*Ut,m.sight,G)+.006*j+.0025*K+.27*V+k*.015*D-L*.034+.016*L*j-.04*Y-C*.39+(.055+.017*I)*E+.084*M+B*.012-.006*N,gt=q+et*G+.036*L-.011*j+B*.035+.014*M+.014*E-C*.026,Ht=-.035*D+.055*L*j+.25*L-.024*Y+.012*j+.004*K-.49*V+B*(f===0?.114:.082)+E*(.283+.102*v*Ce(x)+.058*A*I)+M*(.177+.122*Ce(w*5.72))+C*.68+N*.039,xt=.147*D+L*.51+W*.027+K*.003+.57*O+E*(.64+.13*v*te(x)*A-.06*I)+M*(.6+.55*S)+C*.21+N*.015,Rt=-.024*D+.015*W-.4*L+.17*N-.035*k*D+.045*L*j+E*(-.59+.182*v*te(x)*A)+M*(-.41+.16*Ce(w*5.74))-.49*C-B*.015;c.position.set(ut,wt,gt),c.rotation.set(Ht,xt,Rt,"YXZ");let ee=y.cell;ee.rotation.set(.073*te(2*x)*E,v*.12*E*te(2*x),-.13*E*te(x)),ee.position.set(.003*te(2*x)*E,-.014*E*(1+.3*Ce(2*x)),0);let qt=v<0?Ji(g,.12,.37,.61,.84):Ji(g,.08,.29,.66,.89)*(1-.33*Ji(g,.32,.41,.45,.6)),U=f===0?-.056:f===1?-.015:-.004;this.leftTarget.set(f===0?.006:.004,U,m.hand),this.leftTarget.x-=qt*(.025+.015*v),this.leftTarget.y-=qt*(f===0?.016:.057),this.leftTarget.z+=qt*(f===0?-.031:-.134-m.hand),this.leftTarget.y-=M*.006,T||C>.87?u.position.copy(this.leftTarget):u.position.lerp(this.leftTarget,1-Math.exp(-e*38)),u.rotation.set((f===0?-.25:-.06)+qt*.17,qt*.1-.017,qt*.43+(f===0?-.22:0),"YXZ"),d.position.set(0,0,0),d.rotation.set(0,0,0),this.elbowL.set(-.204+ut*.16,-.343-.061*C,-.025),this.elbowR.set(.261+ut*.21,-.348-.092*C,.04),V0(h,d,this.wristR,c,this.elbowR,.21+Rt*.6),V0(l,u,this.wristL,c,this.elbowL,-.5+Rt*.65),this.glint.visible=!o.safe&&!o.reduced&&t.kick>.61,this.glint.visible&&(this.glint.position.copy(r[f].tip),this.glint.position.z-=.021,this.glint.scale.set(.61,.61,1.6).multiplyScalar(ys((t.kick-.61)*3)),this.glint.rotation.z=n*32)}dispose(){this.group.removeFromParent(),this.glint.geometry.dispose(),this.glint.material.dispose()}};var wh=6513761,gr=4605765,rn=3488059,Me=1842977,yn=5197897,vs=7631721,bt="cloth",_s="marker",bs=16777215;function wM(s,t){s.section(0),s.loft(bt,wh,[[-.072,.273,.22],[.04,.315,.224],[.06,.305,.215,0,0,.6],[.138,.284,.214],[.175,.322,.23],[.318,.356,.234],[.44,.433,.23],[.478,.404,.21],[.526,.221,.177]],.81,10,!1,.063),s.oval(bt,Me,0,.553,0,.166,.185,.164),s.loft(bt,yn,[[.461,.229,.218],[.505,.24,.227],[.528,.235,.214],[.546,.211,.204]],.9),s.loft(bt,rn,[[.126,.296,.251],[.154,.329,.278],[.353,.371,.286],[.401,.337,.275],[.44,.286,.244]],.55),s.loft(bt,Me,[[.025,.344,.258],[.089,.352,.264]],.59),s.box(bt,vs,0,.055,-.137,.079,.046,.015),s.box(bt,Me,0,.055,-.148,.04,.022,.01),s.loft(bt,rn,[[.139,.208,.106,0,.163],[.2,.276,.14,0,.16],[.428,.246,.139,0,.146],[.46,.205,.11,0,.147]],.46),s.box(bt,Me,0,.371,.217,.213,.106,.023),s.box(_s,bs,0,.37,.231,.176,.065,.005),s.box(bt,Me,0,.392,-.133,.149,.065,.027),s.box(_s,bs,0,.393,-.15,.112,.036,.013);for(let e of[-1,1])if(s.loft(bt,yn,[[.341,.062,.047,e*.123,-.131],[.45,.057,.079,e*.129,-.108],[.487,.063,.137,e*.128,-.059],[.499,.065,.21,e*.124,.01],[.517,.061,.133,e*.124,.034]],.46),s.box(bt,Me,e*.13,.391,-.155,.065,.073,.021),s.box(bt,vs,e*.13,.399,-.168,.061,.014,.009),s.box(bt,Me,e*.165,.044,.058,.083,.121,.088,0,0,-e*.37),t){s.box(bt,yn,e*.18,.084,.063,.081,.041,.082,0,0,-e*.37),s.box(bt,yn,e*.15,.342,.183,.039,.142,.057),s.box(bt,vs,e*.143,.357,.213,.031,.015,.011),s.box(bt,vs,e*.084,.04,-.128,.014,.078,.015),s.box(bt,rn,e*.012,.37,.236,.014,.056,.006,0,0,0,-e*.49),s.box(bt,rn,e*.009,.392,-.158,.011,.034,.004,0,0,0,e*.49);for(let n=0;n<4;n++)s.box(bt,yn,e*.159,.173+.039*n,.02,.03,.018,.185)}if(t){for(let e=-1;e<=1;e++){s.box(bt,Me,e*.086,.237,-.166,.081,.17,.077),s.box(bt,yn,e*.086,.221,-.172,.08,.123,.072),s.box(bt,gr,e*.086,.282,-.185,.078,.069,.069,0,.026),s.box(bt,rn,e*.086,.242,-.219,.024,.052,.01),s.cyl(bt,vs,e*.086,.229,-.227,.007,.009,Kt),s.box(bt,yn,e*.071,.243,.216,.065,.142,.063);for(let n=0;n<3;n++)s.box(bt,rn,e*.071,.19+n*.039,.253,.059,.011,.012)}s.tube(bt,Me,[[-.134,.255,.172],[-.187,.357,.129],[-.176,.472,.084],[-.157,.529,.007],[-.143,.508,-.068],[-.139,.385,-.18]],.012,6,2),s.box(bt,Me,-.171,.303,.16,.059,.138,.072),s.cyl(bt,Me,-.178,.41,.171,.005,.14),s.cyl(bt,vs,-.178,.484,.171,.006,.029)}}function MM(s,t){s.section(1),s.loft(bt,Me,[[-.168,.114,.12,0,-.015],[-.134,.156,.187,0,-.024],[-.091,.191,.225,0,-.011],[.03,.207,.248],[.107,.162,.201]],.89),s.loft(bt,rn,[[-.153,.104,.089,0,-.091],[-.119,.142,.137,0,-.084],[-.064,.18,.15,0,-.084],[-.012,.194,.127,0,-.078]],.59),s.oval(bt,Me,0,-.007,-.076,.246,.14,.165),s.loft("glass",4740185,[[-.056,.14,.081,0,-.095],[-.026,.213,.124,0,-.103],[.013,.213,.131,0,-.1],[.038,.188,.122,0,-.1]],.74),s.loft(bt,yn,[[-.055,.218,.083,0,.093],[.01,.272,.215,0,.033],[.043,.271,.313,0,0],[.09,.25,.29],[.132,.194,.244],[.15,.111,.141]],.83),s.loft(bt,Me,[[.027,.253,.269,0,-.024],[.04,.278,.332,0,-.003],[.057,.277,.316]],.77),s.box(_s,bs,0,.076,.152,.119,.026,.017),s.box(bt,rn,0,.079,-.145,.07,.065,.025,0,.32),s.box(_s,bs,0,.08,-.16,.043,.014,.007,0,.32);for(let e of[-1,1])if(s.oval(bt,Me,e*.113,-.03,.006,.055,.126,.105),s.oval(bt,yn,e*.129,-.025,.008,.046,.109,.089),s.box(_s,bs,e*.15,-.027,.011,.007,.022,.05),!!t){s.oval(bt,rn,e*.068,-.082,-.122,.046,.086,.043,0,0,e*.27);for(let n=0;n<4;n++)s.box(bt,Me,e*.042,-.068-.013*n,-.158+n*.001,.029,.007,.014,0,0,e*.134);s.tube(bt,Me,[[e*.127,-.037,.039],[e*.145,.015,.034],[e*.141,.065,.021],[e*.099,.104,-.085]],.008),s.box(bt,rn,e*.123,.072,.019,.019,.042,.137,0,0,0,e*.15),s.box(bt,yn,e*.057,.155,.004,.029,.009,.118)}t&&s.tube(bt,Me,[[.135,-.038,.034],[.119,-.085,-.05],[.087,-.121,-.13],[.024,-.124,-.173]],.007,6,2)}function SM(s,t,e,n){if(s.section(2+t),s.loft(bt,wh,[[-.073,.108,.127],[0,.179,.191],[.116,.158,.164],[.213,.134,.158],[.294,.137,.136],[.333,.106,.114]],.85,10,!1,.087),s.loft(_s,bs,[[.084,.176,.185],[.148,.164,.183]],.88),s.oval(bt,rn,e*.03,.012,0,.157,.163,.193),s.box(_s,bs,e*.108,.012,0,.01,.053,.081),n&&(s.oval(bt,yn,e*.064,.017,0,.105,.117,.163),s.box(_s,bs,e*.119,.012,0,.009,.044,.073),s.loft(bt,gr,[[.177,.138,.15],[.191,.163,.169],[.205,.141,.161]],.86,8,!1,.08)),s.section(4+t),s.loft(bt,gr,[[-.018,.109,.123],[.035,.143,.148],[.112,.133,.129],[.182,.109,.128],[.205,.117,.118],[.25,.102,.114],[.274,.088,.081]],.86,10,!1,.087),s.oval(bt,rn,e*.028,.021,0,.121,.144,.132),s.loft(bt,Me,[[.209,.127,.131],[.257,.114,.119],[.29,.105,.108]],.88),n&&(s.box(bt,rn,e*.049,.247,.005,.037,.064,.074),s.box(bt,vs,e*.069,.254,.005,.008,.012,.063)),s.section(6+t),s.oval(bt,rn,0,0,.009,.094,.105,.13),s.oval(bt,Me,e*.017,.003,-.009,.091,.084,.11),n){s.oval(bt,yn,-e*.028,.032,.014,.038,.036,.095,.17);for(let i=0;i<4;i++)s.oval(bt,gr,0,-.033+i*.022,-.042,.071,.028,.041)}}function TM(s,t,e,n){if(s.section(8+t),s.loft(bt,wh,[[-.069,.147,.157],[.059,.167,.219],[.156,.182,.211],[.248,.173,.18],[.308,.149,.174],[.354,.16,.152],[.422,.14,.148],[.437,.127,.138]],.78,10,!1,.074),s.loft(bt,gr,[[.143,.196,.22],[.177,.194,.22]],.85),s.box(bt,yn,e*.091,.189,0,.054,.17,.121),n&&(s.box(bt,rn,e*.096,.142,0,.066,.07,.13),s.box(bt,Me,e*.122,.206,0,.01,.085,.035),s.box(bt,vs,e*.13,.215,0,.009,.028,.03),s.loft(bt,yn,[[.288,.16,.171],[.297,.168,.179],[.31,.153,.171]],.83,8,!1,.068)),s.section(10+t),s.loft(bt,wh,[[-.059,.136,.135],[.038,.157,.162],[.145,.153,.15],[.178,.134,.15],[.221,.141,.152],[.298,.132,.137],[.387,.103,.11]],.82,10,!1,.091),s.loft(bt,Me,[[.051,.168,.179],[.087,.171,.179]],.8),s.oval(bt,rn,0,.024,.074,.139,.173,.068),s.oval(bt,yn,0,.02,.091,.108,.129,.059),s.loft(bt,Me,[[.249,.141,.147],[.268,.152,.163],[.304,.132,.153],[.42,.11,.143]],.77),s.section(12+t),s.loft(bt,Me,[[-.088,.136,.276,0,-.057],[-.064,.14,.28,0,-.057],[-.043,.136,.275,0,-.057],[-.006,.135,.241,0,-.04],[.038,.12,.158],[.068,.117,.14]],.56),n){s.loft(bt,gr,[[-.089,.138,.282,0,-.057],[-.065,.143,.287,0,-.057]],.59);for(let i=0;i<4;i++)s.box(bt,gr,0,.012+i*.014,-.121+i*.012,.076,.009,.016,0,0,.21*(i%2?1:-1))}}function W0(s){let t=new ui(!0,!0);t.fitted=s,wM(t,s),MM(t,s);for(let e=0;e<2;e++)SM(t,e,e*2-1,s),TM(t,e,e*2-1,s);return t.geo()}function j0(){return[W0(!1),W0(!0)]}var Oa=pe(),En=pe(),ka=pe(),za=pe(),Z0=pe(),tf=pe(),$0=pe(),q0=new Jt;function X0(s,t,e,n){let i=$0.copy(e).sub(t);s.scale.y=i.length()/n,i.normalize(),tf.set(1,0,0).addScaledVector(i,-i.x).normalize(),q0.makeBasis(tf,i,Z0.crossVectors(tf,i)),s.position.copy(t),s.quaternion.setFromRotationMatrix(q0)}function Y0(s,t,e,n){let i=Z0.copy(En).sub(Oa),r=Zn(.001,i.length());i.divideScalar(r);let o=pr(r,(r*r+e*e-n*n)/(2*r)),a=$d(Zn(1e-4,e*e-o*o));ka.addScaledVector(i,-ka.dot(i)).normalize(),za.copy(Oa).addScaledVector(i,o).addScaledVector(ka,a),za.y=Zn(.091,za.y),X0(s,Oa,za,e),X0(t,za,En,n)}var Mh=class{constructor(t,e,n,i){this.geos=e;let r=this.root=new Le,o=this.bones=Array.from({length:14},()=>new Wr),a=this.skeleton=new Zo(o,o.map(()=>new Jt));r.add(...o),this.parts={};for(let[l,h]of Object.entries(e[1])){let u=this.parts[l]=new jo(h,i[l]);u.bind(a,new Jt),u.boundingSphere=new Hn(pe(0,.91,0),1.32),u.castShadow=u.receiveShadow=l==="cloth",r.add(u)}let c=this.mount=new Le;this.models=n.map(l=>Ci(l.low,i)),c.add(...this.models),r.add(c),t.add(r),this.phase=0,this.weight=0,this.forward=1,this.slide=0,this.refresh=0}update(t,e,n,i,r,o){let{root:a,bones:c,mount:l,models:h,parts:u}=this,d=t.dead&&t.deathAge||0;a.visible=d<1.52;let f=t!==this.actor||this.lastDead!==t.dead||this.weapon!==t.weapon||u.marker.material!==o;if(this.actor=t,this.lastDead=t.dead,this.weapon=t.weapon,!a.visible)return;let m=r.distanceToSquared(t),y=i.geometry??2,g=m<[6,10,17,27][y]**2,p=m<484&&y>0,_=this.geos[+g];u.marker.material=o;for(let q in u)u[q].geometry=_[q];u.cloth.castShadow=p;for(let q=0;q<h.length;q++)h[q].visible=q===t.weapon;a.position.set(t.x,t.y,t.z);let b=t.id%2?1:-1,T=xo(d/.58),E=xo(d/.32),x=xo((d-1.27)/.25);a.rotation.set(0,t.yaw,0),a.scale.setScalar(1-x*.997);let v=Math.hypot(t.vx,t.vz),M=t.vx*Ce(t.yaw)-t.vz*te(t.yaw),w=-(t.vx*te(t.yaw)+t.vz*Ce(t.yaw));this.weight=Kn(this.weight,t.grounded?ys(v/3.4):0,13,e),v>.1&&(this.forward=Kn(this.forward,w/v,12,e),this.slide=Kn(this.slide,M/v,12,e)),this.phase+=e*(v*1.58+5.1)*this.weight,this.refresh-=e;let S=i.animation??2;if(this.refresh>0&&!f&&!g&&!t.dead&&t.kick<.3)return this.syncBones();this.refresh=g?0:1/[10,18,35,120][S];let A=t.grounded?0:1,I=this.weight*(1-E),C=t.stance,B=t.sprint,N=te(this.phase),L=(.038*$i(N)-.02)*I-.056*t.land+.004*te(3.8*n+t.id),G=B*.168+C*.17+.11,D=c[0],k=c[1],Y=1.56*T*b,Z=Ze(t.eye-.681+L,.43,E),K=t.hurt*.066*b-.063*this.slide*I;D.position.set(.014*N*I,0,0),D.position.y=Ze(Z,.211,T),D.rotation.set(-G+E*.22,-.23+N*I*.059,K+Y,"ZXY"),k.position.set(0,.664,-.043).applyQuaternion(D.quaternion).add(D.position),k.rotation.set(t.pitch*.88-.06+t.hurt*.126,0,K+Y,"ZXY");let tt=Ji(t.reload,0,.21,.75,1),j=te($n*t.swap),W=pr(.86,Zn(-.86,t.pitch)),O=.082*t.aim-.043*B-.06*j,V=(t.weapon===0?.435:.339)-.043*t.kick-.039*tt;l.position.set(.089,.489+O+V*te(W),-V*Ce(W)+tt*.06),l.position.applyAxisAngle($0.set(0,0,1),Y).add(D.position),l.position.z-=G*.42,l.position.y=Zn(.149,l.position.y),l.rotation.set(W+.101*t.kick-.23*B+.17*tt-.71*j-.35*T,.032+.35*tt+.164*B,.054-.44*tt-.21*j+Y,"ZXY");for(let q=0;q<2;q++){let et=q*2-1,ot=c[6+q],lt=c[12+q];Oa.set(et*.189,.431,0).applyQuaternion(D.quaternion).add(D.position),q?En.set(.019,-.019,.044):En.set(-.038,-.033-.087*tt,Ze(Qn[t.weapon].hand,-.121,tt)),En.applyQuaternion(l.quaternion).add(l.position),ka.set(et*.76,-1,.43).applyQuaternion(D.quaternion),Y0(c[2+q],c[4+q],.305,.28),ot.position.copy(En),ot.quaternion.copy(l.quaternion),Oa.set(et*.093,0,0).applyQuaternion(D.quaternion).add(D.position);let Ut=et*Ce(this.phase)*I,z=Zn(0,et*N)*I,Et=.28+B*.093-C*.095;En.set(et*(.129+.053*C)+Ut*this.slide*Et*.72+.024*C,.09+z*(.107+.09*B)+A*(.107+.067*et),-Ut*this.forward*Et+.091*et+.074*C+.35*E),T>0&&(En.x=Ze(En.x,b*(.59-.104*et),T),En.y=Ze(En.y,.113+.131*(1+b*et)*.5,T),En.z=Ze(En.z,.343+.166*et,T)),ka.set(et*(.13+.44*C),T*.13,-1),Y0(c[8+q],c[10+q],.421,.407),lt.position.copy(En),lt.rotation.set(-z*.38-.27*E,-et*.145,Y-et*.026)}this.syncBones()}syncBones(){this.root.updateMatrixWorld(!0),this.skeleton.update()}dispose(){this.skeleton.dispose(),this.root.removeFromParent()}};var EM=new Ge;function AM(s,t,e){let n=t.x-e.x,i=t.y+.9-e.y,r=t.z-e.z;if(n*n+r*r<144||!s.space)return!1;let o=Math.hypot(n,i,r),c=s.space.cast(e.x,e.y,e.z,n/o,i/o,r/o,o).box;if(!c||c.dynamic||c.breakable||c.mat==="glass"||c.slope||c.hy<1.2)return!1;let l=c.hx<c.hz,h=l?(c.x-e.x)/n:(c.z-e.z)/r;if(h<=.035||h>=.95||!Number.isFinite(h)||Math.abs(e.y+i*h-c.y)+h*1.2>=c.hy)return!1;let u=1.5*h*o/Math.max(.01,Math.abs(l?n:r));return l?Math.abs(e.z+r*h-c.z)+u<c.hz:Math.abs(e.x+n*h-c.x)+u<c.hx}var Sh=class{constructor(t,e){this.scene=t,this.camera=e;let n=this.mats=P0(),i=N0();i&&(n.print=i),this.lib=B0(),this.hands=G0(),this.bodies=j0(),this.rig=new bh(e,this.lib,n,this.hands),this.view=this.rig.group,this.view.visible=!1,this.view.traverse(r=>{r.isMesh&&(r.receiveShadow=!0)}),this.bots=[],this.bands=[n.marker.clone(),n.marker.clone()]}update(t,e,n={},i={}){let{rig:r,lib:o,bots:a,camera:c,bands:l}=this,h=!!n.teamColors;if(this.alt!==h){this.alt=h;let d=h?[4629503,16773673]:[6090239,16751396];l.forEach((f,m)=>{f.color.setHex(d[m]),f.emissive.copy(f.color).multiplyScalar(h?.59:.24)})}this.player=t?.player,this.player?r.update(t.player,e,t.time,i,o,n,t.weapons?.[t.player.weapon]?.capacity):this.view.visible=!1;let u=t?.actors.length-1||0;for(let d=0;d<u;d++){let f=a[d]??(a[d]=new Mh(this.scene,this.bodies,o,this.mats)),m=t.actors[d+1];if(AM(t,m,c.position)){f.root.visible=!1,f.actor=null;continue}f.update(m,e,t.time,n,c.position,l[m.team===0?0:1])}for(let d=Math.max(0,u);d<a.length;d++)a[d].actor=null,a[d].root.visible=!1}muzzle(t,e=pe()){let n=t===this.player?this.rig.holder:this.bots.find(i=>i.actor===t)?.mount;return n?(n.updateWorldMatrix(!0,!1),e.copy(this.lib[t.weapon].tip).applyMatrix4(n.matrixWorld)):(e.set(0,0,-.62).applyEuler(EM.set(t.pitch,t.yaw,0,"YXZ")),e.x+=t.x,e.y+=t.y+t.eye-.14,e.z+=t.z,e)}dispose(){this.rig.dispose();for(let n of this.bots)n.dispose();this.bots.length=0;let t=new Set;for(let n of[...Object.values(this.mats),...this.bands]){for(let i of Object.values(n))i?.isTexture&&t.add(i);n.dispose()}for(let n of t)n.dispose();let e=n=>Object.values(n).forEach(i=>i.dispose());for(let n of Object.values(this.hands))e(n);for(let n of this.bodies)e(n);for(let{high:n,cell:i,low:r}of this.lib)e(n),e(i),e(r)}};var{sin:CM,min:yr,max:sf,abs:vo,random:$e,floor:rf}=Math,ti=()=>$e()*2-1,K0=s=>yr(sf(s,0),1),_o=new H(0,0,1),ef=new H(0,1,0),Ve=new H,vn=new H,di=new tn,Ms=new Ue,Eh=new Wt,ws=class{constructor(t,e,n,i,r){let o=this.mesh=new $o(e,n,i);o.name=r,o.frustumCulled=!1,o.visible=!1,o.count=0,o.instanceMatrix.setUsage(ma),o.setColorAt(0,Eh.set(16777215)),o.instanceColor.setUsage(ma),this.tint=new Os(new Float32Array(i*2),2).setUsage(ma),e.setAttribute("params",this.tint),this.slots=Array.from({length:i},()=>({p:new H,v:new H,color:new Wt,age:0,life:0,rot:new tn,link:null})),this.n=0,this.i=0,this.limit=i,t.add(o)}next(){this.i>=this.limit&&(this.i=0);let t=this.slots[this.i++];return t.age=0,t.roll=$e()*6.28,t.turn=ti()*12,t.link=null,t.v.set(0,0,0),t}cap(t){let e=yr(t,this.slots.length);for(let n=e;n<this.limit;n++)this.slots[n].life=0,this.slots[n].link=null;this.limit=e}draw(t,e,n=1,i=0){let r=this.mesh;r.setMatrixAt(this.n,t),r.setColorAt(this.n,e),this.tint.setXY(this.n++,n,i)}flush(){let t=this.mesh,e=this.n;t.count=e,t.visible=e>0,e&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,this.tint.needsUpdate=!0),this.n=0}reset(){this.n=this.i=0,this.cap(0),this.flush()}dispose(){let t=this.mesh;t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),t.dispose()}},RM=`
 attribute vec2 params;
 varying vec3 pos, shade;
 varying vec2 state;
 void main(){
  pos=position;
  state=params;
  shade=instanceColor;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }
`,IM=`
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
`,Th=(s,t={})=>new ln({vertexShader:RM,fragmentShader:IM+s,...t}),PM=`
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
 }`,J0=`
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
 }`,LM=`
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
 }`,Q0=16494936,nf=3794431,xr={metal:[10858171,7433829,.14],wood:[13478009,11833702,.17],dirt:[10519909,12428672,.25],glass:[13497855,13230312,.1],tiles:[15196893,13685209,.14],concrete:[11905951,12236721,.19],plaster:[14209725,13354167,.2]};function FM(){let s=new Vs(1),t=s.attributes.position,e=[];for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n);t.setXYZ(n,i+.18*r-.12*o,.64*r+.14*i,1.32*o+.1*r);let a=[.7,.43,1,.69,.81,.61,.5,.97][rf(n/3)];e.push(a,a,a)}return s.setAttribute("color",new re(e,3)),s}function Va(s,t,e,n=e,i=e){return Ms.position.copy(s),Ms.quaternion.copy(t),Ms.scale.set(e,n,i),Ms.updateMatrix(),Ms.matrix}var DM=[0,36,112,256],NM=[0,24,64,128],BM=[0,18,40,64],Ah=class{constructor(t){let e=this.root=new Le;e.name="Arena feedback",t.add(e);let n={transparent:!0,depthWrite:!1};this.marks=new ws(e,new Ln,Th(PM,{...n,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),256,"Surface chips"),this.dust=new ws(e,new Ln,Th(J0,n),128,"Contact dust"),this.light=new ws(e,new Ln,Th(J0,{...n,blending:ca}),64,"Transient glow"),this.chips=new ws(e,FM(),new Pn({vertexColors:!0}),240,"Fragments"),this.targets=new ws(e,new Hs(1,40,24),Th(LM),64,"Timing beacons"),this.frame=new ws(e,new ea(1.028,.041,7,44),new hn({roughness:.36,metalness:.6}),64,"Sensor rings"),this.all=[this.marks,this.dust,this.light,this.chips,this.targets,this.frame],this.marks.mesh.renderOrder=1,this.dust.mesh.renderOrder=2,this.light.mesh.renderOrder=3}budget(t){let e=t.particles??2;this.chips.cap(e?rf(t.debris??90):0),this.dust.cap(NM[e]),this.light.cap(BM[e]),this.marks.cap(DM[t.decals??2])}mark(t,e){if(!this.marks.limit||t.glass)return;let n=t.surface,i=e[2]*(.67+.48*$e());if(vn.set(t.nx,t.ny,t.nz),Ve.copy(t).addScaledVector(vn,.002),n){Ve.sub(n),t.prop&&(di.copy(n.body.quaternion).invert(),Ve.applyQuaternion(di),vn.applyQuaternion(di));let o=n.base||n;vo(vn.x)<.999&&(i=yr(i,(o.hx-vo(Ve.x))*2.1)),vo(vn.y)<.999&&(i=yr(i,(o.hy-vo(Ve.y))*2.1)),vo(vn.z)<.999&&(i=yr(i,(o.hz-vo(Ve.z))*2.1)),t.prop||Ve.add(n)}if(i<.028)return;let r=this.marks.next();r.link=t.prop&&n?n.body:null,r.life=1/0,r.p.copy(Ve),r.color.set(e[0]),r.rot.setFromUnitVectors(_o,vn).multiply(di.setFromAxisAngle(_o,r.roll)),r.width=i}haze(t,e,n,i,r,o){if(this.dust.limit)for(let a=0;a<n;a++){let c=this.dust.next();c.p.copy(t).addScaledVector(e,.035),c.v.set(ti()*.28,.18+ti()*.24,ti()*.28).addScaledVector(e,.22+.6*$e()),c.width=r*(.71+.66*$e()),c.life=.39+$e()*.5,c.turn*=.12,c.color.set(i).multiplyScalar(.58+.31*$e()),c.strength=o}}glow(t,e,n,i,r,o=1){if(!this.light.limit)return;let a=this.light.next();a.p.copy(t),a.life=n,a.width=e,a.kind=o,a.color.set(i).multiplyScalar(r)}fragments(t,e,n,i,r,o,a){if(!this.chips.limit)return;let c=i==="glass",l=i==="metal"||i==="energy",h=i==="wood";for(let u=0;u<n;u++){let d=this.chips.next();d.p.copy(t).addScaledVector(e,.025),c&&a&&u%2===0&&d.p.set(a.x+ti()*a.hx,a.y+ti()*a.hy,a.z+ti()*a.hz),d.v.set(ti(),ti()+.33,ti()).addScaledVector(e,.75+$e()).normalize(),d.v.multiplyScalar((l?5.5:c?2.6:3.3)*(.25+.83*$e())),d.color.set(l&&i==="metal"?u%2?16751411:16768134:r),d.color.multiplyScalar(l?o?1:2.5+$e()*4:.56+.77*$e()),d.width=(l?.006:c?.045:h?.014:.024)*(.5+.92*$e()),d.length=l?5+$e()*5:h?1.4+$e()*2:1.11,d.flat=c?.13:.72,d.life=l?.16+.18*$e():.49+.68*$e(),d.spinX=ti()*11,d.spinY=ti()*7,d.bounces=0,d.rot.setFromUnitVectors(_o,vn.copy(d.v).normalize()),d.spark=l}}event(t,e,n,i){if(this.budget(n),t.type==="impact"){let l=xr[t.mat]||xr.concrete;this.mark(t,l)}if(!this.dust.limit)return;let r=(t.x-e.player.x)**2+(t.z-e.player.z)**2;if(r>45**2)return;let o=(r>16**2?.51:1)*(n.particles??2),a=l=>sf(1,rf(l*o)),c=n.safe||n.reduced;if(t.type==="shot"){if(!i||c)return;let l=t.actor===e.player,h=(l?.15:.34)*(.85+.32*$e())*(1-.47*t.actor.aim);Ve.copy(i),Ve.x+=t.dx*.05,Ve.y+=t.dy*.05,Ve.z+=t.dz*.05,this.glow(Ve,h,.071,16760952,l?.94:1.7)}else if(t.type==="impact"){let l=xr[t.mat]||xr.concrete,h=new H(t.nx,t.ny,t.nz),u=t.mat==="metal";this.haze(t,h,a(t.glass?1.4:.82),l[1],t.glass?.83:u?.22:.55,u?.23:.49),this.fragments(t,h,a(t.glass?12:u?4:3.1),t.mat,l[0],c,t.surface),u&&!c&&this.glow(Ve.copy(t).addScaledVector(h,.034),.26,.11,16757849,.82)}else if(t.type==="hit"&&t.victim!==e.player){let l=new H().subVectors(t.actor,t);l.y+=t.actor.eye,l.normalize();let h=t.shield?nf:16767381;this.fragments(t,l,a(t.broke?6:2),"energy",h,c),t.shield&&this.glow(t,t.broke?.91:.45,.17,h,c?.38:1.24,2)}else if(t.type==="target"){let l=t.bonus?Q0:nf;this.fragments(t,ef,a(6),"energy",l,c),this.glow(t,1.48,.24,l,c?.48:1.81,2)}else t.type==="collision"&&t.speed>2.7?this.haze(t,ef,a(.56),(xr[t.mat]||xr.concrete)[1],.41,.29):t.type==="land"&&t.mat==="dirt"&&this.haze(t,ef,a(.95),xr.dirt[1],.47,.31)}drawMarks(){let t=this.marks;for(let e=0;e<t.limit;e++){let n=t.slots[e];if(n.life)if(n.link){let i=n.link;Ve.copy(n.p).applyQuaternion(i.quaternion).add(i.position),di.copy(i.quaternion).multiply(n.rot),t.draw(Va(Ve,di,n.width),n.color)}else t.draw(Va(n.p,n.rot,n.width),n.color)}t.flush()}particles(t,e,n,i){let r=e===this.chips,o=e===this.light;for(let a=0;a<e.limit;a++){let c=e.slots[a];if(c.age>=c.life)continue;let l=c.age/c.life;if(c.age+=n,r){let h=c.width*K0(4*(1-l));if(c.bounces<2){c.v.y-=9.81*n;let u=c.v.length(),d=u*n;vn.copy(c.v).normalize();let f=c.p,m=t.space.cast(f.x,f.y,f.z,vn.x,vn.y,vn.z,d+h);m.box?(Ve.set(m.nx,m.ny,m.nz),f.addScaledVector(vn,sf(0,m.distance-h)).addScaledVector(Ve,.002),c.v.reflect(Ve).multiplyScalar(.38),c.bounces++,c.spark&&(c.life=yr(c.life,c.age+.031))):f.addScaledVector(c.v,n)}c.spark?c.rot.setFromUnitVectors(_o,vn.copy(c.v).normalize()):c.bounces<2&&c.rot.setFromEuler(Ms.rotation.set(c.spinX*c.age,c.roll+c.spinY*c.age,c.turn*c.age)),e.draw(Va(c.p,c.rot,h,h*c.flat,h*c.length),c.color)}else{c.p.addScaledVector(c.v,n),di.copy(i.quaternion),Ms.quaternion.setFromAxisAngle(_o,c.roll+c.turn*c.age),di.multiply(Ms.quaternion);let h=o?(1-l)**1.85:c.strength*(1-l),u=c.width*(o?c.kind===2?.41+.76*l:1+.29*l:.25+l);e.draw(Va(c.p,di,u),c.color,h,o?c.kind:0)}}e.flush()}drawTargets(t,e,n){let i=this.targets,r=this.frame,o=t.time;t!==this.last&&(this.last=t,this.lastActive=new Float32Array(t.targets.length));for(let a of t.targets){if(!a.active){this.lastActive[a.id]=o;continue}let c=K0((o-this.lastActive[a.id])*9),l=a.radius*(.3+.7*c*c*(3-2*c)),h=vn.subVectors(e.position,a).normalize();di.setFromUnitVectors(_o,h);let u=Va(a,di,l),d=n.safe?1:1.18+.18*CM(4*o+a.id);Eh.set(a.bonus?Q0:nf),i.draw(u,Eh,d,+a.bonus),r.draw(u,Eh.set(a.bonus?16761966:8884888))}i.flush(),r.flush()}update(t,e,n,i){if(!t){this.last&&this.reset();return}this.budget(n),e=yr(e,.09),this.drawMarks();for(let r of[this.chips,this.light,this.dust])this.particles(t,r,e,i);this.drawTargets(t,i,n)}reset(){for(let t of this.all)t.reset();this.last=null}dispose(){this.reset();for(let t of this.all)t.dispose();this.root.removeFromParent()}};var UM={0:"jump",1:"crouch",2:"reload",3:"inspect",4:"prev",5:"next",6:"aim",7:"shoot",8:"score",9:"pause",10:"sprint"},bo=s=>({Mouse0:"LMB",Mouse1:"MMB",Mouse2:"RMB",WheelUp:"Wheel \u2191",WheelDown:"Wheel \u2193"})[s]||s.replace(/^Key|^Digit/,"").replace("Control","Ctrl").replace(/(Right|Left)$/," $1"),Ch=class{constructor(t,e,n){this.app=n,this.canvas=t,this.s=e,this.slot=2,this.pressedPad=[],this.reset();let i=(o,a,c,l)=>o.addEventListener(a,c,l),r=(o,a,c)=>{if(this.binding){if(o.preventDefault(),!a||o.repeat)return;if(c!=="Escape"&&/^[A-Za-z][A-Za-z0-9]{0,28}$/.test(c)){let h=e.bind,u=Object.keys(pi).find(d=>h[d]===c);u&&(h[u]=h[this.binding]),h[this.binding]=c}this.binding=null,n.bound();return}if(!n.playing){a&&c==="Escape"&&!o.repeat&&n.escape();return}if((o.ctrlKey&&["KeyR","KeyW","KeyT","KeyF","KeyS"].includes(c)||!o.metaKey)&&o.preventDefault(),o.repeat)return;if(c==="Escape"&&a){n.pause();return}let l=Object.keys(pi).find(h=>e.bind[h]===c);l&&this.set(l,a,c)};for(let o of["keydown","keyup"])i(window,o,a=>r(a,o==="keydown",a.code));for(let o of["mousedown","mouseup"])i(window,o,a=>r(a,o==="mousedown","Mouse"+a.button));i(window,"wheel",o=>{if(!o.deltaY)return;let a=o.deltaY>0?"WheelDown":"WheelUp";r(o,!0,a),r(o,!1,a)},{passive:!1}),i(window,"contextmenu",o=>o.preventDefault()),i(window,"mousemove",o=>{!n.playing||!this.fallback&&document.pointerLockElement!==t||this.turn(o.movementX,o.movementY)}),i(t,"click",()=>{n.playing&&this.fallback&&this.lock()}),i(document,"pointerlockchange",()=>{document.pointerLockElement===t?(this.fallback=!1,n.playing||this.release()):n.playing&&!this.fallback&&n.pause()}),i(document,"pointerlockerror",()=>{this.fallback=!0}),i(document,"visibilitychange",()=>{document.hidden&&n.pause(),n.audio.sync()}),i(window,"blur",()=>n.pause())}lock(){if(this.fallback=!1,!this.canvas.requestPointerLock){this.fallback=!0;return}try{this.canvas.requestPointerLock()?.catch(()=>{this.fallback=!0})}catch{this.fallback=!0}}release(){this.reset(),document.pointerLockElement===this.canvas&&document.exitPointerLock()}reset(){this.down={},this.tap={},this.run=this.duck=!1,this.x=this.y=0}sync(t){this.yaw=t.yaw,this.pitch=t.pitch,this.slot=t.weapon}turn(t,e){let n=this.s,i=22e-6*(1-(this.app.game?.player.aim||0)*.37);this.yaw-=t*i*n.xSens,this.pitch=Math.max(-1.48,Math.min(1.48,this.pitch-e*i*n.ySens*(n.invert?-1:1)))}set(t,e,n){var r;if(!this.app.playing)return;let i=(r=this.down)[t]??(r[t]=new Set);if(!e){i.delete(n);return}i.has(n)||(i.add(n),this.tap[t]=!0,t==="pause"&&this.app.pause(),t==="next"&&(this.slot=(this.slot+1)%4),t==="prev"&&(this.slot=(this.slot+3)%4),t.startsWith("slot")&&(this.slot=+t[4]-1),t==="sprint"&&(this.run=!this.run),t==="crouch"&&(this.duck=!this.duck))}pad(t){let e=navigator.getGamepads&&Array.from(navigator.getGamepads()).find(Boolean);if(!e&&!this.hasPad)return;this.hasPad=!!e;let n=this.s.padDead*.01,i=r=>Math.sign(r)*Math.max(0,Math.abs(r)-n)/(1-n);this.x=i(e?.axes[0]||0),this.y=i(e?.axes[1]||0),this.turn(i(e?.axes[2]||0)*t*1480,i(e?.axes[3]||0)*t*1230);for(let[r,o]of Object.entries(UM)){let a=e?.buttons[r]?.pressed||!1;a!==this.pressedPad[r]&&this.set(o,a,"Pad"+r),this.pressedPad[r]=a}}held(t){return!!this.down[t]?.size||!!this.tap[t]}input(){let t=i=>this.held(i),e=this.s,n={yaw:this.yaw,pitch:this.pitch,forward:t("forward")-t("back")-this.y,right:t("right")-t("left")+this.x,sprint:e.runToggle?this.run:t("sprint"),crouch:e.duckToggle?this.duck:t("crouch"),jump:t("jump"),shoot:t("shoot"),aim:t("aim"),reload:t("reload"),inspect:t("inspect"),slot:this.slot};return this.tap={},n}};var{min:tg,max:zM,random:Ss,sin:of,cos:Rh,hypot:OM}=Math,eg=["equipment","footsteps","ambience","music","interface"],ng={metal:[3020,628],glass:[6460,1810],wood:[1410,213],dirt:[835,88],tiles:[2460,364],concrete:[1920,124]},Ih=class{constructor(t){this.s=t,this.play=!1,this.voices=0,this.timer=0,this.limit=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}if(!window.AudioContext)return;let t=this.ctx=new AudioContext({latencyHint:"interactive"});this.out=t.createGain();let e=this.compressor=t.createDynamicsCompressor();this.out.connect(e).connect(t.destination),this.bus={};for(let n of eg)this.bus[n]=this.gain(0,this.out);this.music=new Audio("assets/score.mp3"),this.music.loop=!0,t.createMediaElementSource(this.music).connect(this.bus.music),this.music.play().catch(()=>{}),this.noise=this.buffer(2.5,()=>2*Ss()-1),this.send=this.gain(.24),this.rooms=[1.9,.71,.34].map((n,i)=>{let r=t.createConvolver();r.buffer=this.buffer(n,(a,c)=>(2*Ss()-1)*Math.pow(1-c,3.7)*(a<.016*t.sampleRate?0:1),2);let o=this.gain(i?0:1,this.out);return this.send.connect(r).connect(o),o});for(let n=0;n<3;n++){let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=[.75,.38,1][n];let r=t.createBiquadFilter();r.type=n===2?"bandpass":"lowpass",r.frequency.value=[192,54,1400][n],r.Q.value=[.7,5,1][n];let o=t.createStereoPanner();o.pan.value=[-.52,.16,.72][n];let a=this.gain([.18,.2,.017][n],o),c=t.createOscillator();c.frequency.value=.058+n*.09,c.connect(this.gain(a.gain.value*.45,a.gain)),c.start(),i.connect(r).connect(a),o.connect(this.bus.ambience),i.start(0,n*.3)}this.sync()}gain(t,e){let n=this.ctx.createGain();return n.gain.value=t,e&&n.connect(e),n}sync(t=this.play){if(this.play=t,!this.ctx)return;let e=this.ctx.currentTime,n=this.s;this.out.gain.setTargetAtTime(document.hidden?0:n.master*.01,e,.04),this.compressor.threshold.setTargetAtTime(n.compression?-22:-5,e,.03),this.compressor.ratio.setTargetAtTime(n.compression?5:2,e,.03);for(let i of eg)this.bus[i].gain.setTargetAtTime(n[i]*.01*(i==="music"?t?0:.43:1),e,.12)}buffer(t,e,n=1){let i=this.ctx,r=i.createBuffer(n,Math.floor(i.sampleRate*t),i.sampleRate);for(let o=0;o<n;o++){let a=r.getChannelData(o);for(let c=0;c<a.length;c++)a[c]=e(c,c/a.length)}return r}listen(t,e){if(!this.ctx)return;let n=t.player,i=this.ctx.listener,r=n.x,o=n.y+n.eye,a=n.z;i.positionX?(i.positionX.value=r,i.positionY.value=o,i.positionZ.value=a,i.forwardX.value=-of(n.yaw)*Rh(n.pitch),i.forwardY.value=of(n.pitch),i.forwardZ.value=-Rh(n.yaw)*Rh(n.pitch)):(i.setPosition(r,o,a),i.setOrientation(-of(n.yaw),0,-Rh(n.yaw),0,1,0)),this.limit=0;let c=t.map.room(r,o,a),l=c==="Track Hall"||c==="North Gallery"?0:c==="South Arcade"||c==="Storage"?1:2;this.room!==l&&(this.room=l,this.rooms.forEach((h,u)=>h.gain.setTargetAtTime(u===l?1:0,this.ctx.currentTime,.19))),(this.timer-=e)<0&&(this.timer=5+Ss()*9,this.playEvent({type:"room",x:r+Ss()*18-9,y:3,z:a+Ss()*18-9},t))}click(){this.playEvent({type:"click"})}playEvent(t,e){let n=this.ctx;if(!n||n.state!=="running")return;let i=e?.player,r=t.type,o=!e||r==="end"||r==="target"||i===t.actor&&r!=="impact"||i===t.victim;if(r==="hit"&&!o||r==="kill"&&!o||!o&&r==="inspect"||!o&&(this.limit++>=9||this.voices>84))return;let a=r==="click"||r==="end"||r==="target"||r==="spawn"||r==="kill"||r==="hit",c=a?"interface":r==="step"||r==="jump"||r==="land"?"footsteps":r==="room"?"ambience":"equipment",l=this.bus[c],h=this.gain(1),u=n.currentTime,d=h;if(!o){let b=t.x-i.x,T=t.y-i.y-i.eye,E=t.z-i.z,x=OM(b,T,E)||.01;if(x>36||(r==="step"||r==="collision")&&x>18)return;let v=e.ray(i.x,i.y+i.eye,i.z,b/x,T/x,E/x,x)<x-.36,M=n.createBiquadFilter();M.frequency.value=v?640:zM(2300,15e3-x*350),M.Q.value=.6,h.gain.value=v?.29:.86;let w=n.createPanner();w.panningModel=this.s.hrtf?"HRTF":"equalpower",w.refDistance=2.7,w.rolloffFactor=1.18,w.setPosition(t.x,t.y,t.z),d=h.connect(M).connect(w)}d.connect(l),a||d.connect(this.gain(this.s[c]*.01,this.send));let f=.915+Ss()*.17,m=(b,T,E,x,v,M=0,w=.002)=>{let S=u+M,A,I;b?(A=I=n.createOscillator(),A.type=b):(A=n.createBufferSource(),A.buffer=this.noise,I=n.createBiquadFilter(),I.type="lowpass",I.Q.value=.8,A.connect(I)),I.frequency.setValueAtTime(T*f,S),I.frequency.exponentialRampToValueAtTime(E*f,S+x);let C=this.gain(1e-5,h);C.gain.setValueAtTime(1e-5,S),C.gain.linearRampToValueAtTime(v,S+w),C.gain.exponentialRampToValueAtTime(1e-5,S+x),I.connect(C),A.start(S,b?0:Ss()),A.stop(S+x+.01),this.voices++,A.onended=()=>{this.voices--,A.disconnect(),C.disconnect()}},y=(b=152,T=.17,E=0)=>m("sine",b,b*.45,.135,T,E),g=(b,T,E,x=0,v=.002)=>m(null,b,b*.31,T,E,x,v),[p,_]=ng[t.mat]||ng.concrete;switch(r){case"click":g(2680,.05,.11),y(570,.05);break;case"shot":{let b=[374,510,259,180][t.weapon];g(11400,.085,.58),g(2450,.38,.84,.005),m("triangle",b,43,.25,.44),m("sine",b*4.1,146,.092,.125),g(910,.68,.48,.038,.021),g(6500,.08,.155,.058);break}case"impact":case"collision":{let b=r==="collision"?tg(.35,.048*t.speed):.45;if(g(p*2,.14,b),m("sine",_,_*.88,t.mat==="metal"?.48:.155,.28*b),t.glass)for(let T=0;T<6;T++){let E=1780+Ss()*3300;m("sine",E,E*.88,.34,.095,.034*T),g(8200,.19,.24,.052*T)}break}case"step":case"land":case"jump":{let b=r==="land"?1.15:r==="jump"?.45:tg(.88,.15+t.speed*.105);y(_*.24+89,.18*b),g(p,.19,.45*b,0,.006),g(1120,.29,.31*b,.046,.014),t.mat==="metal"&&m("sine",350,318,.42,.073*b);break}case"reload":case"swap":case"inspect":g(1600,.37,.28,0,.04),g(5780,.092,.19,.105),y(340,.1,.12),r==="reload"&&(m("sine",172,610,.63,.051,.28,.29),g(4010,.16,.26,.8),y(310,.15,.85));break;case"hit":{let b=t.victim===i;g(b?610:3230,.14,.26),m("sine",b?215:1050,b?52:820,.11,b?.27:.088),t.broke&&m("triangle",1900,124,.24,.125);break}case"target":case"kill":case"spawn":case"end":{let b=r==="kill"&&t.victim===i||r==="end"&&!t.result.won,T=r==="target"?580+t.combo*92:b?280:680;m("sine",T,b?84:T*1.5,.28,.13),g(1880,.32,.11),r==="end"&&m("sine",b?138:840,b?66:910,.86,.12,.21);break}case"room":m("sine",367,282,1.12,.08,0,.12),g(2700,.5,.21)}}};var ie=s=>document.getElementById(s),kM={arrow:"M3 12h17m-7-7 7 7-7 7",back:"M21 12H4m7 7-7-7 7-7",rules:"M5 5h14l3 7-3 7H5l-3-7 3-7Z M7 12h5m-2.5-2.5v5 M15 13h.5m1.5-2h.5",controls:"M2 5h20v14H2zM5 9h.5M9 9h.5M13 9h.5M17 9h.5M5 12h.5M9 12h.5M13 12h.5M17 12h.5M8 15.3h8",visual:"M2 4h20v13H2zM12 17v3m-5 0h10",audio:"M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",stats:"M4 19V9m6 10V4m6 15v-7m5 7H2",exit:"M10 5H4v14h6m-1-7h12m-5 5 5-5-5-5",benchmark:"M4 18a10 10 0 1 1 16 0M12 14l5-6M4 13h2m12 0h2M12 6v1M6 8l1 1",close:"M5 5 19 19M19 5 5 19",full:"M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"},vr=s=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+kM[s]+'"/></svg>',Ph={rules:"Game modes",visual:"Graphics",controls:"Controls",audio:"Audio",benchmark:"Benchmark",stats:"Statistics"},Ha={ffa:"Free-for-all",team:"Team arena",target:"Target challenge"},VM={ffa:"Every player scores individually. Reach the score limit first or lead when time runs out.",team:"You are on the blue team. Your side has one more player. Tags score for the whole team.",target:"Hit moving orbs within 2.7 seconds of each other for up to 5\xD7 points. Gold orbs score double. Beat your goal before time runs out."},ig={size:"Display",texture:"Materials",lighting:"Light and shadows",particles:"Effects and simulation",grain:"Camera processing",xSens:"Input",fov:"Body camera",reduced:"Accessibility"},HM={shoot:"Fire",aim:"Focus",reload:"Recharge",inspect:"Inspect",score:"Scoreboard",slot1:"Vela 9",slot2:"Kestrel",slot3:"Axis C",slot4:"Meridian",prev:"Previous",next:"Next"},wo=(s,t)=>'<button class="primary" data-do="'+s+'">'+t+vr("arrow")+"</button>",Lh=(s,t)=>'<button class="quiet" data-do="'+s+'">'+t+"</button>",sg=(s,t,e)=>'<div class="segment">'+Object.entries(t).map(([n,i])=>"<button data-"+s+'="'+n+'" class="'+(String(e)===n?"selected":"")+'">'+i+"</button>").join("")+"</div>",Fh=s=>'<div class="data">'+Object.entries(s).map(([t,e])=>"<div><span>"+t+"</span><strong>"+e+"</strong></div>").join("")+"</div>",ag=s=>Math.floor(s/60)+"m "+Math.floor(s%60)+"s",af=s=>s.shots?Math.round(100*s.hits/s.shots)+"%":"\u2014",Nh=s=>[Math.floor(s/60),s%60].map(t=>String(t).padStart(2,"0")).join(":"),Ga=s=>s.preset===0?4:s.preset===1?8:12,Dh=ie("menu"),Ii=ie("panel"),rg=ie("hud");function GM(s,t){let[e,n,i]=ts.visual[s]||ts.rules[s]||ts.controls[s]||ts.audio[s],r=t[s],o;if(n===!0)o='<input type="checkbox" '+(r?"checked":"")+">";else if(Wh(n))o='<div class="slider"><input type="range" min="'+n[0]+'" max="'+n[1]+'" step="'+n[2]+'" value="'+r+'"><output>'+r+"</output></div>";else{let a=Gh(s,n);o="<select>"+n.map((c,l)=>{let h=a==null?c:l+a;return'<option value="'+h+'" '+(r===h?"selected":"")+(s==="bots"&&c>Ga(t)?" disabled":"")+">"+(s==="duration"?ag(c):c)+"</option>"}).join("")+"</select>"}return(ig[s]?"<h2>"+ig[s]+"</h2>":"")+'<label class="row"><div>'+e+(i?"<small>"+i+"</small>":"")+"</div>"+o.replace(/<(input|select) /,'<$1 data-setting="'+s+'" ').replace("<select>",'<select data-setting="'+s+'">')+"</label>"}function cf(s){return"<table><tr><th>Player</th><th>Points</th><th>Outs</th><th>Accuracy</th></tr>"+[...s.actors].sort((t,e)=>e.score-t.score||t.deaths-e.deaths).map(t=>'<tr class="'+(t.id?"":"me")+'"><td>'+(s.team?t.team?"B / ":"A / ":"")+t.name+"</td><td>"+t.score+"</td><td>"+t.deaths+"</td><td>"+af(t)+"</td></tr>").join("")+"</table>"}var og;function lf(s){ie("toast").textContent=s,clearTimeout(og),og=setTimeout(()=>{ie("toast").textContent=""},3300)}var Bh=class{constructor(t){this.app=t,this.s=t.s,document.addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;t.audio.unlock(),t.audio.click();let{do:i,mode:r,tier:o,bind:a}=n.dataset;if(a){t.keys.binding=a,n.textContent="Press a key",n.classList.add("wait");return}if(r){this.s.mode=r,this.draw("rules"),t.store();return}if(o){Object.assign(this.draft,Cs(+o)),this.draw("visual");return}i in Ph?this.draw(i):i==="close"?t.escape():i==="apply"?(Object.assign(this.s,this.draft),this.discard(),t.apply(),this.home()):i==="play"?t.start():i==="leave"?t.main():i==="run"?t.measure():i==="reset"?(this.s.bind={...pi},this.draw("controls"),t.store()):i==="recommend"?(Object.assign(this.s,Cs(this.s.bench.tier)),t.apply(),this.home()):i==="full"&&(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>lf("Full screen unavailable"))}),Ii.addEventListener("input",e=>{let n=e.target,i=n.dataset.setting;if(!i)return;let r=this.page==="visual"?this.draft:this.s;if(r[i]=n.type==="checkbox"?n.checked:isNaN(+n.value)?n.value:+n.value,n.type==="range"&&(n.nextElementSibling.textContent=n.value),this.page==="visual"&&i in Cs(3)&&(r.preset=-1,Ii.querySelector(".selected")?.classList.remove("selected")),this.page==="visual"){this.info();return}this.page==="audio"&&t.audio.sync(),i==="scaleUI"&&this.scale(),t.store()}),this.scale()}info(){let t=this.draft,e=Math.min(innerHeight*devicePixelRatio,t.size==="Native"?2160:t.size),n=Math.round(e*innerWidth/innerHeight),i=Math.min(t.scale*.01,Math.sqrt(96e5/(n*e)));ie("spec").innerHTML="WebGL 2 \xB7 "+(this.app.caps.hdr?"HDR pipeline":"Standard range")+" \xB7 Display sync<br>Output "+n+" \xD7 "+Math.round(e)+" \xB7 Internal "+Math.round(n*i)+" \xD7 "+Math.round(e*i)+(t.dynamic?" maximum":"")}discard(){this.draft=null}scale(){document.documentElement.style.setProperty("--scale",this.s.scaleUI*.01)}home(){this.page="",this.hide(),Dh.hidden=!1;let t=this.s,e=this.app.game,n=Object.keys(Ph).filter(r=>!e||r!=="rules"&&r!=="benchmark"),i=e?"Paused":"Standby";Dh.innerHTML='<div class="top"><i class="lamp"></i>CAM 01 <b>/</b> '+i+'<time id="now"></time><button data-do="full" title="Full screen" aria-label="Full screen">'+vr("full")+'</button></div><div class="stack"><div class="kicker"><span class="mark"></span>Bodycam arena</div><div class="word">RAWFRAME</div><nav>'+wo("play",e?"Resume":"Play")+n.map(r=>'<button data-do="'+r+'">'+vr(r)+Ph[r]+"</button>").join("")+(e?'<button data-do="leave">'+vr("exit")+"End match</button>":"")+'</nav></div><div class="foot"><a href="https://ptggergh.github.io/Gamez/">'+vr("back")+' Exit to Gamez</a></div><div class="place"><div>The Foundry</div><small>'+Ha[t.mode]+" <em>/</em> "+(t.mode==="target"?t.limit+" pts":Math.min(t.bots,Ga(t))+" AI")+" <em>/</em> "+Nh(t.duration)+"</small></div>",this.tick()}tick(){ie("now")&&(ie("now").textContent=new Date().toTimeString().slice(0,8))}hide(){Dh.hidden=rg.hidden=Ii.hidden=!0,Ii.className="",this.page=""}draw(t){this.page=t,Ii.hidden=!1,Ii.className="",Dh.hidden=!0,rg.hidden=!0;let e=this.app,n=e.game,i=t==="visual"?this.draft??(this.draft={...this.s}):this.s,r=Ph[t],o="",a=Lh("close",vr("back")+" Back"),c=wo("close","Done");if(t in ts){let l=Object.keys(ts[t]).filter(h=>h!=="mode"&&(i.mode!=="target"||!["bots","reaction","accuracy","respawn"].includes(h)));t==="rules"?(i.bots=Math.min(Ga(i),i.bots),o=sg("mode",Ha,i.mode)+"<p>"+VM[i.mode]+"</p>",c=wo("play","Play")):t==="visual"&&(o=sg("tier",So,i.preset)+'<div id="spec">'+e.details()+"</div>",c=wo("apply","Apply")),o+=l.map(h=>GM(h,i)).join(""),t==="visual"&&(o+="<p>Display sync follows the browser. Volumetric lighting needs shadows. Potato supports up to four bots, Low up to eight.</p>"),t==="controls"&&(a=Lh("reset","Reset bindings"),o+="<h2>Key bindings</h2><p>Select an action, then press a key, mouse button or scroll the wheel. Assigning a key already in use swaps the two actions. Escape cancels.</p>"+Object.entries(pi).map(([h])=>'<div class="row"><div>'+(HM[h]||h[0].toUpperCase()+h.slice(1))+'</div><button class="key" data-bind="'+h+'">'+bo(i.bind[h])+"</button></div>").join("")+"<h2>Controller</h2><p>Left stick moves, right stick looks. Use the triggers to focus and fire, bumpers to cycle, A to jump, B to crouch, X to recharge and Y to inspect. Press the left stick to sprint, View for scores and Menu to pause.</p>")}else if(t==="benchmark"){c=wo("run","Run benchmark");let l=i.bench;o='<p>A 12-second sweep of The Foundry at your current resolution and graphics settings. Keep this tab in focus. Dynamic scaling and the FPS cap are suspended during the test.</p><div id="spec">'+e.details()+"</div>",l&&(o+="<h2>Last run</h2>"+Fh({"Mean FPS":l.fps,"1% low":l.low,"95th percentile":l.p95+" ms",Resolution:l.width+"\xD7"+l.height,"Est. GPU use":l.mb+" MB",Suggested:So[l.tier]})+"<p>Approximate resource use includes mesh, texture and render buffers. Performance during matches can vary with bot count.</p>",a=Lh("recommend","Use "+So[l.tier]))}else if(t==="stats"){let l=i.stats;o="<h2>Completed matches</h2>"+Fh({Matches:l.matches,Wins:l.wins,Time:ag(l.seconds),Tags:l.kills,Outs:l.deaths,Accuracy:af(l)})+"<h2>Best personal scores</h2>"+Fh({"Free-for-all":l.ffa,"Team arena":l.team,"Target challenge":l.target}),c=""}else t==="result"&&(r=n.result.title,a=Lh("leave","Main menu"),c=wo("play","Play again"),o="<p>"+Ha[i.mode]+" &nbsp; / &nbsp; "+n.result.reason+"</p>"+Fh({Points:n.player.score,Accuracy:af(n.player),Time:Nh(Math.floor(n.time))})+(n.challenge?"":cf(n)));Ii.innerHTML='<div role="dialog" aria-label="'+r+'" class="sheet"><header><h1>'+r+'</h1><button class="back" data-do="'+(t==="result"?"leave":"close")+'" aria-label="Close">'+vr("close")+'</button></header><div class="body">'+o+"</div><footer>"+a+c+"</footer></div>",t==="visual"&&this.info()}measuring(){this.hide(),Ii.hidden=!1,Ii.className="running",Ii.innerHTML='<div class="bench"><h1>Benchmark</h1><div class="line"><i></i></div><div class="meta">Keep this window active \xB7 Esc cancels</div></div>'}};function cg(s){let t=s.r,e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info");return{gpu:n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTexture:t.capabilities.maxTextureSize,aniso:t.capabilities.getMaxAnisotropy(),hdr:s.lens.hdr,parallel:!!e.getExtension("KHR_parallel_shader_compile")}}function WM({scene:s,r:t,lens:e,sun:n,probe:i}){let r=new Set,o=new Set;s.traverse(c=>{if(c.geometry&&r.add(c.geometry),c.material)for(let l of Array.isArray(c.material)?c.material:[c.material])for(let h of Object.values(l))h?.isTexture&&o.add(h)});let a=0;for(let c of r)for(let l of[...Object.values(c.attributes),c.index])a+=l?.array?.byteLength||0;for(let c of o)a+=(c.image?.width||0)*(c.image?.height||0)*4*(c.generateMipmaps?4/3:1);return a+=e.width*e.height*((e.hdr?8:4)*3.12+8),a+=e.width*e.height*e.main.samples*(e.hdr?24:16)+5400*108*4,a+=t.domElement.width*t.domElement.height*8,a+=n.shadow.map?.width**2*8||0,i&&(a+=i.width*i.height*16),Math.round(a/1048576)}var hf=s=>Math.round(s*10)/10;function uf(s){let t=[...s].sort((i,r)=>i-r),e=i=>i.reduce((r,o)=>r+o,0)/i.length,n=1e3/e(t.slice(-Math.ceil(t.length*.01)));return{fps:hf(1e3/e(t)),low:hf(n),p95:hf(t[Math.floor((t.length-1)*.95)])}}function lg(s,t){let e=uf(t),{width:n,height:i}=s.lens,r=s.s,o=WM(s),a=r.preset>=0?r.preset:r.geometry<2?1:r.geometry===2?3:4,c=Math.min(120,r.target),l=Math.min(e.fps/c,1350/(e.p95*c)),h=l<.35?-3:l<.62?-2:l<.83?-1:l>1.45&&e.low>c&&o<700?1:0,u=Math.min(5,Math.max(0,a+h-(o>1200?1:0)));return{...e,width:n,height:i,mb:o,tier:u,time:Date.now()}}var Ts=(s,t)=>{let e=ie(s);e.innerHTML!==t&&(e.innerHTML=t)},qM={shot:"Discharge",step:"Footsteps",land:"Landing",reload:"Recharging",swap:"Equipment change",hit:"Shield hit",kill:"Player out",spawn:"Respawn",target:"Orb collected"},Uh=class{reset(){this.bearing=this.confirm=this.notice=this.caption=this.next=0,ie("hud").hidden=!1,ie("death").textContent="",ie("board").hidden=!0,this.tip=5.8}event(t,e,n){let i=e.player,r=t.type,o=e.time;if(r==="hit"&&t.victim===i){let u=Math.atan2(t.actor.x-i.x,i.z-t.actor.z);this.angle=u,this.bearing=o+.72}if(t.actor===i&&((r==="hit"||r==="target")&&(this.confirm=o+.175,ie("confirm").style.borderColor=t.shield?"#86eaff":"#fff"),(r==="kill"||r==="target"||t.broke)&&(this.notice=o+1.02,Ts("notice",r==="kill"?"+1 &nbsp; "+t.victim.name:r==="target"?"+"+t.points+" &nbsp; "+(t.bonus?"Bonus":"Orb"):"Shield down"))),!n.subtitles)return;let a=t.actor===i||t.victim===i,c=Math.hypot(t.x-i.x,t.z-i.z);if(!a&&(c>14||this.caption>o+.5))return;let l=t.glass?"Glass break":r==="hit"&&!t.shield?"Hit":qM[r];if(!l||a&&r==="step")return;let h=Math.cos(i.yaw)*(t.x-i.x)-Math.sin(i.yaw)*(t.z-i.z);this.caption=o+.95,ie("caption").textContent=l+(a?"":Math.abs(h)<1?" \xB7 nearby":h>0?" \xB7 right":" \xB7 left")}update(t,e,n){let i=t.player,r=t.time,o=Nh(Math.ceil(Math.max(t.options.duration-r,0)));if(ie("hud").classList.toggle("alt",e.teamColors),ie("bearing").style.opacity=Math.max(0,Math.min(1,(this.bearing-r)*2)),ie("bearing").style.transform="rotate("+((this.angle||0)+i.yaw)+"rad)",ie("injury").style.opacity=i.hurt*(e.safe?.16:.75),ie("confirm").style.opacity=+(r<this.confirm),ie("notice").hidden=r>this.notice,ie("caption").hidden=!e.subtitles||r>this.caption,ie("aim").hidden=i.dead,ie("dot").hidden=!e.cross,ie("board").hidden=!n.held("score"),r<this.next)return;this.next=r+.067,ie("board").hidden||Ts("board","<div><h1>"+Ha[t.options.mode]+"</h1>"+cf(t)+"</div>"),Ts("where",t.map.room(i.x,i.y,i.z));let a=t.options.limit,c=t.team?"<b>A "+t.scores[0]+"</b> &nbsp; "+o+" &nbsp; <em>"+t.scores[1]+" B</em><span>First to "+a+"</span>":o+"<span>"+i.score+" / "+a+(t.challenge?" &nbsp; \xD7"+t.combo:" &nbsp; Lead "+t.leader.score)+"</span>";Ts("score",c),Ts("health",t.challenge?"<small>Best</small><strong>"+Math.max(i.score,e.stats.target)+"</strong>":"<strong><u>+</u>"+Math.ceil(i.hp)+" &nbsp;<span>\u25C7 "+Math.ceil(i.shield)+"</span></strong><small>"+(i.protection>0?"Protected":t.team?"Team A":"Health / Shield")+"</small>"),Ts("kit","<strong>"+String(i.ammo).padStart(2,"0")+"</strong><span> / "+go[i.weapon].capacity+"</span><small>"+(i.reload?"Recharging "+Math.floor(i.reload*100)+"%":go[i.weapon].name)+"</small>"),Ts("death",i.dead?"Reconnecting &nbsp; "+i.respawn.toFixed(1)+" s":"");let l=e.bind;Ts("hint",n.fallback?"Click to capture mouse \xB7 Esc to pause":r<this.tip?(t.challenge?"Chain orbs \xB7 Amber scores double":t.team?"Team A \xB7 Tag the warm-colored team":bo(l.inspect)+" Inspect \xB7 "+bo(l.reload)+" Recharge \xB7 "+bo(l.score)+" Scores")+" \xB7 Esc Pause":"")}};var Qi=(s,t)=>{ie("status").textContent=s,document.querySelector("#load i").style.width=t+"%"},zh=()=>new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),df=1/120,Wa=ie("screen"),ff=class{constructor(){this.s=bf(),this.hud=new Uh,this.audio=new Ih(this.s),this.ui=new Bh(this),this.keys=new Ch(Wa,this.s,this),this.muzzle=new H,this.playing=!1,this.game=null,this.bench=null,this.instant=!0,this.frames=[],this.accum=0,this.pan=0,this.last=0,this.lastClock=0,this.next=0,this.frame=this.frame.bind(this)}async launch(){let t=this.studio=new ql(Wa,this.s);this.caps=cg(t);let e=!1;try{e=!!localStorage.getItem("gamez.rawframe.1")}catch{}!e&&(!this.caps.hdr||/swiftshader|llvmpipe/i.test(this.caps.gpu))&&Object.assign(this.s,Cs(0),{size:540}),Qi("Loading surfaces",8),await t.load(Gm,r=>Qi("Loading surfaces",8+50*r)),Qi("Preparing the Foundry",67),await zh(),this.actors=new Sh(t.scene,t.cam),this.fx=new Ah(t.scene),Qi("Calibrating camera",81),await zh();let n=new Na(t.map,{...this.s,bots:2});t.follow(n.player,.01,!0),this.actors.update(n,.016,this.s,t.motion),await t.warm(this.actors.view);let i=n.actors[1];Object.assign(i,{x:11,y:0,z:5.8,aim:.5,yaw:2.1});for(let r of[0,1,3,2]){n.player.weapon=i.weapon=r,n.player.kick=r===0?1:0,n.time+=.12,this.actors.update(n,.1,this.s,t.motion);for(let o of this.fx.all)o.mesh.visible=!0,o.mesh.count=1;t.render(.016,!0)}this.fx.reset(),this.actors.update(null,.016,this.s,t.motion),n.dispose(),t.hero(0),t.render(.02,!1),Qi("Ready",100),await Promise.all([zh(),document.fonts.ready]),ie("load").hidden=!0,this.ui.home(),window.addEventListener("resize",()=>t.resize()),Wa.addEventListener("webglcontextlost",()=>{this.pause(),ie("load").hidden=!1,Qi("Graphics interrupted \xB7 Reload to reconnect",0)}),requestAnimationFrame(this.frame)}details(){let t=this.studio,e=this.caps;return"WebGL 2 \xB7 "+(e.hdr?"HDR pipeline":"Standard range")+" \xB7 "+e.aniso+"\xD7 max filtering<br>Output "+Wa.width+" \xD7 "+Wa.height+" \xB7 Internal "+t.lens.width+" \xD7 "+t.lens.height+" \xB7 Display sync"}store(){wf(this.s)||lf("Local saving unavailable")}async apply(){this.store(),this.compiling=!0,ie("load").hidden=!1,Qi("Applying graphics",53),await zh();try{this.studio.apply(),Qi("Preparing shaders",84),await this.studio.warm()}finally{this.compiling=!1,ie("load").hidden=!0}this.game&&(this.game.options.physics=this.s.physics),this.last=0,this.frames=[]}bound(){this.store();let t=document.querySelector("#panel .body"),e=t.scrollTop;this.ui.draw("controls"),document.querySelector("#panel .body").scrollTop=e}start(){if(this.compiling||this.playing||this.bench)return;let t=this.s,e=this.studio;if(this.audio.unlock(),this.keys.lock(),this.ui.hide(),!this.game||this.game.ended){this.clearGame();let n=this.game=new Na(e.map,{...t,bots:Math.min(t.bots,Ga(t))},i=>this.event(i));this.hud.reset(),this.keys.sync(n.player),this.audio.listen(n,0),this.instant=!0,this.store()}this.last=0,this.next=0,this.playing=!0,this.accum=0,ie("hud").hidden=!1,this.audio.sync(!0)}clearGame(){this.fx.reset(),this.actors.update(null,.01,this.s,this.studio.motion),this.game?.dispose(),this.game=null}main(){this.playing=!1,this.audio.sync(!1),this.keys.release(),this.clearGame(),this.ui.home()}pause(){if(this.bench){this.stopBench(!1);return}this.playing&&(this.playing=!1,this.keys.release(),this.audio.sync(!1),this.ui.home())}escape(){if(this.bench)return this.stopBench(!1);if(this.ui.page==="result")return this.main();this.ui.page?(this.ui.page==="visual"&&this.ui.discard(),this.store(),this.ui.home()):this.game&&!this.game.ended&&this.start()}event(t){let e=this.game,n=e.player;t.type==="spawn"&&t.actor===n&&(this.keys.sync(n),this.instant=!0);let i;t.type==="shot"&&(i=this.actors.muzzle(t.actor,this.muzzle),t.actor===n&&this.studio.pulse(i)),this.fx.event(t,e,this.s,i),this.audio.playEvent(t,e),this.hud.event(t,e,this.s)}finish(){let t=this.game,e=this.s.stats;this.playing=!1,this.keys.release(),this.audio.sync(!1),e.matches++,e.wins+=+t.result.won,e.seconds+=Math.floor(t.time);for(let n of["kills","deaths","shots","hits"])e[n]+=t.player[n];e[t.options.mode]=Math.max(e[t.options.mode],t.player.score),this.store(),this.ui.draw("result")}measure(){this.studio.apply(),this.bench={times:[],elapsed:0},this.ui.measuring(),this.last=this.next=0}stopBench(t){t&&(this.s.bench=lg(this.studio,this.bench.times),this.store()),this.bench=null,this.ui.draw("benchmark")}frame(t){if(requestAnimationFrame(this.frame),this.compiling||document.hidden){this.last=this.next=0;return}let e=this.s,n=this.studio,i=this.game,r=this.bench,o=r?0:typeof e.limitFPS=="number"?e.limitFPS:0,a=r?0:this.playing?o?1e3/o:0:1e3/Math.min(o||60,60);if(this.next>t+.75&&a)return;this.next=a?Math.max(this.next+a,t):0,a&&this.next===t&&(this.next+=a);let c=this.last?t-this.last:16.66;this.last=t;let l=Math.min(c*.001,.125);if(r)r.elapsed+=c,r.elapsed>1500&&r.times.push(c),n.hero(r.elapsed*.001,!0),document.querySelector(".bench i").style.width=Math.min(100,r.elapsed/135)+"%",r.elapsed>=13500&&r.times.length>1&&this.stopBench(!0);else if(this.playing){if(this.keys.pad(l),!this.playing)return;for(this.accum+=l;this.accum>=df&&!i.ended;)i.step(df,this.keys.input()),this.accum-=df;n.follow(i.player,l,this.instant,this.accum),this.instant=!1,this.actors.update(i,l,e,n.motion),this.fx.update(i,l,e,n.cam),this.audio.listen(i,l),this.hud.update(i,e,this.keys),i.ended&&this.finish()}else i||(this.pan+=l,n.hero(this.pan));if(t-this.lastClock>480){this.lastClock=t,this.ui.tick();let h=uf(this.frames.length?this.frames:[c]);ie("fps").textContent=e.overlay?Math.round(h.fps)+" FPS  /  "+(1e3/h.fps).toFixed(1)+" MS":"",this.frames=[]}this.frames.push(c),!r&&this.playing&&n.adapt(c),n.render(l,!!i&&!i.player.dead)}},XM=new ff;XM.launch().catch(s=>{console.error(s),Qi("Unable to start \xB7 Check WebGL 2 and reload",0);let t=document.createElement("a");t.href="../../",t.textContent="Exit to Gamez",ie("status").after(t)});})();
