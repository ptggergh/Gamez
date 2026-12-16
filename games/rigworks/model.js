'use strict';
const T=THREE, $=s=>document.querySelector(s), PI=Math.PI, vec=(...v)=>new T.Vector3(...v);
let renderer,camera,studio,rig,rotors=[],textures=new Map(),yaw=.46,tilt=.255,zoom=1,drag=null,dirty=true;
const pane=()=>$('#scene'),white=0xf0f4fc,steel=0x7b8ba7,ink=0x121624;
const wireView=()=>mode=='wire';
function at(p,m,x,y,z){p.add(m);m.position.set(x,y,z);return m}
function group(p,...v){return at(p,new T.Group(),...v)}
function basic(color,options){return new T.MeshBasicMaterial({color,...options})}
function metal(color){return new T.MeshPhongMaterial({color,specular:0x444455,shininess:38})}
function mesh(p,g,c,...v){return at(p,new T.Mesh(g,c?.isMaterial?c:metal(c)),...v)}
function box(p,c,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function disk(p,c,x,y,z,r,d=.02){
 let o=mesh(p,new T.CylinderGeometry(r,r,d,48),c,x,y,z);o.rotation.x=PI/2;return o
}
function ring(p,c,x,y,z,r,d){
 return mesh(p,new T.TorusGeometry(r,d,8,64),c,x,y,z)
}
function tex(id,paint,w=512,h=512){
 if(textures.has(id))return textures.get(id);
 const el=document.createElement('canvas');el.width=w;el.height=h;
 let ctx=el.getContext('2d');paint(ctx,w,h);
 let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 textures.set(id,t);return t
}
function decal(p,map,x,y,z,w,h,alpha=1){
 return mesh(p,new T.PlaneGeometry(w,h),basic(0xffffff,{map,transparent:true,opacity:alpha,depthWrite:false}),x,y,z)
}
function stamp(p,msg,x,y,z,w,h,color='#fff',bg=''){
 const ta=tex(msg+color+bg,(c,a,b)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,a,b)}
 c.fillStyle=color;c.font='bold 91px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(msg,a*.5,b*.54,a*.96)},Math.max(128,round(128*w/h)),128);
 return decal(p,ta,x,y,z,w,h)
}
function fade(p,x,y,z,w,h,c,opacity=1){
 let o=decal(p,tex('halo',(ctx)=>{let g=ctx.createRadialGradient(256,256,0,256,256,256);for(let [n,a] of [[0,1],[.26,.68],[.62,.24],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+a+')');ctx.fillStyle=g;ctx.fillRect(0,0,512,512)}),x,y,z,w,h,opacity);
 o.material.color.set(c);if(c!==0)o.material.blending=T.AdditiveBlending;
 return o
}
function tube(p,c,points,r,steps=32){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(x=>vec(...x))),steps,r,8,false),c,0,0,0)
}
function dispose(root){
 if(!root)return;
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});root.removeFromParent()
}
function fan(parent,x,y,z,size,color,secondary,axis=0){
 const f=group(parent,x,y,z);f.scale.setScalar(size);
 if(axis==1)f.rotation.x=PI/2;if(axis==2)f.rotation.y=PI/2;
 box(f,0x313643,0,0,-.05,.993,.993,.12);
 disk(f,ink,0,0,.014,.481);
 let glow=basic(color);
 ring(f,glow,0,0,.05,.443,.021);
 ring(f,basic(0xf5fdff),0,0,.054,.458,.005);
 ring(f,basic(secondary),0,0,.045,.408,.011);
 let rotor=decal(f,tex('rotor'+color+secondary,(c)=>{
  c.translate(256,256);
  for(let i=0;i<9;i++){
   c.rotate(2*PI/9);let g=c.createRadialGradient(0,0,25,0,0,225);
   g.addColorStop(0,color);g.addColorStop(.36,secondary);g.addColorStop(.8,color);g.addColorStop(1,'#e4f9ff');
   c.fillStyle=g;c.beginPath();c.moveTo(-32,45);c.bezierCurveTo(-83,98,-107,146,-85,195);c.quadraticCurveTo(-31,217,37,208);c.bezierCurveTo(70,199,18,169,22,50);c.closePath();c.fill();
   c.strokeStyle='#fff9';c.lineWidth=2;c.stroke()
  }
 }),0,0,.06,1,1,.83);
 rotors.push(rotor);
 disk(f,steel,0,0,.08,.149,.07);disk(f,0x1d2031,0,0,.123,.138);
 ring(f,basic(secondary),0,0,.14,.115,.006);
 for(let i=-1;i<2;i++)box(f,white,i*.039,0,.14,.019,.082,.01).rotation.z=-.4;
 for(let i of [-1,1])for(let j of [-1,1])disk(f,steel,.437*i,.437*j,.023,.025);
 fade(f,0,0,.15,1.68,1.68,color,.37)
}
function vent(p,x,y,z,w,h,color='#101727'){
 let map=tex('vent'+color,(c)=>{c.fillStyle=color;for(let i=0;i<68;i++)for(let j=0;j<17;j++){
 c.beginPath();c.arc(i*7.5+4,j*7.5+4,2.52,0,PI*2);c.fill()}},512,128);
 return decal(p,map,x,y,z,w,h,.83)
}
function board(p,m,led,ice){
 const {b,u,r,g,d,h}=unpack(m);
 const base=group(p,0,0,-.49);
 if(b){
 box(base,0x161924,-.6,.16,-.04,2.32,2.71,.08);
 let pcb=tex('pcb',(c,w,h)=>{
  c.fillStyle='#191d27';c.fillRect(0,0,w,h);
  let state=3277,random=()=>((state=state*16807%2147483647)/2147483647);
  for(let i=0;i<190;i++){
   let x=random()*w,y=random()*h;
   c.strokeStyle=i%6?'#3b4251':'#817560';c.lineWidth=.9;c.beginPath();c.moveTo(x,y);c.lineTo(x+36,y);c.lineTo(x+56,y-20);c.lineTo(x+56,y-60);c.stroke();
   c.fillStyle=i%4?'#090e16':'#a2a7ad';c.fillRect(x,y,random()*15+2,random()*10+2)
  }
 });
 decal(base,pcb,-.6,.16,.002,2.32,2.71);
 for(let i=0;i<3;i++)box(base,0x414658,-1.08,-.27-i*.37,.05,1.22,.09,.075);
 for(let i=0;i<4;i++)box(base,steel,.023+.127*i,.74,.045,.068,1.19,.09);
 for(let i=0;i<8;i++)disk(base,steel,-1.22+i*.113,1.2,.07,.042,.12);
 for(let i=0;i<7;i++)disk(base,0x55596c,-1.68,-1.01+i*.121,.07,.044,.105);
 box(base,0x51596a,-1.48,.81,.16,.407,1.24,.29);
 for(let i=0;i<10;i++)box(base,0x222639,-1.48,.42+i*.062,.315,.38,.025,.025).rotation.z=.4;
 stamp(base,b[1].split(' ')[0].toUpperCase(),-1.48,1.22,.316,.35,.135);
 box(base,0x333945,-.69,.73,.035,.75,.75,.075);
 box(base,0x93949a,-.69,.73,.084,.57,.57,.05);
 box(base,ink,.45,.59,.085,.13,.54,.15);
 for(let x of [-1.6,.45])for(let y of [-1.1,1.42])disk(base,steel,x,y,.11,.031)
 }
 if(u){
 box(base,0x044445,-.69,.73,.105,.53,.53,.03);
 box(base,0xdadbe4,-.69,.73,.13,.45,.45,.03);
 stamp(base,u[1].includes('AMD')?'RYZEN':'intel',-.69,.73,.15,.36,.1,'#282e36');
 if(m.parts.t)disk(base,steel,-.69,.73,.168,.082)
 }
 if(r)for(let i=0;i<Math.min(4,r[5]);i++){
 let x=.023+.127*(r[5]===2?1+i*2:i);
 box(base,0x505565,x,.73,.235,.084,1.19,.37);
 box(base,basic(i%2?ice:led),x,.73,.434,.061,1.08,.048);
 fade(base,x,.73,.48,.39,1.67,i%2?ice:led,.49)
 }
 if(d){
 if(d[5]=='M.2'){
 box(base,steel,-.74,.058,.103,1.02,.192,.16);
 stamp(base,'NVMe    '+d[4]+' GB',-.75,.058,.19,.78,.12,'#192032')
 }else{box(p,ink,1.25,-1.54,.94,.82,.45,.105);stamp(p,'SATA   '+d[4]+' GB',1.24,-1.54,1.002,.69,.098)}
 }
 if(h){
 if(h[4]){
 disk(base,0x343849,-.69,.73,.38,.365,.43);
 ring(base,basic(led),-.69,.73,.6,.336,.024);
 disk(base,ink,-.69,.73,.608,.313);
 ring(base,basic(ice),-.69,.73,.623,.288,.009);
 stamp(base,m.fault?'--':(u?''+(31+round(u[6]/25))+'°':'--'),-.69,.76,.632,.43,.239);
 stamp(base,'CPU',-.69,.594,.632,.18,.075,ice);
 for(let i=0;i<2;i++){
 let y=.73+i*.108;
 tube(p,0x131527,[[-.39,y,-.13],[-.09,y,.06],[.36,y+.13,.41],[.65,y+.44,.42],[.61+i*.13,1.64,.12]],.051);
 disk(p,steel,-.4,y,-.09,.061)
 }
 let num=Math.max(1,round(h[4]/123));
 box(p,0x1f2430,-1.58+num*.54,1.76,-.023,1.07*num,.179,1.14);
 for(let i=0;i<num;i++)fan(p,-1.04+i*1.06,1.62,0,1.04,i%2?ice:led,i%2?led:ice,1);
 }else{
 box(base,steel,-.69,.73,.386,1.02,1.08,.65);
 for(let j=0;j<16;j++)box(base,0x383e50,-.69,.24+j*.063,.723,1.092,.024,.03);
 fan(base,-.69,.73,.848,1,led,ice)
 }
 }
 if(g){
 const right=gpuEnd(g),w=right+1.78,x=(right-1.78)/2,y=-.49;
 box(p,0x151929,x,y,.095,w,.45,1.25);
 box(p,0x515564,x,y+.225,.095,w+.012,.052,1.24);
 box(p,0x252c3c,x,y,.735,w,.39,.07);
 for(let i=0;i<18;i++)box(p,0x101323,-1.665+i*.036,y,.777,.018,.285,.025).rotation.z=-.28;
 box(p,basic(led),x,y+.193,.781,w-.09,.025,.01);
 box(p,basic(ice),x,y-.195,.781,w-.09,.02,.01);
 let msg=g[4].includes('GeForce')?'GEFORCE RTX':g[4].includes('Radeon')?'RADEON':g[4].toUpperCase();
 if(g[4].includes('GTX'))msg='GEFORCE GTX';
 stamp(p,msg,x+.21,y,.785,Math.min(w*.59,1.41),.2);
 stamp(p,g[1].split(' ')[0].toUpperCase(),-1.35,y,.812,.52,.11,ice,'#171925');
 for(let i=0;i<3;i++){
 let a=x+(i-1)*w/3;
 for(let j=0;j<12;j++)box(p,0x222732,a+(j-6)*w/51,y+.26,.11,.022,.014,.78).rotation.y=-.225
 }
 fade(p,x,y+.17,.8,w,.45,led,.23)
 }
}
function drawCable(l,wire){
 const {start:a,end:b,id}=l,[x,y]=a,[X,Y]=b;
 const gpu=id.startsWith('gpu'),power=l.a=='PSU',thick=['atx','eps'].includes(id)||gpu;
 const front=wire.mode=='front',color=palette[wire.color],endZ=gpu?.82:id=='satap'?1.01:-.25;
 const srcZ=power?.97:id=='pump'?.09:id=='satad'?1.01:id=='fan'?.13:id=='casefan'?-.28:.55;
 const rear=-.683;
 let from=[[x,y,srcZ]],to=[[X,Y,endZ]];
 if(front){
  from.push([x,y+(power?.16:-.12),1.026],...wire.points.map(v=>[...v,1.044]));
  to.unshift([X+.08,Y-.09,1.025])
 }else{
  if(power)from.push([x,-1.33,.94],[x,-1.29,.51],[x,-1.32,rear]);
  else if(id=='pump'||id=='fan'&&l.a=='Cooler'){
   from.push([x-.27,y-.07,srcZ+.012],[-1.05,y-.07,-.115],[-1.17,Y-.14,-.14]);
   if(id=='fan')from.push([-.57,Y-.116,-.13]);
  }else if(id=='fan'){
   from.push([x-.12,y-.077,srcZ],[.49,1.53,-.12],[X+.07,Y-.04,-.14])
  }else if(id=='satad')from.push([1.53,-1.22,.95],[1.53,-1.16,rear]);
  else from.push([1.78,y-.03,srcZ],[1.82,y-.095,rear]);
  if(gpu){
   to.unshift([X,-1.18,rear],[X,-1.13,.66],[X,-1.01,.929],[X,Y-.122,.991])
  }else if(id=='eps'){
   to.unshift([-1.37,-1.28,rear],[-1.37,1.46,rear],[X,1.566,rear],[X,1.56,-.202])
  }else if(id=='atx'||id=='usb'||id=='satad'){
   to.unshift([.708,Y-.17,rear],[.711,Y,-.535],[.687,Y,-.141])
  }else if(id=='casefan'||id=='power'){
   to.unshift([1.72,-1.177,rear],[X+.058,-1.2,rear],[X+.03,-1.17,-.202])
  }else if(id=='satap')to.unshift([X,-1.145,-.46],[X,-1.12,.68],[X,-1.18,.986])
 }
 const points=from.concat(to);
 for(let i=0;i<(thick?5:1);i++){
 let off=thick?(i-2)*.034:0;
 tube(rig,color,points.map(([x,y,z])=>[x+off,y,z]),thick?.015:.019,48)
 }
 for(let [q,z] of [[a,srcZ],[b,endZ]])box(rig,0x141926,...q,z,thick?.19:.1,.081,.11)
}
function buildModel(){
 dispose(rig);rotors=[];rig=group(studio,0,0,0);
 const m=S.m,{c,p,f}=unpack(m),led=palette[m.rgb],ice=palette[(m.rgb+1)%6],light=c&&/white|silver|pink|snow/i.test(c[7]),frame=!c?steel:/^pink/i.test(c[7])?0xf6bed8:/^green/i.test(c[7])?0x728f82:/^red/i.test(c[7])?0xaf2335:/^blue/i.test(c[7])?0x3a6caa:light?white:0x2a3040;
 if(c){
 box(rig,light?0x999fba:ink,0,0,-.84,4,3.93,.16);
 box(rig,frame,-1.96,0,0,.09,3.94,1.87);
 for(let y of [-1.925,1.925])box(rig,frame,0,y,0,4.02,.15,2);
 for(let x of [-1.7,1.7])for(let z of [-.67,.67])box(rig,0x202535,x,-2.065,z,.4,.14,.38);
 for(let x of [-1.94,1.94])box(rig,frame,x,0,.952,x>0?.032:.11,3.84,.105);
 box(rig,frame,1.952,0,-.8,.095,3.94,.36);
 for(let x of [-1.941,1.941])for(let y of [1.811,-1.811]){disk(rig,steel,x,y,1.014,.038);disk(rig,ink,x,y,1.026,.02)}
 for(let i=0;i<4;i++)vent(rig,0,2.003,-.58+i*.39,3.16,.39).rotation.x=-PI/2;
 box(rig,frame,0,-1.541,0,3.86,.62,1.85);
 vent(rig,.89,-1.54,.929,1.81,.455);
 box(rig,basic(led),0,-1.244,.931,3.73,.028,.014);
 let cname=c[1].split(' ')[0].toUpperCase();
 let front=group(rig,1.997,-1.542,0);front.rotation.y=PI/2;
 box(front,frame,0,0,0,1.97,.624,.044);stamp(front,cname,0,0,.024,1.05,.22,light?'#242837':'#e4efff');
 const panoramic=/3500X|O11|Y70|H9|Montech XR|Vision|NV[579]|H6/i.test(c[1]);
 if(panoramic)for(let j=0;j<3;j++)fan(rig,1.27,1.106-j*1.018,-.564,1.01,j%2?ice:led,j%2?led:ice);
 else{
 box(rig,frame,1.19,.205,-.59,.77,2.83,.32);
 for(let j=0;j<8;j++)box(rig,steel,1.19,.88-j*.15,-.42,.045,.098,.037).rotation.z=-.5;
 box(rig,basic(led),.846,.198,-.421,.021,2.75,.018)
 }
 fan(rig,-1.79,.934,.086,1.08,ice,led,2);
 if(f)for(let j=0;j<3;j++)fan(rig,-1.13+j*1.13,-1.09,.012,1.03,led,ice,1),rig.children.at(-1).rotation.x=-PI/2;
 let meshFront=!panoramic;
 let face=group(rig,1.99,.3,.03);face.rotation.y=PI/2;
 if(meshFront){
 face.position.x=1.81;box(face,frame,0,0,-.08,1.75,3.08,.07);
 for(let j=0;j<3;j++)fan(face,0,1-j,.018,.988,j%2?led:ice,j%2?ice:led);
 if(/North|Wood|Terra/i.test(c[1])){
 for(let j=0;j<13;j++)box(face,j%2?0xbb8150:0x9e6537,-.793+j*.13,0,.202,.064,3.068,.092)
 }else for(let j=0;j<6;j++)vent(face,0,1.25-.5*j,.18,1.73,.49);
 }else{
 box(face,basic('#83a7f7',{transparent:true,opacity:.106,depthWrite:false}),0,0,0,1.72,3.11,.014);
 for(let i=0;i<2;i++)box(face,basic('#dff5ff',{transparent:true,opacity:i?.09:.055,depthWrite:false}),-.39+i*.25,0,.013,i?.058:.32,3.13,.01).rotation.z=-.22
 }
 if(!wireView())box(rig,basic('#b6dcff',{transparent:true,opacity:.033,depthWrite:false}),0,.298,.985,3.75,3.1,.01);
 for(let i=0;i<3;i++)box(rig,ink,1.76,2.007,-.32+i*.17,.093,.015,.045);
 disk(rig,basic(ice),1.77,2.007,.53,.076).rotation.x=0
 }
 if(!c){
 const mat=basic(0xa4caff,{wireframe:true,transparent:true,opacity:.133,depthWrite:false});
 box(rig,mat,0,0,0,3.99,3.99,1.98);
 if(!Object.keys(m.parts).length)stamp(rig,'SELECT A CASE',0,0,.016,2.66,.394,'#adbfdf')
 }
 if(p){
 box(rig,ink,-.985,-1.539,.928,1.57,.405,.048);
 stamp(rig,p[1].split(' ')[0].toUpperCase()+'    /    '+p[4]+'W',-.986,-1.535,.958,1.29,.165);
 }
 board(rig,m,led,ice);
 for(const l of leads(m))if(m.wires[l.id])drawCable(l,m.wires[l.id]);
 if(c){let size=c[4];rig.scale.set([.84,.94,1,1.04][size],[.79,.91,1,1.056][size],1)}
 for(let light of studio.children.filter(o=>o.isPointLight))light.color.set(light.position.y<0?led:ice);
 dirty=true
}
function setup3D(){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 pane().append(renderer.domElement);
 camera=new T.PerspectiveCamera(33,1,.05,120);
 studio=new T.Scene();
 studio.add(new T.HemisphereLight(0xe6f3ff,0x7d7fbc,1.57));
 at(studio,new T.DirectionalLight(0xffffff,1.52),4,7,5);
 at(studio,new T.DirectionalLight(0x9badff,1.72),-4,1,-4);
 at(studio,new T.PointLight(0x806cff,3.2,5),1.15,-.31,.66);
 at(studio,new T.PointLight(0x57daff,2.43,4),-.62,1.42,.6);
 const dom=renderer.domElement;
 dom.addEventListener('pointerdown',e=>{
 if(wireView()){addBend(e);return}
 dom.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY}
 });
 dom.addEventListener('pointermove',e=>{
 if(wireView()){previewLead(e);return}
 if(!drag||!dom.hasPointerCapture(e.pointerId))return;
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(mode=='walk'){player.yaw-=dx*.005;player.pitch=clamp(player.pitch-dy*.004,-.86,.8)}
 else{yaw-=dx*.009;tilt=clamp(tilt+dy*.008,-1.18,1.18)}
 drag={x:e.clientX,y:e.clientY};dirty=true
 });
 dom.onlostpointercapture=()=>drag=null;
 dom.onwheel=e=>{if(mode=='walk'||wireView())return;e.preventDefault();zoom=clamp(zoom-e.deltaY*.001,.68,1.85);dirty=true};
 window.addEventListener('resize',resize);new ResizeObserver(resize).observe(pane());requestAnimationFrame(animate)
}
function resize(){
 const w=pane().clientWidth,h=pane().clientHeight;
 if(!w||!h)return;
 renderer.setPixelRatio(Math.min(devicePixelRatio,S.quality?[1,1.55,2][S.quality]:.78));renderer.setSize(w,h);
 camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true
}
function position(){
 const wire=wireView(),a=wire?0:yaw,b=wire?0:tilt;
 camera.fov=33;camera.zoom=wire?1:zoom;camera.updateProjectionMatrix();
 let radius=(wire?8.92:10.55)*Math.max(1,(wire?1:1.18)/camera.aspect);
 camera.position.set(radius*Math.sin(a)*Math.cos(b),radius*Math.sin(b),radius*Math.cos(a)*Math.cos(b));
 camera.lookAt(0,0,0);camera.updateMatrixWorld();
 if(wire)placePins()
}
function project([x,y]){
 const v=vec(x*rig.scale.x,y*rig.scale.y,1.035).project(camera);
 return [(v.x+1)*pane().clientWidth*.5,(1-v.y)*pane().clientHeight*.5]
}
let lastFrame=0;
function animate(t){
 requestAnimationFrame(animate);
 if(document.hidden||(!dirty&&t-lastFrame<(mode=='walk'||drag?15:S.quality?32:62)))return;
 let dt=Math.min(.075,(t-lastFrame)/1000);lastFrame=t;
 if(mode=='walk'){if(dialog&&!dirty)return;walk(dt);renderer.render(district,camera)}
 else{
 if(dirty)position();
 for(const rotor of rotors)rotor.rotation.z=t*.0019;
 if(dirty||(!dialog&&rotors.length))renderer.render(studio,camera)
 }
 dirty=false
}
