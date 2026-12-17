const canvas=document.querySelector('#road'),g=canvas.getContext('2d',{alpha:false,willReadFrequently:true}),sky=new Image()
sky.src='sky.webp'
const ROAD=LANE*2+1.37,side=[-1,1],floor=Math.floor
let W,H,F,hor,eye,camZ,camX,origin,slope,vanish,fogColor,street,towers,signs,vig,blobs={},laneCache,roadWidth,carCache=new Map()
function surface(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function size(){
 const scale=Math.min(devicePixelRatio||1,(pref.eco?900:2150)/Math.max(innerWidth,innerHeight),(pref.eco?555:1230)/innerHeight)
 W=canvas.width=Math.floor(innerWidth*scale);H=canvas.height=Math.floor(innerHeight*scale)
 vig=g.createRadialGradient(W*.5,H*.5,H*.24,W*.5,H*.5,Math.hypot(W,H)*.6)
 vig.addColorStop(0,'#00000000');vig.addColorStop(1,'#00041196')
}
function glow(x,y,w,h,c,k=1){
 if(x+w<0||y+h<0||x-w>W||y-h>H)return
 if(!blobs[c]){
  const a=surface(128,128),q=a.getContext('2d',{willReadFrequently:true}),gr=q.createRadialGradient(64,64,0,64,64,64)
  for(const [off,alpha] of [[0,'ff'],[.11,'bc'],[.31,'55'],[.58,'19'],[1,'00']])gr.addColorStop(off,c+alpha)
  q.fillStyle=gr;q.fillRect(0,0,128,128);blobs[c]=a
 }
 g.globalAlpha=clamp(k);g.drawImage(blobs[c],x-w,y-h,w*2,h*2);g.globalAlpha=1
}
function poly(color,...pts){
 g.fillStyle=color;g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.closePath();g.fill()
}
function stroke(color,w,...pts){
 g.strokeStyle=color;g.lineWidth=Math.max(.4,w);g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.stroke()
}
function pave(){
 const a=surface(1536,2048),q=a.getContext('2d',{willReadFrequently:true}),data=q.createImageData(a.width,a.height),v=data.data
 const base=night?(wet?[24,34,51]:[36,41,52]):wet?[65,79,92]:[89,91,96]
 const streak=[]
 for(let i=0;i<a.width;i++){
  const x=i/a.width*ROAD*2-ROAD,d=Math.abs(Math.abs(x%LANE)-LANE*.5)
  streak[i]=random(-5,5)-10*Math.exp(-(((d-.78)*3.8)**2))+3*Math.cos(x*12)+random(-2,2)-18*Math.max(0,Math.abs(x)-7.9)
 }
 for(let j=0,k=0;j<a.height;j++)for(let i=0;i<a.width;i++){
   const n=streak[i]+(Math.random()-.5)*(wet?32:45)+(Math.random()>.991?44:0)+2*Math.sin(j*.038+i*.021)
   v[k++]=base[0]+n;v[k++]=base[1]+n;v[k++]=base[2]+n;v[k++]=255
 }
 q.putImageData(data,0,0)
 for(let i=0;i<640;i++){
  q.fillStyle=i%2?'#ffffff14':'#00000025';q.fillRect(random(0,a.width),random(0,a.height),random(.4,2.2),random(12,110))
 }
 for(let x=-2;x<=2;x++){
  const X=768+x*LANE*768/ROAD
  q.fillStyle=x==-2?'#f3b542':'#ebf3fd';q.globalAlpha=night?.72:.92
  if(Math.abs(x)==2){q.fillRect(X-7,0,14,2048);q.fillStyle='#11121c66';q.fillRect(X+11*Math.sign(x),0,5,2048)}
  else for(let j=0;j<2;j++){q.fillRect(X-6,j*1024+118,12,376);q.fillStyle='#b7cadc';q.fillRect(X-4,j*1024+578,8,8)}
 }
 q.globalAlpha=1
 for(let j=0;j<2;j++){q.fillStyle='#05071396';q.fillRect(0,20+j*1024,a.width,5);q.fillStyle='#ffffff2f';q.fillRect(0,26+j*1024,a.width,3)}
 for(let i=0;i<12000;i++){
  q.fillStyle='#080a1033';q.fillRect(Math.random()*1536,Math.random()*2048,2,random(1,5))
 }
 const chain=[a]
 for(let k=1;k<5;k++){
  const m=surface(1536>>k,2048>>k);m.getContext('2d',{willReadFrequently:true}).drawImage(chain[k-1],0,0,m.width,m.height);chain.push(m)
 }
 return chain
}
function building(j){
 const a=surface(256,576),q=a.getContext('2d',{willReadFrequently:true}),fw=pick([10,13,16,21,26]),fh=pick([13,19,23]),tint=pick(['#919ea6','#737e87','#adc2ce','#566677','#acc2cb'])
 q.fillStyle=night?'#101822':wet?'#536372':tint;q.fillRect(0,0,256,576)
 for(let y=8;y<576;y+=fh){
  q.fillStyle='#09121d63';q.fillRect(0,y-1,256,2)
  for(let x=2;x<256;x+=fw){
   let lit=Math.random()<(night?.44:wet?.1:.02)
   q.fillStyle=lit?pick(['#fdcc87','#eef7fe','#fcf6da','#cca16c','#86b2d9']):night?'#071321':'#263e56'
   q.globalAlpha=Math.random()*.61+.33;q.fillRect(x,y,fw-2,fh*.69)
   q.globalAlpha=1;q.fillStyle='#0a182a80';q.fillRect(x+fw*.53,y,1,fh*.72)
   if(lit){q.fillStyle='#ffdaa034';q.fillRect(x-1,y-1,fw,fh-1)}
  }
 }
 if(sky.naturalWidth){
  const [x,y,w,h]=[[48,68,64,188],[141,71,83,187],[1128,44,80,201],[1216,47,72,230],[493,141,51,122],[1324,116,52,164],[212,112,34,174],[1008,150,42,151],[36,108,108,201]][j]
  q.globalAlpha=night?.58:.64
  q.drawImage(sky,x,y+(night?683:wet?342:0),w,h,0,0,256,576);q.globalAlpha=1
 }
 q.fillStyle=gradient(q,0,0,256,500,[night?'#07183300':'#aedefd33','#172a4388']);q.fillRect(0,0,256,576)
 return a
}
function sign(j){
 const a=surface(800,158),q=a.getContext('2d',{willReadFrequently:true})
 q.fillStyle='#042927';q.fillRect(0,0,800,158)
 for(let i=0;i<2;i++){
  q.save();q.translate(400*i,0)
  q.fillStyle=gradient(q,0,0,0,160,['#0f645c','#0c745d','#064b40']);q.fillRect(2,2,396,154)
  q.strokeStyle='#ebf5df';q.lineWidth=3;q.strokeRect(6,6,388,146)
  const names=[['渋谷','Shibuya'],['横浜','Yokohama'],['新宿','Shinjuku'],['銀座','Ginza'],['羽田','Haneda'],['東京','Tokyo']][(j*2+i)%6]
  q.textAlign='center';q.fillStyle='white';q.font='bold 46px sans-serif';q.fillText(names[0],196,67);q.font='bold 31px Inter, sans-serif';q.fillText(names[1],196,116)
  q.beginPath();q.arc(50,52,26,0,TAU);q.stroke();q.font='bold 25px Inter';q.fillText(pick(['C1','11','B','3']),50,61)
  q.font='bold 53px sans-serif';q.fillText('↑',345,98);q.restore()
 }
 return a
}
function initWorld(){
 size();fogColor=night?'#253755':wet?'#95aabe':'#c2d5e3'
 street=pave();towers=Array.from({length:9},(_,i)=>building(i));signs=[sign(0),sign(1),sign(2)];carCache.clear()
}
function curve(z){return 30*Math.sin(z*.004)+54*Math.sin(z*.00215+1.8)+5*Math.sin(z*.011+.2)}
function roadX(z){return curve(z+camZ)-origin-slope*z-camX}
function proj(z,x=0,h=0){const k=F/Math.max(.04,z);return [vanish+(roadX(z)+x)*k,hor+(eye-h)*k]}
function skybox(){
 const col=night?'#0c1c3c':wet?'#60758b':'#82b7ed'
 g.fillStyle=col;g.fillRect(0,0,W,H)
 if(sky.naturalWidth){
  const width=Math.max(H*2.28,W*1.32),height=width*338/1536,yy=hor-height*.86
  let left=(W-width)*.5-1.15*F*slope+(vanish-W/2)
  left=clamp(left,W-width,0)
  g.drawImage(sky,0,night?685:wet?344:2,1536,337,left,yy,width,height)
  g.drawImage(sky,0,night?964:wet?624:282,1536,54,left,yy+height-1,width,H*.48)
  let mixSky=gradient(g,0,yy,0,yy+height*.16,[col,col+'00']);g.fillStyle=mixSky;g.fillRect(0,yy-1,W,height*.17)
 }
 g.fillStyle=gradient(g,0,hor*.51,0,hor,[fogColor+'00',fogColor+(night?'69':'94')]);g.fillRect(0,hor*.51,W,hor*.49);g.fillStyle=gradient(g,0,hor,0,hor+H*.23,[fogColor+(night?'69':'94'),fogColor+'00']);g.fillRect(0,hor,W,H*.23)
}
function asphalt(){
 g.fillStyle=fogColor;g.fillRect(vanish-.12*F,hor,F*.24,eye*F/260)
 const step=pref.eco?2:1
 for(let y=Math.floor(hor+eye*F/410);y<H;y+=step){
   const z=eye*F/(y+step*.5-hor),k=F/z
   const a=vanish+(roadX(z)-ROAD)*k,b=2*ROAD*k
   const n=b>1150?0:b>550?1:b>280?2:b>135?3:4
   const tile=street[n],Y=(((camZ+z)%24+24)%24)/24*tile.height
   const count=clamp(z*step/(y-hor)/24*tile.height,1,tile.height*.07)
   g.drawImage(tile,0,clamp(tile.height-Y-count*.5,0,tile.height-count),tile.width,count,a,y,b,step+.4)
 }
 if(wet){
  g.globalCompositeOperation='lighter'
  for(let i=0;i<(pref.eco?16:42);i++){
   const a=(i*43.431%1-.5)*3.15
   glow(W/2+(a-camX*.075)*F,hor+eye*F/16,(.007+(.019*i% .023))*F,F*.48,i%4?'#588bdc':'#ffb574',night?.108:.058)
  }
  g.globalCompositeOperation='source-over'
 }
 glow(vanish,hor,F*.32,F*.066,fogColor,.35)
 if(night){
  const left=proj(54,p.x-4),right=proj(54,p.x+4),back=proj(3,p.x)
  glow((back[0]+left[0]+right[0])/3,hor+.142*F,F*.6,.143*F,'#accfff',.19)
 }
}
const hash=n=>{const v=Math.sin(n*78.233)*43758.545;return v-Math.floor(v)}
function nearBuildings(n,z){
 const a=hash(n),side=n%2?-1:1
 if(a<.39||z<2)return
 const width=9+hash(n+4)*16,tall=8+a*42,x=side*(27+hash(n+18)*58)
 const apex=proj(z,x,tall),bottom=proj(z,x,-26),edge=proj(z,x+width*side,tall)
 if(apex[0]<-W*.48||apex[0]>W*1.48)return
 const far=proj(z+width,x,tall),farbottom=proj(z+width,x,-26)
 const t=towers[Math.floor(a*towers.length)]
 if(Math.abs(edge[0]-apex[0])>0)g.drawImage(t,Math.min(apex[0],edge[0]),apex[1],Math.abs(edge[0]-apex[0]),bottom[1]-apex[1])
 poly(night?'#0a1523':wet?'#415062':'#596c7a',far,apex,bottom,farbottom)
 if(sky.naturalWidth){
  const face=Math.abs(far[0]-apex[0])
  
  g.save();g.beginPath();g.moveTo(...far);g.lineTo(...apex);g.lineTo(...bottom);g.lineTo(...farbottom);g.closePath();g.clip()
  g.drawImage(towers[(n+35)%9],Math.min(apex[0],far[0]),apex[1],face,bottom[1]-apex[1])
  g.fillStyle=night?'#03112784':'#10263c6d';g.fillRect(Math.min(apex[0],far[0]),apex[1],face,bottom[1]-apex[1]);g.restore()
 }
 for(let y=2;y<tall;y+=9){
  stroke(night&&hash(n*y)>.5?'#ffe0a096':night?'#264158':'#8d9dab',F/z*.12,proj(z,x,y),proj(z+width,x,y))
 }
 if(a>.64){
  const ax=x+width*.39*side
  stroke(night?'#1e2636':'#707781',F/z*.18,proj(z,ax,tall),proj(z,ax,tall+3.5))
  const roof=proj(z,ax,tall+1.68)
  g.fillStyle=night?'#192237':'#878f96';g.fillRect(roof[0]-F/z*2,roof[1],F/z*4,F/z*1.72)
  if(night)glow(...proj(z,ax,tall+3.5),7,7,'#ff3d32')
 }
 let opacity=clamp(z/435,0,.63)
 if(opacity>.02){g.globalAlpha=opacity;poly(fogColor,far,apex,edge,[edge[0],bottom[1]],bottom,farbottom);g.globalAlpha=1}
}
function barrier(n,z){
 const end=z+8
 for(const s of side){
  const x=ROAD*s
  let a=proj(z,x),b=proj(end,x)
  if(s<0&&Math.max(a[0],b[0])<0||s>0&&Math.min(a[0],b[0])>W)continue
  const stripe=(lo,hi,color,offset=0)=>{
   const X=x+offset*s
   poly(color,proj(z,X,lo),proj(end,X,lo),proj(end,X,hi),proj(z,X,hi))
  }
  const base=night?(n%2?'#242e3e':'#283342'):wet?'#707986':n%2?'#97979a':'#a4a4a3'
  stripe(-.08,1.02,base);stripe(0,.17,'#08101d77');stripe(.18,.22,'#11131a4a');stripe(.85,1,'#12233455')
  stripe(1,1.055,night?'#8291a5':'#e1e4e6')
  stroke('#0d111977',F/z*.026,proj(z,x,0),proj(z,x,1))
  if(!pref.eco||z<25)for(let i=0;i<3;i++){
   let xx=proj(z+i*2.6,x,1.01),yy=proj(z+i*2.6,x,1.48)
   stroke(night?'#353e51':'#637385',F/(z+2.6*i)*.098,xx,yy)
  }
  stripe(1.41,1.49,night?'#4e6073':'#495563');stripe(1.49,1.53,night?'#95a1a9':'#e8e9e7')
  const xy=proj(z+.08,x,.65),r=F/z
  g.fillStyle='#faad4d';g.fillRect(...xy,.092*r,.078*r)
  if(night)glow(...xy,.18*r,.18*r,'#ff9232',.76)
  if((Math.floor(n/24)+s+8)%5==1){
   stripe(1.04,4.25,night?'#151f32ed':'#4d6079cf')
   for(let i=0;i<=6;i++)stripe(1.24+.49*i,1.28+.49*i,night?'#4a5668':'#a7acb2')
   stroke(night?'#11192c':'#707683',r*.13,proj(z,x,1),proj(z,x,4.25))
  }
 }
}
function lamps(n,z){
 const k=F/z
 for(const s of side){
  let x=s*(ROAD+.22),w=proj(z,x,0),v=proj(z,x,7.85),end=proj(z,x-2.16*s,8.41)
  if(s<0&&end[0]<-k*2||s>0&&end[0]>W+k*2)continue
  stroke(night?'#161f32':'#2e404c',k*.122,w,v,proj(z,x-.33*s,8.32),end)
  stroke(night?'#7e8ea5':'#cddae5',k*.033,proj(z,x-.05,0),proj(z,x-.05,7.85))
  const start=proj(z,x-1.51*s,8.41)
  stroke('#0a101b',k*.214,start,end)
  if(night||wet){
    const warm=(n+9)%8<4,clr=warm?'#ffaf52':'#8acfff'
    glow(...end,k*2.5,k*2.5,clr,.54);glow(...end,k*.76,k*.68,'#fff4ce',.87)
    stroke('#fffdf4',k*.12,start,end)
    const foot=proj(z,x-2.16*s)
    glow(...foot,k*4,k*.44,clr,night?.24:.12)
    if(wet){glow(foot[0],foot[1]+k*1.42,k*.46,k*3.28,clr,.39);glow(foot[0],foot[1]+k*1.47,k*.104,k*2.6,'#fff9da',.51)}
  }
 }
}
function overhead(n,z){
 const k=F/z,X=ROAD+.14
 if(n%3==1){
   const a=proj(z,-26,7.4),b=proj(z,26,7.4)
   poly(night?'#080d15':'#303949',a,b,proj(z+14,26,7.4),proj(z+14,-26,7.4))
   poly(night?'#1d2635':'#8e9397',a,b,proj(z,26,9),proj(z,-26,9))
   stroke('#acb1b5',k*.102,proj(z,-26,9),proj(z,26,9))
   for(const s of side)stroke('#323640',k*1.51,proj(z,s*11),proj(z,s*11,7.6))
   poly('#01061045',proj(z,-ROAD),proj(z,ROAD),proj(z+14,ROAD),proj(z+14,-ROAD))
   return
 }
 for(let s of side){
  stroke(night?'#273347':'#586371',k*.38,proj(z,X*s),proj(z,X*s,7.5))
  stroke(night?'#95adc3':'#eaf1f4',k*.065,proj(z,X*s-.14),proj(z,X*s-.14,7.5))
 }
 for(let y of [5.6,7.3])stroke(night?'#1d2b3e':'#47576a',k*.26,proj(z,-X,y),proj(z,X,y))
 for(let i=-9;i<9;i++)stroke(night?'#273449':'#455264',k*.114,proj(z,i,i%2?5.6:7.34),proj(z,i+1,i%2?7.34:5.6))
 const xy=proj(z,-6.17,7.78)
 g.drawImage(signs[Math.abs(n)%3],...xy,k*12.34,k*2.44)
 if(night)for(let x of [-4.1,4.1])glow(...proj(z,x,7.85),k*.67,k*.7,'#dff9f1',.5)
}
function drawCar(a,player=false){
 const z=a.z-camZ,c=player?car:a.c,dist=Math.max(.9,z),size=F/dist*c.w,pt=proj(dist,a.x)
 if(pt[0]<-size*2||pt[0]>W+size*2)return
 const braking=player?p.brake>.16:a.braking
 if(!night&&!wet){
  const dx=c.w*.51,dz=c.l*.46
  if(dist>dz+.5)poly('#04061180',proj(dist-dz,a.x+dx),proj(dist+dz,a.x+dx),proj(dist+dz+.61,a.x-dx-.82),proj(dist-dz+.17,a.x-dx-.82))
 }
 const yaw=a.yaw+(curve(camZ+dist+1)-curve(camZ+dist))-slope
 const heading=yaw-Math.atan2(pt[0]-vanish,F)
 const bright=Math.cos((a.z-8)/32*TAU)*.5+.5
 const contact=proj(Math.max(1,dist-c.l*.49),a.x-yaw*c.l*.49)
 glow(pt[0],pt[1],size*1.17,size*.57,'#01030a',.95)
 glow(contact[0],contact[1]-size*.057,size*.98,size*.21,'#000104',.99)
 if(wet||night){
  const h=braking?1:.6
  for(let s of side){
   let u=proj(Math.max(1,dist-c.l*.49),a.x-yaw*c.l*.49+c.w*.365*s)
   if(wet){glow(u[0],u[1]+size*.3,size*.335,size*1.02,'#ff170c',h*.79);glow(u[0],u[1]+size*.2,size*.093,size*.86,'#ff3e1e',h)}
   else glow(u[0],u[1],.53*size,.13*size,'#e21b19',h*.5)
  }
 }
 const opts={x:pt[0],y:hor,dist,scale:F,elevation:eye,heading,dark:night,brake:braking,blink:a.lane!==a.goal&&Math.sin(sim*11)>0?Math.sign(a.goal-a.lane):0,details:player||size>59,light:bright,roll:player?p.ay*.0023:0}
 if(!player&&z>15){
  const id=c.id+a.col+braking+opts.blink+Math.round(heading*6)
  let bitmap=carCache.get(id)
  if(!bitmap){
   if(carCache.size>180)carCache.clear()
   bitmap=surface(224,138)
   carMesh(bitmap.getContext('2d',{willReadFrequently:true}),c,a.col,{...opts,x:112,y:110-eye*84/c.w,dist:30,heading:Math.round(heading*6)/6,scale:30*84/c.w,details:0})
   carCache.set(id,bitmap)
  }
  const r=size/84
  g.drawImage(bitmap,pt[0]-112*r,pt[1]-110*r,224*r,138*r)
 }else carMesh(g,c,player?c.color:a.col,opts)
 if(wet&&dist<69&&a.v>6){
   for(let s of side)glow(contact[0]+size*.58*s,contact[1]-.055*size,.41*size,.32*size,night?'#bdcbe8':'#edf3fb',clamp(a.v/138,0,.39))
 }
}
function paintWorld(){
 const cam=pref.cam
 const extra=clamp(p.v/83)
 F=Math.min(H*(1.19-extra*.17),W*(W<H?.94:.935))
 hor=H*(cam?.46:.367)+p.ax*.0019*H
 eye=cam==1?1.29:cam==2?.89:2.72
 camZ=p.z-(cam==1?-.22:cam==2?-car.l*.47:car.l*.5+6.67)
 camX=cam?p.x:mix(p.x,p.cx,.64)
 slope=(curve(camZ+1)-curve(camZ-1))*.5;origin=curve(camZ)
 vanish=W*.5-F*p.yaw*(cam?.47:.21)
 if(p.shake>.02&&pref.shake){hor+=random(-1,1)*p.shake*H*.023;vanish+=random(-1,1)*p.shake*H*.021}
 skybox()
 for(let i=floor((camZ+(pref.eco?210:295))/18);i>floor(camZ/18);i--)nearBuildings(i,i*18-camZ)
 if(!wet&&!night)glow(W*.76-F*slope,H*.12,H*.51,H*.51,'#fff9dc',.56)
 asphalt()
 if(!night&&!wet){
  for(let n=Math.floor(camZ/32)*32+8;n<camZ+108;n+=32){
   const z=n-camZ
   if(z<1)continue
   stroke('#10142766',F/z*.092,proj(z,ROAD),proj(z+2,ROAD-6))
   stroke('#10142766',F/z*.15,proj(z+2,ROAD-6),proj(z+2,ROAD-7.4))
  }
 }
 const sorted=vehicles.filter(a=>a.z>camZ+.91&&a.z<camZ+(pref.eco?240:320))
 if(!cam)sorted.push(p)
 sorted.sort((a,b)=>a.z-b.z)
 let j=sorted.length-1
 
 for(let n=floor(camZ/8)+(pref.eco?30:40);n>=floor(camZ/8);n--){
   let z=n*8-camZ
   if(n%4==1&&z>1)lamps(Math.floor(n/4),z)
   if(n%23==13&&z>1.5)overhead((n-13)/23,z)
   barrier(n,Math.max(.18,z))
   while(j>=0&&sorted[j].z-camZ>=z){drawCar(sorted[j],sorted[j]===p);j--}
 }
 if(cam==1){
  const col=car.color
  g.fillStyle=gradient(g,0,H*.81,0,H,[tone(col,1.18,50),tone(col,.53,13),tone(col,.22,7)])
  g.beginPath();g.moveTo(-3,H);g.lineTo(-3,H*.895);g.quadraticCurveTo(W*.5,H*.754,W+2,H*.895);g.lineTo(W+2,H);g.fill()
  if(sky.naturalWidth){
   g.save();g.clip();g.globalAlpha=.22;g.translate(0,H*1.81);g.scale(1,-1);g.drawImage(sky,205+Math.sin(p.z*.005)*160,night?704:wet?380:39,984,293,0,H*.8,W,H*.23);g.restore()
  }
  for(let s of side)stroke('#a9dfff7d',H*.004,[W*(.5+.31*s),H*.862],[W*(.5+.27*s),H])
  if(car.make=='Subaru'){poly(tone(col,1.25,21),[W*.34,H*.957],[W*.394,H*.864],[W*.606,H*.864],[W*.66,H*.957]);stroke(tone(col,.5,2),H*.017,[W*.34,H*.957],[W*.66,H*.957])}
 }
 if(wet){
  g.lineWidth=Math.max(.62,F*.00097);g.strokeStyle='#ebf6ff5a';g.beginPath()
  for(let i=0;i<(pref.eco?105:345);i++){
    const k=(i*.07821+sim*(1.7+extra*.53+(i%5)*.31))%1
    const x=(i*.72485%1)*W,y=k*H
    g.moveTo(x,y);g.lineTo(x+((x-W/2)*extra*.029-2),y+H*(.011+(i%8)*.003))
  }g.stroke()
  for(let i=0;i<(pref.eco?10:51);i++){
   const x=(i*.6137%1)*W,y=((i*.1972+sim*(.036+.01*(i%6)))%1)*H,r=H*(.0013+.001*(i%5))
   g.beginPath();g.arc(x,y,r,.2,2.1);g.strokeStyle='#eafaff66';g.stroke();g.beginPath();g.arc(x,y,r,2.29,4.9);g.strokeStyle='#050a183f';g.stroke()
  }
 }
 g.fillStyle=vig;g.fillRect(0,0,W,H)
 if(p.flash>0){g.fillStyle='rgba(255,52,25,'+p.flash*.66+')';g.fillRect(0,0,W,H)}
}
