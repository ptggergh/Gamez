'use strict';
let player={x:0,z:8.65,yaw:0,pitch:-.02},district,held={},targets=[],nearest,blockers=[];
function clearKeys(){held={};drag=null}
function wall(x,z,w,d,color=0x22304b,height=4){
 box(district,color,x,height/2,z,w,height,d);blockers.push([x,z,w/2+.25,d/2+.25])
}
function sign(x,y,z,a,msg,w,h,col='#f4f7ff'){
 const q=group(district,x,y,z);q.rotation.y=a;
 box(q,0x0b1120,0,0,-.065,w+.18,h+.11,.12);
 stamp(q,msg,0,0,.004,w,h,col);
 box(q,basic(col),0,-h/2-.052,0,w+.16,.027,.015)
}
function worldTarget(x,z,label,cmd,r=2.25){targets.push({x,z,label,cmd,r})}
function packaging(k,tint,model){
 const title={c:'CASE',b:'BOARD',u:'CPU',h:'COOLER',r:'RAM',g:'GPU',p:'PSU',d:'DRIVE',t:'PASTE',f:'FAN'}[k];
 let brand=model.split(' ')[0].toUpperCase().slice(0,12);
 return tex('pack'+k+tint+brand,(c,w,h)=>{
 const gradient=c.createLinearGradient(0,0,w,h);
 gradient.addColorStop(0,'#0c1527');gradient.addColorStop(1,'#354767');
 c.fillStyle=gradient;c.fillRect(0,0,w,h);
 c.fillStyle=tint;c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,h*.15);c.lineTo(0,h*.33);c.fill();
 c.fillStyle='#0c1725';c.font='bold 23px Arial';c.fillText(brand,16,41,w-32);
 c.save();c.translate(71,96);c.scale(4.48,4.48);c.strokeStyle=tint;c.lineWidth=1.3;c.stroke(new Path2D(shapes[k=='f'?'h':k]));c.restore();
 c.fillStyle='#e3eeff';c.font='bold 35px Arial';c.fillText(title,16,239,210)
 },256,256)
}
function buildShop(i){
 const x=i?6:-6,color=i?'#c391ff':'#62fad4',title=i?'VERTEX':'BYTE SUPPLY';
 wall(x-4.1,-3,3.8,.27);wall(x+4.1,-3,3.8,.27);
 box(district,ink,x,3.42,-3,5.2,1.16,.34);
 sign(x,3.39,-2.8,0,title,4.4,.82,color);
 sign(x,3.38,-3.23,PI,'EXIT',2.7,.62,color);
 for(let j of [-1,1]){
 box(district,basic(color),x+j*2.2,1.43,-2.8,.085,2.86,.12);
 box(district,0x11172c,x+j*4.17,1.8,-2.816,3.48,2.42,.11);
 sign(x+j*4.17,1.91,-2.7,0,i?(j<0?'PRO SERIES':'MYTHIC'):(j<0?'COMPONENTS':'REPAIR'),2.85,.53,color);
 sign(x+j*4.17,1.28,-2.7,0,i&&!S.rebirth?'REBIRTH 01':'OPEN',1.54,.32);
 }
 if(i&&!S.rebirth){
 wall(x,-3,4.4,.17,0x161727,2.87);
 for(let j=0;j<12;j++)box(district,0x34364a,x,.12+j*.23,-2.879,4.35,.18,.05);
 sign(x,1.52,-2.8,0,'UNLOCK AT REBIRTH 1',3.76,.48,color);
 worldTarget(x,-2.71,'Vertex · Rebirth 1','up',3);return
 }
 sign(x,2.99,-14.79,0,title,6,.96,color);
 sign(x,2.15,-14.79,0,'PARTS  /  SPECIAL ORDERS',4.7,.36);
 wall(x,-13.42,4.2,1,0x222d47,.92);
 box(district,steel,x,.938,-13.42,4.4,.086,1.16);
 box(district,basic(color),x,.852,-12.9,4.19,.041,.05);
 box(district,ink,x,1.127,-13.52,.102,.36,.13);
 sign(x,1.47,-13.51,0,'CATALOG',1.57,.486,color);
 for(let side of [-1,1]){
 box(district,basic(color),x+side*3.85,1.95,-14.79,.06,3.9,.1);
 for(let n=0;n<5;n++){
 const q=group(district,x+side*3.78,0,-4.67-2.19*n);
 fade(q,0,.024,0,3.2,3.1,color,.13).rotation.x=-PI/2;
 box(q,basic(color),0,.017,0,.026,.016,1.88);
 }
 }
 worldTarget(x,-12.84,'Parts catalog','catalog '+i,3);
 for(let j=0;j<all.length;j++){
 let dir=j<5?-1:1,z=-4.74-(j%5)*2.17,xx=x+dir*5.31,k=all[j];
 const q=group(district,xx,0,z);q.rotation.y=-dir*PI/2;
 blockers.push([xx,z,.79,1.27]);
 box(q,0x161f32,0,1.39,-.19,2.065,2.78,.31);
 for(let a=0;a<3;a++){
 box(q,0x455574,0,.31+a*.71,.25,2.045,.10,.66);
 box(q,basic(color),0,.35+a*.71,.59,2.02,.021,.02);
 for(let b=0;b<3;b++){
 let t=S.stock[i][k][a*3+b],tint=colors[byID[t?.id||stockBase[k][0]][3]];
 let bx=.602*(b-1),by=.65+a*.71;
 box(q,0x2b3653,bx,by,.18,.52,.548,.415);
 decal(q,packaging(k,tint,byID[t?.id||stockBase[k][0]][1]),bx,by,.396,.523,.55);

 }
 }
 sign(xx-dir*.45,2.65,z,-dir*PI/2,names[k].toUpperCase(),1.91,.328,color);
 worldTarget(xx-dir*.55,z,names[k],'shelf '+i+' '+k,3.9);
 }
}
function showroom(){
 for(let i=0;i<6;i++){
 const x=i<3?-5:5,z=5.3+(i%3)*2.6,a=i<3?PI/2:-PI/2;
 const pc=S.stands[i],light=pc?palette[pc.rgb]:S.levels[i]?'#5ef6d0':'#8694b0';
 wall(x,z,1.55,1.68,0x273856,.86);
 box(district,basic(light),x,.84,z,1.57,.05,1.7);
 sign(x+(i<3?.8:-.8),.54,z,a,'0'+(i+1)+'   '+(pc?rate(earning(i)):S.levels[i]?'OPEN':'LOCKED'),1.41,.3,light);
 if(pc){
 const q=group(district,x,.9,z);q.rotation.y=a-.46;
 box(q,0x151c29,0,.69,0,1.17,1.38,.74);
 box(q,0x394767,0,.73,.38,1.08,1.18,.02);
 for(let t=0;t<3;t++){disk(q,basic(light),.3,.4+t*.353,.403,.157);disk(q,ink,.3,.4+t*.353,.421,.079)}
 box(q,ink,-.18,.64,.44,.66,.18,.13);box(q,basic(light),-.18,.72,.52,.61,.022,.016);
 disk(q,basic(light),-.217,1,.42,.174);disk(q,ink,-.217,1,.435,.104);
 fade(q,0,.76,.55,2,2,light,.27)
 }
 worldTarget(x,z,'Stand 0'+(i+1),'stands',3.6)
 }
 wall(0,11,4,1.25,0x35415b,.98);
 box(district,ink,0,1.53,11,1.53,.84,.083);
 sign(0,1.54,10.94,PI,'WORKBENCH',1.49,.43,'#61f5cc');
 sign(0,2.72,12.79,PI,'RIGWORKS',6.9,1.07,'#61f5cc');
 worldTarget(0,10.52,'Workbench','bench',3.5)
}
function showWorld(){
 dispose(district);district=new T.Scene();
 district.background=new T.Color(0x101c33);
 district.fog=new T.FogExp2(0x162644,.031);
 district.add(new T.HemisphereLight(0xd9ebff,0x7e8bbf,1.85));
 at(district,new T.DirectionalLight(0xdfeaff,1.48),4,8,4);
 blockers=[];targets=[];nearest=null;
 let tiles=tex('tiles',c=>{
 c.fillStyle='#283751';c.fillRect(0,0,512,512);c.strokeStyle='#192338';c.lineWidth=6;c.strokeRect(0,0,512,512);c.fillStyle='#53637f';c.fillRect(12,12,6,6)
 });
 tiles.wrapS=tiles.wrapT=T.RepeatWrapping;tiles.repeat.set(24,28);
 mesh(district,new T.PlaneGeometry(24,28),new T.MeshPhongMaterial({map:tiles,shininess:28,specular:0x829aca}),0,0,-1).rotation.x=-PI/2;
 box(district,0x111929,0,4.08,-1,24,.144,28);
 for(let ix of [-10,-6,-2,2,6,10])for(let iz=-13;iz<=12;iz+=4){
 box(district,basic('#b9ddff'),ix,3.975,iz,2.45,.043,.205);
 fade(district,ix,3.925,iz,4,2,0x839cff,.33).rotation.x=PI/2;
 fade(district,ix,.005,iz,4,3,0x809efa,.12).rotation.x=-PI/2
 }
 for(let side of [-1,1]){
 wall(side*12,-5.9,.25,18.2);wall(side*6,8,.25,10);
 wall(side*8.99,3,6.03,.3);
 wall(side*4.12,3,3.8,.3);
 box(district,basic('#75a4ff'),side*2.27,1.54,3,.07,3.06,.41);
 sign(side*4.2,1.95,2.81,PI,'SHOWROOM',2.9,.59,'#7fd3ff');
 sign(side*4.2,1.95,3.18,0,side<0?'←  BYTE SUPPLY':'VERTEX  →',2.96,.53,side<0?'#62fad4':'#c391ff');
 for(let j=0;j<3;j++){
 let x=side*(2+j*1.91),q=group(district,x,.021,-.1-j*.54);q.rotation.y=side<0?-PI*.39:PI*.39;
 for(let r of [-1,1])box(q,basic(side<0?'#62fad4':'#c391ff'),.22*r,0,0,.56,.016,.11).rotation.y=r*.62
 }
 }
 wall(0,-9,.24,12);wall(0,-15,24,.28);wall(0,13,12,.24);
 box(district,0x142138,0,3.49,3,5,1,.31);
 sign(0,3.49,3.206,0,'MARKET',4.41,.7,'#69efff');
 sign(0,3.49,2.785,PI,'RIGWORKS',4.41,.76,'#69efff');
 buildShop(0);buildShop(1);showroom();
 $('#stage').innerHTML='<div id="map"><b id="place">Showroom</b><p>WASD to move · Drag to look · E to use</p><small id="directions"></small></div><div id="cross"></div><button id="prompt" data-do="interact" hidden></button><div id="move">'+['w','a','s','d'].map((s,i)=>'<button data-move="'+s+'">'+['↑','←','↓','→'][i]+'</button>').join('')+'</div>';
 for(let b of document.querySelectorAll('[data-move]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held[b.dataset.move]=true};
 b.onlostpointercapture=()=>held[b.dataset.move]=false
 }
 camera.fov=70;camera.zoom=1;camera.updateProjectionMatrix();
 dirty=true
}
function walk(dt){
 if(dialog)return;
 const p=player;
 let f=(held.w||held.arrowup?1:0)-(held.s||held.arrowdown?1:0),r=(held.d?1:0)-(held.a?1:0);
 p.yaw+=((held.arrowleft?1:0)-(held.arrowright?1:0))*2*dt;
 let distance=(held.shift?6.8:4.25)*dt/Math.max(1,Math.hypot(f,r));
 let free=(x,z)=>!blockers.some(([a,b,w,h])=>Math.abs(x-a)<w&&Math.abs(z-b)<h);
 let x=p.x+distance*(r*Math.cos(p.yaw)-f*Math.sin(p.yaw)),z=p.z+distance*(-f*Math.cos(p.yaw)-r*Math.sin(p.yaw));
 if(free(x,p.z))p.x=x;if(free(p.x,z))p.z=z;
 camera.position.set(p.x,1.62+(f||r?.027*Math.sin(performance.now()*.012):0),p.z);
 camera.rotation.set(p.pitch,p.yaw,0,'YXZ');
 let closest=null,best=Infinity;
 for(let t of targets){
 let dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz),face=(-dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw))/(d||1);
 let weight=d-.75*face;
 if(d<t.r&&weight<best&&face>-.42){closest=t;best=weight}
 }
 if(nearest!==closest){nearest=closest;$('#prompt').hidden=!nearest;if(nearest)$('#prompt').innerHTML='<span class="tag">E</span> '+nearest.label}
 let room=p.z>3?'Your showroom':p.z>=-3?'South arcade':p.x>0?'Vertex':'Byte Supply';
 if($('#place').textContent!=room){
 $('#place').textContent=room;
 $('#directions').textContent=p.z>3?'Exit ahead for parts · Bench at the back':p.z>=-3?'Byte Supply west · Vertex east':'Approach a shelf or use the rear catalog desk'
 }
}
function interact(){
 if(!nearest||dialog)return;
 let [op,a,b]=nearest.cmd.split(' ');
 if(op=='shelf'||op=='catalog'){store=+a;shop(b||'g',b?'shelf':'catalog')}
 else act(op)
}
window.addEventListener('keydown',e=>{
 if(mode!='walk'||dialog)return;let k=e.key.toLowerCase();
 if(k=='e'&&!e.repeat)interact();else held[k]=true
});
window.addEventListener('keyup',e=>{held[e.key.toLowerCase()]=false});
window.addEventListener('blur',clearKeys)
