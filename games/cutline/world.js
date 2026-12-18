const canvas=document.querySelector('#road'),sky=new Image()
let g=canvas.getContext('2d',{alpha:false})
sky.src='sky.webp'
const ROAD=LANE*2+1.37,side=[-1,1],floor=Math.floor
let W,H,F,hor,eye,camZ,camX,origin,slope,vanish,fogColor,street,towers,signs,vig,blobs={},laneCache,roadWidth,carCache=new Map()
function surface(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function size(){
 const scale=Math.min(devicePixelRatio||1,(pref.eco?900:2150)/Math.max(innerWidth,innerHeight),(pref.eco?555:1230)/innerHeight)
 W=canvas.width=Math.floor(innerWidth*scale);H=canvas.height=Math.floor(innerHeight*scale)
 prepareMirrors()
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
 const base=night?(wet?[16,21,30]:[31,36,45]):wet?[50,61,69]:[81,83,86]
 const streak=[]
 for(let i=0;i<a.width;i++){
  const x=i/a.width*ROAD*2-ROAD,d=Math.abs(Math.abs(x%LANE)-LANE*.5)
  streak[i]=random(-5,5)-10*Math.exp(-(((d-.78)*3.8)**2))+3*Math.cos(x*12)+random(-2,2)-18*Math.max(0,Math.abs(x)-7.9)
 }
 for(let j=0,k=0;j<a.height;j++)for(let i=0;i<a.width;i++){
   const n=streak[i]+(Math.random()-.5)*(wet?29:39)+(Math.random()>.991?44:0)+2*Math.sin(j*.038+i*.021)
   v[k++]=base[0]+n;v[k++]=base[1]+n;v[k++]=base[2]+n;v[k++]=255
 }
 q.putImageData(data,0,0)
 for(let i=0;i<640;i++){
  q.fillStyle=i%2?'#ffffff14':'#00000025';q.fillRect(random(0,a.width),random(0,a.height),random(.4,2.2),random(12,110))
 }
 for(let x=-2;x<=2;x++){
  const X=768+x*LANE*768/ROAD
  q.fillStyle=x==-2?'#f3b542':'#ebf3fd';q.globalAlpha=night?.77:.91
  if(Math.abs(x)==2){q.fillRect(X-7,0,14,2048);q.fillStyle='#11121c66';q.fillRect(X+11*Math.sign(x),0,5,2048)}
  else for(let j=0;j<2;j++){q.fillRect(X-6,j*1024+118,12,376);q.fillStyle='#b7cadc';q.fillRect(X-4,j*1024+578,8,8)}
 }
 q.globalAlpha=1
 for(let j=0;j<2;j++){q.fillStyle='#05071345';q.fillRect(0,20+j*1024,a.width,3);q.fillStyle='#ffffff14';q.fillRect(0,23+j*1024,a.width,1)}
 for(let i=0;i<12000;i++){
  q.fillStyle='#080a1033';q.fillRect(Math.random()*1536,Math.random()*2048,2,random(1,5))
 }
 // Repaired seams, tar spots and wheel tracks
 for(let i=0;i<45;i++){
  let x=random(70,1490),y=random(0,2048)
  q.beginPath();q.moveTo(x,y)
  for(let j=0;j<26;j++){x+=random(-3,3);y+=random(2,9);q.lineTo(x,y)}
  q.strokeStyle='#01071241';q.lineWidth=random(.5,2.2);q.stroke()
 }
 for(let i=0;i<4;i++){
  const x=768+(i-1.5)*LANE*768/ROAD
  for(const dx of [-1,1]){
   const u=x+dx*66
   const shade=gradient(q,u-27,0,u+27,0,['#06060900','#06060926','#06060900'])
   q.fillStyle=shade;q.fillRect(u-27,0,54,2048)
  }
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
  q.globalAlpha=night?.34:.48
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
 clouds=atmosphere();landmark=radioTower();street=pave();towers=Array.from({length:9},(_,i)=>building(i));signs=[sign(0),sign(1),sign(2)];carCache.clear()
}
function curve(z){return 30*Math.sin(z*.004)+54*Math.sin(z*.00215+1.8)+5*Math.sin(z*.011+.2)}
function roadX(z){return curve(z+camZ)-origin-slope*z-camX}
function proj(z,x=0,h=0){const k=F/Math.max(.04,z);return [vanish+(roadX(z)+x)*k,hor+(eye-h)*k]}
// Only the distant sky uses a cloud texture. The buildings below it are
// anchored to world positions, projected each frame, and fade into haze.
let clouds,landmark
function atmosphere(){
 const a=surface(1536,336),q=a.getContext('2d',{willReadFrequently:true})
 if(sky.naturalWidth){
  const y=night?686:wet?345:3
  // Take just the unoccupied sky above the central mountain ridge.
  for(let i=0;i<3;i++){
   q.save();q.translate(i*512+(i%2?512:0),0);if(i%2)q.scale(-1,1)
   q.drawImage(sky,574,y,354,night?140:132,0,0,512,249);q.restore()
  }
 }
 q.globalCompositeOperation='destination-in'
 q.fillStyle=gradient(q,0,0,0,249,['#fff0','#fff','#fff','#fffa','#fff0']);q.fillRect(0,0,1536,336)
 q.globalCompositeOperation='source-over'
 let seed=1564
 const ran=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<28;j++){
  const x=ran()*1536,y=ran()*166+30,r=ran()*76+22
  for(let i=0;i<9;i++){
   let xx=x+r*(ran()-.5)*2,yy=y+r*(ran()-.5)*.44,w=r*(.3+ran()*.7)
   q.save();q.translate(xx,yy);q.scale(w,w*.22)
   const cloud=q.createRadialGradient(0,0,0,0,0,1),rgb=night?'#809cc6':wet?'#25394c':'#fffffb'
   cloud.addColorStop(0,rgb+(night?'0a':wet?'26':'3a'));cloud.addColorStop(1,rgb+'00')
   q.fillStyle=cloud;q.fillRect(-1,-1,2,2);q.restore()
  }
 }
 return a
}
function radioTower(){
 const a=surface(366,920),q=a.getContext('2d'),color=night?'#ff9c46':'#cc533b'
 const line=(c,w,x,y,u,v)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(x,y);q.lineTo(u,v);q.stroke()}
 const half=t=>10+146*t**3.4
 for(let j=0;j<38;j++){
  const y=178+j*19,b=half(j/38),d=half((j+1)/38),clr=j%12<6?color:night?'#ffc178':'#f2dfce'
  for(const s of side){
   line(clr,6,183+s*b,y,183+s*d,y+20)
   line(clr,3,183+s*b,y,183-s*d,y+19)
  }
  line(clr,3,183-b,y,183+b,y)
 }
 for(let i=0;i<9;i++)line(i%2?color:'#ffe4c5',4+i*1.44,183,i*20+4,183,i*20+24)
 for(const [y,w] of [[219,51],[477,120],[511,105]]){
  q.fillStyle='#3a3843';q.fillRect(183-w/2,y,w,24)
  for(let x=184-w*.5;x<182+w*.5;x+=6){q.fillStyle=night?'#ffe7b1':'#e5dbcf';q.fillRect(x,y+3,4,11)}
  q.fillStyle=color;q.fillRect(183-w/2,y+18,w,6)
 }
 return a
}
function skybox(){
 const top=night?wet?'#0f192c':'#08132c':wet?'#475f75':'#4d96df',bottom=night?'#59647c':wet?'#cdd6df':'#e1edf3'
 g.fillStyle=gradient(g,0,-H*.14,0,hor,[top,night?'#19315a':wet?'#91a4b1':'#91c8ff',bottom]);g.fillRect(0,0,W,H)
 const base=vanish-F*slope
 const width=Math.max(2.35*F,1.55*W)
 let tx=base-width*.5-sim*(wet?8:3.1)*F/1000
 tx=(tx%width+width)%width-width
 g.globalAlpha=night?.53:wet?.85:.78
 for(let x=tx;x<W;x+=width)g.drawImage(clouds,x,hor-F*.518,width+1,F*.614)
 g.globalAlpha=1
 // Rolling foothills at two distances, with a sparse blinking flight path.
 for(let i=0;i<2;i++){
   const z=3850-i*1400
   g.fillStyle=night?(i?'#293b59':'#354b6a'):wet?(i?'#8fa2b3':'#99acbc'):(i?'#9ab6d0':'#acc5dc')
   g.beginPath();g.moveTo(0,hor+H*.1)
   for(let x=0;x<W+7;x+=7){
    const u=(x-base)/F+(origin+camX)/z
    g.lineTo(x,hor-F*((.108-i*.036)+.019*Math.cos(u*17+i)+.007*Math.sin(u*42)+.003*Math.cos(u*147+i)))
   }
   g.lineTo(W,hor+H*.1);g.fill()
 }
 const ax=base+F*(((sim*.016+.21)%2.3)-1.15),ay=hor-F*(.249+.018*Math.sin(sim*.057))
 if(!pref.eco&&ax>-20&&ax<W+20){
  const r=F*.009
  stroke(night?'#bfccd9':'#556e88',r*.26,[ax-r,ay],[ax+r,ay-r*.12])
  stroke(night?'#435273':'#8395a9',r*.24,[ax-r*.64,ay-r*.62],[ax+r*.24,ay],[ax-r*.67,ay+r*.49])
  if(night&&sim%1.8<.22)glow(ax+r,ay,7,7,'#fffada',.98)
 }
 // The far urban layer is built from changing groups of office blocks.
 const cell=76
 for(let i=floor((camZ+1990)/cell);i>floor((camZ+1030)/cell);i--){
  const z=i*cell-camZ,k=F/z,alpha=clamp((1990-z)/280)*clamp((z-1030)/270)
  for(let j=0;j<7;j++){
   const seed=i*23+j*331,xx=(j-3)*135+(hash(seed+21)-.5)*150
   const u=base+(curve(i*cell)+xx-origin-camX)*k
   const h=(39+115*hash(seed))*k,w=(32+63*hash(seed+3))*k
   if(u>W||u+w<0)continue
   g.globalAlpha=alpha
   g.fillStyle=fogColor;g.fillRect(u,hor-h,w,h+20*k)
   g.globalAlpha=alpha*(night?.64:.38)
   g.drawImage(towers[i%9],u,hor-h,w,h+20*k)
  }
 }
 g.globalAlpha=1
 // World-space blocks extend beyond the road's draw distance.
 const far=pref.eco?1080:1490
 for(let j=Math.floor((camZ+far)/38);j>Math.floor((camZ+40)/38);j--){
  const z=j*38-camZ
  for(let s of side){
   const seed=j*17+s*618,h=hash(seed)
   const x=(s*(66+hash(seed+5)*243)+curve(j*38)-origin-camX)
   const k=F/z,center=base+x*k
   if(center<-.35*W||center>W*1.35)continue
   const tower=j%34===11&&s===1
   const height=tower?221:32+94*h*h,width=tower?88:19+26*hash(seed+9)
   const X=center-width*.5*k,Y=hor+(eye-height)*k
   const fog=clamp(.06+z/far*.71+clamp((z/far-.88)*2.3),.10,1)
   g.globalAlpha=1-fog
   if(tower){
    g.drawImage(landmark,X,Y,width*k,height*k)
    if(night&&sim%2.3<1.48)glow(center,Y,9,9,'#ff3c12',.93)
    continue
   }
   const T=towers[floor(hash(seed+12)*towers.length)]
   const D=(height+52)*k,X2=center+width*.5*k
   g.globalAlpha=1
   g.fillStyle=fogColor;g.fillRect(X,Y,width*k,D)
   g.globalAlpha=1-fog
   g.drawImage(T,X,Y,width*k,D)
   const sideW=(base-center)*29/(z+29)
   const xx=sideW>0?X2:X,u=xx+sideW
   g.globalAlpha=1
   const profile=[[xx,Y],[u,Y+(hor-Y)*29/(z+29)],[u,Y+D],[xx,Y+D]]
   poly(fogColor,...profile);g.globalAlpha=1-fog
   poly(night?'#091632':wet?'#506078':'#738ca3',...profile)
   g.fillStyle=night?'#101d34':'#8497a9';g.fillRect(X+width*k*.15,Y-k*3.3,width*k*.43,k*3.4)
   if(h>.66){
    stroke(night?'#21344c':'#647e95',k*.49,[center,Y],[center,Y-k*9])
    if(night&&((sim+seed*21+50000)%3)<2.3)glow(center,Y-k*9,4.5,4.5,'#ff3617',.95)
   }
  }
 }
 g.globalAlpha=1
 g.fillStyle=gradient(g,0,hor-H*.131,0,hor+[.12,.14][+night]*H,[fogColor+'00',fogColor+(night?'60':'85'),fogColor+'00'])
 g.fillRect(0,hor-H*.131,W,H*.285)
}
// A camera mirrored across y=0. All world distances stay in metres.
// Each reflected vertex lands at horizon + focalLength * (eyeHeight + vertexHeight) / depth.
let mirrorBuffer,mirrorSmall,mirrorSoft,mirroring=false,wetWarp
function prepareMirrors(){
 const scale=Math.min(pref.eco?.35:.53,(pref.eco?384:960)/W)
 mirrorBuffer=surface(Math.ceil(W*scale),Math.ceil(H*scale))
 mirrorSmall=surface(mirrorBuffer.width,Math.max(48,Math.floor(mirrorBuffer.height*.29)))
 mirrorSoft=surface(Math.floor(mirrorBuffer.width*.53),Math.max(22,Math.floor(mirrorBuffer.height*.078)))
 wetWarp=new Float32Array(8192)
 let seed=21
 for(let i=0;i<wetWarp.length;i++){
  seed=(seed*16807)%2147483647
  wetWarp[i]=(seed/2147483647-.5)*1.65+.17*Math.sin(i*.17)
 }
}
function sceneProps(reversed,sorted){
 const lo=Math.floor(camZ/8),hi=lo+(pref.eco?30:40)
 // Lamp poles and support columns are always outside the carriageway.
 // Draw the full structural pass before the continuous inside wall.
 for(let n=hi;n>=lo-2;n--){
  const z=n*8-camZ
  if(n%4===1&&z>1){
    const nearest=Math.floor((n-13)/23)
    if(!(nearest%3===1&&n-(nearest*23+13)<2))lamps(Math.floor(n/4),z)
  }
  if(n%23===13&&(z>1.5||((n-13)/23)%3===1&&z+14>1))overhead((n-13)/23,z)
 }
 for(let n=hi;n>=lo;n--)barrier(n,Math.max(.18,n*8-camZ),(n+1)*8-camZ)
 const close=[],mist=[]
 for(let i=sorted.length-1;i>=0;i--){
  const a=sorted[i]
  if(reversed)reflectedVehicle(a)
  else drawCar(a,a===p,close,mist)
 }
 if(!reversed){
  coachwork.render(g,close,pref.eco?1:1.15)
  for(const fn of mist)fn()
  if(collisions.debris.length)crashFX(g,roadLocation,false)
 }
}
function reflectedVehicle(a){
 const player=a===p,c=player?car:a.c
 const z=a.z-camZ,front=z+c.l*.5,rear=z-c.l*.5
 if(rear<.6)return
 const k=F/rear,pos=proj(z,a.x),width=k*c.w
 if(pos[0]<-width*2||pos[0]>W+width*2)return
 const brake=player?p.brake>.16:a.braking,w=c.w*.5,h=c.h
 const body=night?'#040914':tone(c.color,.31,8)
 const taillight=clamp((c.body==='e'?.54:.49)*h,.48,.96)
 const co=Math.cos(a.yaw),sn=Math.sin(a.yaw)
 const local=(x,y,d)=>proj(z+d*co-x*sn,a.x+x*co+d*sn,y)
 const l=c.l*.5
 for(const s of side){
  poly(body,local(w*s,0,-l),local(w*s,0,l),local(w*s,h*.62,l),local(w*s,h*.62,-l))
  poly(body,local(-w,0,l*s),local(w,0,l*s),local(w,h*.62,l*s),local(-w,h*.62,l*s))
 }
 poly('#070c16',local(-w,h*.62,-l),local(w,h*.62,-l),local(w*.77,h,0),local(-w*.77,h,0))
 if(a.ignited){glow(...local(0,.86,l*.6),width*.83,width*1.13,'#ff5812',.81);return}
 if(co<0)return
 const beam=brake?1:(night?.98:.52)
 for(const s of side){
  const a=local(w*.77*s,taillight,-l)
  glow(...a,width*.31,width*.77,'#e40809',beam*.86)
  glow(...a,width*.139,width*.55,'#ff1910',beam)
  glow(...a,width*.083,width*.13,'#ffe3a0',beam)
 }
 if(c.light==='bar'||c.light==='ring')stroke('#fe2b18',k*.048,local(-w*.75,taillight,-l),local(w*.75,taillight,-l))
}
function wetRoad(sorted){
 const display=g,eyeHeight=eye,mb=mirrorBuffer
 const sx=mb.width/W,sy=mb.height/H
 g=mb.getContext('2d')
 try{
  mirroring=true
  g.setTransform(1,0,0,1,0,0)
  // Distant sky and buildings have negligible parallax at ground level.
  g.translate(0,hor*sy*2);g.scale(sx,-sy)
  g.fillStyle=night?'#111b34':'#657786';g.fillRect(0,-H,W,H*2)
  g.drawImage(display.canvas,0,0,W,H)
  eye=-eyeHeight
  sceneProps(true,sorted)
 }finally{g=display;eye=eyeHeight;mirroring=false}
 // Downsample vertically to model rough asphalt, with a broader specular lobe on bright sources.
 const sm=mirrorSmall,soft=mirrorSoft
 sm.getContext('2d').drawImage(mb,0,0,sm.width,sm.height)
 soft.getContext('2d').drawImage(sm,0,0,soft.width,soft.height)
}
function layRoad(){
 const step=pref.eco?2:1
 const sm=mirrorSmall,soft=mirrorSoft
 const top=Math.ceil(hor+eye*F/(pref.eco?247:324))
 const blur=clamp((p.v-13)/52)
 for(let y=top;y<H;y+=step){
  const elev=y+step*.5-hor,z=eye*F/elev,k=F/z,world=camZ+z
  const a=vanish+(roadX(z)-ROAD)*k,b=2*ROAD*k
  const n=b>1280?0:b>640?1:b>320?2:b>158?3:4
  const tile=street[n],Y=(((world%24)+24)%24)/24*tile.height
  const count=clamp((z*step/elev+blur*.043)*tile.height/24,1,tile.height*.07)
  g.drawImage(tile,0,clamp(tile.height-Y-count*.5,0,tile.height-count),tile.width,count,a,y,b,step)
  if(!wet)continue
  const l=Math.max(0,a),r=Math.min(W,a+b)
  if(r-l<=0)continue
  const noise=wetWarp[Math.floor(world*68)&8191],fresnel=clamp(1-eye/z)
  const mixWet=.83+.12*Math.sin(.72*world)+noise*.12
  const wobble=noise*(.6+.004*F*clamp(elev/H))
  const reflectionY=(y+step*.5+wobble*2.8)/H
  const u=clamp((l+wobble)/W,0,.999),dw=r-l
  const v=clamp(reflectionY*sm.height-.5,0,sm.height-1)
  g.globalAlpha=mixWet*(.19+.38*fresnel*fresnel)
  g.drawImage(sm,u*sm.width,v,dw*sm.width/W,1,l,y,dw,step)
  if(!pref.eco){
   g.globalAlpha=clamp(.17+noise*.069)
   g.drawImage(soft,u*soft.width,clamp(reflectionY*soft.height-.5,0,soft.height-1),dw*soft.width/W,1,l,y,dw,step)
  }
  g.globalAlpha=1
 }
}
function headlights(){
 if(!night&&!wet)return
 const front=p.z+car.l*.47-camZ
 g.save()
 g.globalCompositeOperation='lighter'
 for(const s of side){
   const lamp=p.x+s*car.w*.36
   // Use overlapping soft footprints. Widths are in road space.
   for(let j=0;j<8;j++){
    const dz=3.8+j*4.65,z=front+dz,k=F/z
    const x=lamp+dz*(p.yaw+s*.049)
    const strength=(night?.099:.043)*Math.exp(-((j-2)**2)/10)
    glow(...proj(z,x),k*(1.98+dz*.16),k*eye*8.9/z,'#a5cdff',strength)
   }
 }
 g.restore()
}
function asphalt(sorted){
 if(wet)wetRoad(sorted)
 layRoad()
 glow(vanish,hor,F*.36,F*.056,fogColor,.32)
 headlights()
}
const hash=n=>{const v=Math.sin(n*78.233)*43758.545;return v-Math.floor(v)}
function nearBuildings(n,z){
 const a=hash(n),side=n%2?-1:1
 if(a<.435||z<2)return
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
  const skin=towers[(n+35)%9],steps=pref.eco?3:Math.min(16,Math.ceil(face/9))
  for(let i=0;i<steps;i++){
   const A=proj(z+i*width/steps,x,tall),B=proj(z+(i+1)*width/steps,x,tall)
   g.drawImage(skin,i*256/steps,0,256/steps,576,Math.min(A[0],B[0]),A[1],Math.abs(B[0]-A[0])+.7,F/(z+i*width/steps)*(tall+26))
  }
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
  if(night&&(sim+11*n)%2.9<2.1)glow(...proj(z,ax,tall+3.5),7,7,'#ff3d32')
 }
 let opacity=clamp(z/505,0,.56)
 if(opacity>.02){g.globalAlpha=opacity;poly(fogColor,far,apex,edge,[edge[0],bottom[1]],bottom,farbottom);g.globalAlpha=1}
}
function barrier(n,z,end){
 if(end<=z)return
 for(const s of side){
  const x=ROAD*s
  let a=proj(z,x),b=proj(end,x)
  if(s<0&&Math.max(a[0],b[0])<0||s>0&&Math.min(a[0],b[0])>W)continue
  const stripe=(lo,hi,color,offset=0)=>{
   const X=x+offset*s
   poly(color,proj(z,X,lo),proj(end,X,lo),proj(end,X,hi),proj(z,X,hi))
  }
  const base=gradient(g,...proj(z,x,.41),...proj(end,x,.41),
    [n,n+1].map(i=>night?((i%4+4)%4===1?'#455263':(i%4+4)%4===3?'#131c2a':'#26354a'):wet?(i%2?'#677486':'#73808a'):(i%2?'#95989b':'#a2a4aa')))
  if(mirroring){
   stripe(0,1.04,night?'#141c28':'#455664')
   stripe(1.42,1.49,night?'#657783':'#bcc3c9')
   if((Math.floor(n/24)+s+8)%5==1)stripe(1.04,4.25,night?'#1b2438':'#505f71')
   continue
  }
  stripe(-.08,1.02,base);stripe(0,.17,'#08101d77');stripe(.18,.22,'#11131a4a');stripe(.85,1,'#12233455')
  if(z<70&&!pref.eco){
   stripe(.985,1.0,'#070e1f88');stripe(.722,.747,'#10182637')
   for(let m=0;m<4;m++){
    const Z=n*8-camZ+m*2+.19;if(Z<z)continue
    stroke('#01061069',F/Z*.034,proj(Z,x,.84),proj(Z,x,.8))
    stroke('#c8c9cd3b',F/Z*.04,proj(Z,x,.796),proj(Z,x,.77))
   }
   stripe(.07,.084,'#b4c1d643')
  }
  stripe(1,1.055,night?'#8291a5':'#e1e4e6')
  stroke('#0d111977',F/z*.026,proj(z,x,0),proj(z,x,1))
  if(!pref.eco||z<25)for(let i=0;i<3;i++){
   const where=n*8-camZ+i*2.6;if(where<z)continue;let xx=proj(where,x,1.01),yy=proj(where,x,1.48)
   stroke(night?'#353e51':'#637385',F/where*.098,xx,yy)
  }
  stripe(1.41,1.49,night?'#4e6073':'#495563');stripe(1.49,1.53,night?'#95a1a9':'#e8e9e7')
  const xy=proj(z+.08,x,.65),r=F/z
  g.fillStyle='#faad4d';g.fillRect(...xy,.092*r,.078*r)
  if(night)glow(...xy,.18*r,.18*r,'#ff9232',.76)
  if((Math.floor(n/24)+s+8)%5==1){
   stripe(1.04,4.25,night?'#151f32':'#4d6079')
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
    if(mirroring){
     glow(...end,k*.91,k*4.25,clr,.93)
     glow(...end,k*.36,k*2.12,'#ffffe9',.92)
    }else{
     const foot=proj(z,x-2.16*s)
     glow(...foot,k*5.2,k*.66,clr,night?.22:.075)
     glow(...end,k*2.2,k*.18,'#fff4cd',.52)
    }
  }
 }
}
function overhead(n,z){
 const X=ROAD+.34
 if(n%3===1){
   const far=z+14,near=Math.max(.25,z),D=Math.max(190,far*(W/F+1))
   const strip=(z0,z1,y0,y1,col)=>poly(col,proj(z0,-D,y0),proj(z0,D,y0),proj(z1,D,y1),proj(z1,-D,y1))
   if(!mirroring){
    const shadeStart=Math.max(.18,z),shadeEnd=z+14
    for(let m=shadeStart;m<shadeEnd;m+=3){
     const t=Math.min(m+3,shadeEnd)
     poly('#02071355',proj(m,-ROAD),proj(m,ROAD),proj(t,ROAD),proj(t,-ROAD))
    }
   }
   // Front-to-back depth along the span. Clip the near face as the
   // camera enters, retaining the girders until the far edge passes.
   for(let depth of [z+12,z+1.1])if(depth>.7)for(const s of side){
    const x=s*11.9,pts=[proj(depth,x-1,0),proj(depth,x+1,0),proj(depth,x+1,6.44),proj(depth,x+1.64,7.4),proj(depth,x-1.64,7.4),proj(depth,x-1,6.44)]
    poly(gradient(g,...pts[0],...pts[1],night?['#0b1020','#263041','#111825']:['#30373e','#94999c','#4e5258']),...pts)
   }
   strip(near,far,7.4,7.4,night?'#090d18':'#393e48')
   if(z<140){
    for(let j=7;j>=0;j--){
     const u=z+.45+j*1.69
     if(u<.25)continue
     strip(u,u+.49,7.09,7.09,night?'#161d25':'#595f65')
     strip(u,u,7.09,7.46,night?'#0c131d':'#262831')
    }
    for(const x of [-7,7]){
     const w=.21
     poly(night?'#343b47':'#797e81',proj(near,x-w,7.05),proj(near,x+w,7.05),proj(far,x+w,7.05),proj(far,x-w,7.05))
     if((night||wet)&&z+6.5>1){
      const q=proj(z+7,x,6.99)
      glow(...q,F/(z+7)*1.9,F/(z+7)*1.1,'#ffd199',.73)
      stroke('#fff2d2',F/(z+7)*.18,proj(z+6.5,x,6.98),proj(z+8,x,6.98))
     }
    }
   }
   if(z<=.25)return
   const k=F/z
   // Commuter trains cross on the viaduct, behind its outer parapet.
   const dir=n%2?1:-1,track=z+3.2
   if(track>2){
    const lead=((sim*23+n*57+250)%492)-158
    for(let j=0;j<8;j++){
     const x=dir*(lead-j*19.4)
     if(Math.abs(x)>142)continue
     const rect=(l,r,b,t,color)=>{
      const a=proj(track,x+l,t),d=proj(track,x+r,b)
      g.fillStyle=color;g.fillRect(...a,d[0]-a[0],d[1]-a[1])
     }
     rect(-9.35,9.35,9.12,12.08,night?'#515e72':'#ccd1d2')
     rect(-8.58,8.58,12.08,12.28,night?'#313e52':'#868e94')
     rect(-9.34,9.34,9.55,9.91,n%2?'#149392':'#e8753c')
     rect(-9.34,9.34,10.08,11.6,night?'#121927':'#374755')
     for(let i=0;i<10;i++){
      const x0=-8.92+i*1.82
      rect(x0,x0+1.41,10.23,11.43,night?'#ffdf9f':'#718695')
     }
     if(j===0&&night)glow(...proj(track,x+dir*9.17,10.21),k*1.45,k*1.45,'#ffedba',.96)
    }
   }
   strip(z,z,7.39,9,night?'#202c3d':'#83858c')
   strip(z,z,7.53,8.77,night?'#151c2c':'#626972')
   strip(z,z,8.97,9.21,night?'#576477':'#b4b5ac')
   strip(z,z,9.37,9.45,night?'#3b495c':'#909995')
   for(let x=-72;x<=72;x+=3.2)stroke(night?'#384356':'#757b7d',k*.087,proj(z,x,9),proj(z,x,9.4))
   return
 }
 const k=F/z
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
function drawCar(a,player,close,mist){
 const z=a.z-camZ,c=player?car:a.c,dist=Math.max(.9,z),size=F/dist*c.w,pt=proj(dist,a.x)
 if(pt[0]<-size*2||pt[0]>W+size*2)return
 const braking=player?p.brake>.16:a.braking
 const yaw=a.yaw+Math.atan((curve(a.z+1)-curve(a.z-1))*.5-slope)
 if(!night&&!wet&&dist>c.l*.5+.4){
  // Soft-edged sun shadow follows the yaw, shoulders and cabin silhouette.
  const layers=size<65?1:pref.eco?3:5
  const cs=Math.cos(a.yaw),sn=Math.sin(a.yaw)
  for(let i=0;i<layers;i++){
   const f=layers===1?0:(i/(layers-1)-.5)*.26
   const dx=c.w*.485+f,dz=c.l*.477+f
   const corner=(u,v,h)=>proj(dist+dz*v*cs-dx*u*sn+.27*h,a.x+dx*u*cs+dz*v*sn-.69*h)
   poly(layers===1?'#01092263':layers===3?'#01092229':'#01092219',
    corner(.84,-1,.03),corner(1,-.82,.04),corner(1,.87,.07),corner(.78,1,.18),corner(-.71,1,.68),
    corner(-1,.79,.74),corner(-.83,.23,c.h),corner(-.85,-.27,c.h),corner(-1,-.85,c.h*.6),corner(-.89,-.986,c.h*.48),corner(-.71,-1,.04))
  }
 }
 const heading=yaw
 const bright=1/(1+Math.pow((a.z-8-32*Math.round((a.z-8)/32))/7.7,2))
 const contact=proj(Math.max(1,dist-c.l*.49),a.x-Math.sin(a.yaw)*c.l*.49)
 glow(pt[0],pt[1],size*1.17,size*.57,'#01030a',.95)
 glow(contact[0],contact[1]-size*.057,size*.98,size*.21,'#000104',.99)
 if(!wet&&night)for(let h of side){
   const v=proj(Math.max(1,dist-c.l*.49),a.x-Math.sin(a.yaw)*c.l*.49+c.w*.365*h)
   glow(...v,size*.46,size*.104,'#f31e0c',braking?.52:.17)
 }
 const opts={player,shell:a.shell,wreck:a.wreck,burn:a.ignited,wheelTravel:a.travel??a.z,positionZ:a.z,lateral:a.x,pitch:a.pitch||0,x:pt[0],y:hor,dist,scale:F,elevation:eye,heading,dark:night,brake:braking,blink:a.lane!==a.goal&&Math.sin(sim*11)>0?Math.sign(a.goal-a.lane):0,details:player||size>59,light:bright,roll:a.roll||0}
 if(!player&&!a.shell&&z>(pref.eco?19:31)){
  const viewAngle=heading-Math.atan2(pt[0]-vanish,F)
  const angleStep=Math.round(viewAngle*9)
  const id=[c.id,a.col,braking,opts.blink,angleStep,pref.cam,!!maps[c.atlas||0].naturalWidth].join('/')
  let bitmap=carCache.get(id)
  if(!bitmap){
   if(carCache.size>180)carCache.clear()
   bitmap=surface(224,138)
   carMesh(bitmap.getContext('2d',{willReadFrequently:true}),c,a.col,{...opts,x:112,y:110-eye*84/c.w,dist:30,heading:angleStep/9,scale:30*84/c.w,details:0})
   carCache.set(id,bitmap)
  }
  const r=size/84
  g.drawImage(bitmap,pt[0]-112*r,pt[1]-110*r,224*r,138*r)
 }else{
  // A single view origin prevents lateral drift as a car moves to the
  // edge of the screen. Only the distant cached views use a relative angle.
  opts.originX=vanish;opts.offset=roadX(dist)+a.x
  opts.details=player||dist<(pref.eco?10:17)
  close.push({c,col:player?c.color:a.col,pose:opts})
 }
 if(wet&&dist<69&&a.v>6)mist.push(()=>{
   for(let s of side){
    const cx=contact[0]+size*.57*s,cy=contact[1]-.032*size
    const density=clamp((a.v-6)/87,0,.54)
    glow(cx,cy,.48*size,.29*size,night?'#b5cce2':'#e0e9f7',density)
    if(pref.eco||dist>29)continue
    for(let j=0;j<20;j++){
     const t=(sim*3.1+hash(j))%1,rnd=hash(j+s*12+10),sx=cx+s*size*(.06+t*.66)*rnd,sy=cy+size*t*(.48-rnd*.64)
     stroke(night?'#d9edff2d':'#f5fcff66',.9,[sx,sy],[sx+s*size*.029*t,sy+size*.024*t])
    }
   }
 })
}
function paintWorld(){
 const cam=pref.cam
 const extra=clamp(p.v/83)
 F=Math.min(H*(1.24-extra*.127),W*(W<H?.94:.935))
 hor=H*(cam?.46:.388)+p.pitch*.30*H
 eye=(cam==1?car.h*.855:cam==2?.72:2.32)+.0035*Math.sin(p.z*1.3)*extra
 camZ=p.z-(cam==1?-.22:cam==2?-car.l*.47:car.l*.5+6.43)
 camX=cam?p.x:mix(p.x,p.cx,.64)
 slope=(curve(camZ+1)-curve(camZ-1))*.5;origin=curve(camZ)
 vanish=W*.5-F*p.yaw*(cam?.47:.21)
 if(p.shake>.02&&pref.shake){hor+=random(-1,1)*p.shake*H*.023;vanish+=random(-1,1)*p.shake*H*.021}
 skybox()
 for(let i=floor((camZ+(pref.eco?210:295))/18);i>floor(camZ/18);i--)nearBuildings(i,i*18-camZ)
 if(!wet&&!night)glow(W*.76-F*slope,H*.12,H*.51,H*.51,'#fff9dc',.56)
 const sorted=vehicles.filter(a=>a.z>camZ+.91&&a.z<camZ+(pref.eco?240:320))
 if(!cam)sorted.push(p)
 sorted.sort((a,b)=>a.z-b.z)
 asphalt(sorted)
 if(collisions.tracks.length)wheelMarks(g,roadLocation)
 if(!night&&!wet){
  for(let n=Math.floor(camZ/32)*32+8;n<camZ+108;n+=32){
   const z=n-camZ
   if(z<1)continue
   stroke('#10142766',F/z*.092,proj(z,ROAD),proj(z+2,ROAD-6))
   stroke('#10142766',F/z*.15,proj(z+2,ROAD-6),proj(z+2,ROAD-7.4))
  }
 }
 sceneProps(false,sorted)
 if(cam==1){
  const col=car.color
  g.fillStyle=gradient(g,0,H*.81,0,H,[tone(col,.84,34),tone(col,.37,19),tone(col,.19,11),tone(col,.48,9)])
  g.beginPath();g.moveTo(-3,H);g.lineTo(-3,H*.895);g.quadraticCurveTo(W*.5,H*.754,W+2,H*.895);g.lineTo(W+2,H);g.fill()
  if(sky.naturalWidth){
   g.save();g.clip()
   const rz=p.z-8-32*Math.round((p.z-8)/32)
   for(let s of side){
    const delta=(ROAD-1.94)*s-p.x,xx=W*.5+delta*F*.048
    glow(xx,H*.86+rz*F*.011,F*.134,F*.042,'#ffeed2',night?.46:.09)
   }
   g.restore()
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
 impactView()
}
// Road-space effects. Both views sample the same particles, tracks, poses,
// and deformed meshes at simulation time, including when driving past a crash.
function wheelMarks(q,loc){
 q.save();q.lineCap='round'
 for(const [x,z,X,Z,time] of collisions.tracks){
  const a=loc(x,z,.009),b=loc(X,Z,.009)
  if(!a||!b)continue
  q.globalAlpha=.51*clamp((time+7-sim)/2)
  q.strokeStyle='#040711';q.lineWidth=clamp(.172*b[2],.5,32)
  q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.stroke()
 }
 q.restore()
}
function crashFX(q,loc,mini){
 q.save()
 const halo=(x,y,r,rgb,alpha)=>{
  if(r<.3||alpha<=0)return
  const gr=q.createRadialGradient(x,y,0,x,y,r)
  gr.addColorStop(0,rgb+'ff');gr.addColorStop(.44,rgb+'97');gr.addColorStop(1,rgb+'00')
  q.globalAlpha=clamp(alpha);q.fillStyle=gr;q.fillRect(x-r,y-r,r*2,r*2)
 }
 for(const particle of collisions.debris){
  const o=particle,pos=loc(o.x,o.z,o.y)
  if(!pos)continue
  const [x,y,k]=pos,t=o.life/o.total,r=clamp(o.r*k,.6,q.canvas.height*.29)
  if(x< -4*r||x>q.canvas.width+4*r||y< -4*r||y>q.canvas.height+4*r)continue
  if(!mini&&!pref.cam&&o.z>p.z+1&&Math.abs(x-vanish)<F*car.w*.062&&y>hor+(eye-car.h)*F/10)continue
  if(o.kind==='smoke'){
   halo(x,y,r*(3.41-2.27*t),o.col,t*.55)
  }else if(o.kind==='flame'){
   q.globalCompositeOperation='lighter'
   halo(x,y,r*1.72,'#ff4f09',t*.88);halo(x,y,r*.86,'#ffcd47',t)
   q.globalCompositeOperation='source-over'
  }else if(o.kind==='spark'){
   const u=loc(o.x-.032*o.vx,o.z-.032*o.vz,o.y-.032*o.vy)
   if(!u)continue
   q.globalAlpha=clamp(t*2);q.strokeStyle=t>.63?'#fff2a2':'#ff932e';q.lineWidth=Math.max(.75,r)
   q.beginPath();q.moveTo(x,y);q.lineTo(u[0],u[1]);q.stroke()
   if(!pref.eco)halo(x,y,4*r,'#ff6620',t*.68)
  }else{
   q.save();q.globalAlpha=clamp(t*4);q.translate(x,y);q.rotate(t*17+o.vx)
   q.fillStyle=o.col;q.beginPath();q.moveTo(-r,-r*.3);q.lineTo(r*.45,-r*.54);q.lineTo(r,r*.42);q.lineTo(-r*.5,r*.7);q.fill()
   q.strokeStyle='#f1fcffab';q.lineWidth=.67;q.stroke();q.restore()
  }
 }
 for(const a of vehicles){
  if(!a.ignited)continue
  const t=sim-a.ignition,pt=loc(a.x,a.z,1.07)
  if(!pt||t<0||t>.65)continue
  const [x,y,k]=pt,r=k*(.91+t*6)
  q.globalCompositeOperation='lighter'
  halo(x,y,r*2.65,'#ff5515',1-t*1.7);halo(x,y,r,'#fff49c',1-t*3.8)
  q.globalCompositeOperation='source-over'
 }
 q.restore()
}
function roadLocation(x,z,h){
 z-=camZ
 if(z<.82||z>146)return
 const a=proj(z,x,h)
 return [a[0],a[1],F/z]
}
let incidentFeed,lastIncident,lastFeedTime=-1
function impactView(){
 const marker=collisions.camera
 if(!marker||!pref.impactCam)return
 const small=W<650||W<H
 const width=Math.min(W*(small?.54:.35),H*.542,580),height=width*.363
 const left=(W-width)/2,top=small?.105*H:H*.019
 const since=sim-marker.start
 const a=marker.focus
 if(!incidentFeed)incidentFeed=surface(480,174)
 const feed=incidentFeed
 if(lastIncident!==marker||sim-lastFeedTime>=(pref.eco?.077:.039)){
  const q=feed.getContext('2d'),w=feed.width,h=feed.height
  lastIncident=marker;lastFeedTime=sim
  // An independent roadside tracking camera, no time scaling or change
  // to the main driving camera. Widen the shot as the pileup grows.
  const extent=clamp((marker.group.count-1)*.34)
  const distance=9.75+5*extent,elev=3.05+2.65*extent,lens=419
  const angle=marker.side*-.82,sn=Math.sin(angle),cs=Math.cos(angle)
  const horizon=h*.54-(elev-.7)*lens/distance
  const project=(x,z,y)=>{
   const dx=x-a.x,dz=z-a.z,d=distance+sn*dx+cs*dz
   if(d<.5||d>42)return
   const k=lens/d
   return [w*.5+(cs*dx-sn*dz)*k,horizon+(elev-y)*k,k,d]
  }
  q.fillStyle=gradient(q,0,0,0,h,night?['#344355','#18212a','#111724']:wet?['#727f8e','#4a5561','#313e49']:['#a3a6ac','#656c71','#3f434d'])
  q.fillRect(0,0,w,h)
  // Clip a strip analytically against the camera's near plane.
  function strip(x0,x1,z0,z1,y,color){
   const near=x=>a.z+(.52-distance-sn*(x-a.x))/cs
   const lo=Math.max(z0,near(x0),near(x1))
   if(z1<=lo)return
   const corners=[project(x0,lo,y),project(x1,lo,y),project(x1,z1,y),project(x0,z1,y)]
   if(corners.some(p=>!p))return
   q.fillStyle=color;q.beginPath()
   for(const p of corners)q.lineTo(p[0],p[1])
   q.closePath();q.fill()
  }
  for(let j=-2;j<=2;j++){
   const x=j*LANE
   for(let n=-2;n<=2;n++)if(Math.abs(j)!==2||n===0){
    const line=12*(Math.floor(a.z/12)+n)
    strip(x-.067,x+.067,Math.abs(j)===2?a.z-24:line,Math.abs(j)===2?a.z+26:line+4.37,.002,j===-2?'#eeae45':'#c7d2deab')
   }
  }
  for(const s of side){
   const x=ROAD*s
   strip(x-.28,x+.28,a.z-24,a.z+23,.95,night?'#566576':'#a7b0bb')
  }
  wheelMarks(q,project)
  const batch=[]
  const nearby=vehicles.filter(b=>Math.abs(b.z-a.z)<18&&Math.abs(b.x-a.x)<12)
  if(Math.abs(p.z-a.z)<12)nearby.push(p)
  for(const b of nearby){
   const pos=project(b.x,b.z,0),c=b===p?car:b.c
   if(!pos||pos[3]<3.1||pos[0]<-pos[2]*3.5||pos[0]>w+pos[2]*3.5)continue
   const [x,y,k,dist]=pos
   q.fillStyle='#02061072'
   q.beginPath();q.ellipse(x,y-k*.08,k*c.w*.96,k*.41,0,0,TAU);q.fill()
   const pose={originX:w*.5,offset:(x-w*.5)/k,y:horizon,dist,scale:lens,elevation:elev,
    heading:b.yaw-angle,dark:night,brake:b===p?b.brake>.16:b.braking,details:b===a||!pref.eco&&dist<12,
    lateral:b.x,positionZ:b.z,light:.9,roll:b.roll||0,pitch:b.pitch||0,wheelTravel:b.travel??b.z,
    shell:b.shell,burn:b.ignited,wreck:b.wreck}
   batch.push({c,col:b.col||c.color,pose})
  }
  coachwork.render(q,batch)
  crashFX(q,project,true)
  q.fillStyle=gradient(q,0,0,0,45,['#050913da','#05091300']);q.fillRect(0,0,w,45)
  q.fillStyle='#ff714c';q.beginPath();q.arc(18,17,4.2,0,TAU);q.fill()
  q.font='800 13px Inter, sans-serif';q.fillStyle='#ffffff';q.textAlign='left';q.fillText('IMPACT CAM',30,22)
  const label=marker.group.count>1?marker.group.count+' CARS':a.wreck?'WRECKED':'LIVE'
  q.textAlign='right';q.fillStyle='#d4ff40';q.fillText(label,w-14,22)
 }
 g.save()
 g.globalAlpha=clamp(Math.min(since*13,(marker.until-sim)*4.7))
 g.beginPath();g.roundRect(left,top,width,height,Math.max(5,width*.032));g.clip()
 g.drawImage(feed,left,top,width,height)
 g.strokeStyle='#cfdeedaa';g.lineWidth=Math.max(2,width*.006);g.stroke()
 g.restore()
}
