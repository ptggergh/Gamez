const signCache=new Map()
function sign(text,color='#eee',bg='',wide=1024){
 let key=[text,color,bg,wide].join('|')
 if(!signCache.has(key)){
  const map=tex(wide,256,(g,w,h)=>{
   if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}
   g.fillStyle=color;g.font='italic 1000 206px Arial,sans-serif';g.textAlign='center'
   g.fillText(text,w/2,205,w*.96)
  })
  signCache.set(key,unlit(0xffffff,{map,alphaTest:.28}))
 }
 return signCache.get(key)
}
function panel(p,m,x,y,z,w,h){return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z)}
let seed=18421
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function grain(asphalt){
 const d=tex(512,512,(g,w,h)=>{
  const pic=g.createImageData(w,h)
  for(let i=0;i<w*h;i++){
   let n=(rnd()-.5)*(asphalt?85:33)+135+rnd()*7
   pic.data.set([n,n+2,n+6,255],4*i)
  }
  g.putImageData(pic,0,0)
  for(let j=0;j<1100;j++){
   g.fillStyle=rnd()>.4?'#11141b17':'#eef1ff0f'
   g.fillRect(rnd()*512,rnd()*512,rnd()*3,rnd()*73)
  }
  if(!asphalt){
   g.fillStyle='#171820ab'
   g.fillRect(0,0,1,512);g.fillRect(0,0,512,1)
  }
 })
 d.wrapS=d.wrapT=T.RepeatWrapping;return d
}
const grout=grain(false);grout.repeat.set(12,12)
let floorMat=material(0x616471,.26,.455,{map:grout,transparent:true,opacity:.877,depthWrite:false})
let floor=pad(showroom,floorMat,0,0,0,36,36)
floor.renderOrder=-3
const bayTint=unlit(0x191e25),bayChar=unlit(0x2a303a),slat=unlit(0x393d48),post=unlit(0x11151b),bright=unlit(0xe3f3ff),led=unlit(0xff481d),concrete=alloy(0x45474e,.26,.66)
const building=G(showroom),lit=G(showroom)
building.rotation.y=lit.rotation.y=.51
for(let i=0;i<4;i++){
 const wall=G(building),lights=G(lit)
 wall.rotation.y=lights.rotation.y=PI*.5*i
 box(wall,bayTint,0,3,-8.1,16.2,6.3,.18)
 box(wall,post,0,.29,-7.9,16,.58,.13)
 box(wall,post,0,4.6,-7.8,16,.84,.24)
 for(let k=-4;k<=4;k++){
  let x=k*1.92
  box(wall,bayChar,x,2.08,-7.96,1.86,3.1,.13)
  box(wall,post,x-.91,2.25,-7.81,.066,4.5,.23)
  box(wall,slat,x-.88,2.25,-7.7,.018,4.44,.023)
  for(let j=0;j<6;j++)box(wall,bayTint,x,1.07+j*.438,-7.88,1.78,.418,.03)
  box(wall,post,x,3.67,-7.74,1.91,.65,.26)
  box(wall,bright,x,3.69,-7.58,1.83,.296,.02)
  for(let j=0;j<3;j++)box(wall,bayTint,x+.45-.47*j,3.69,-7.54,.035,.31,.06)
  glow(lights,x,3.64,-7.32,0xc5daff,5,2,.16)
  if(k%3===0){
   box(wall,post,x-.9,2.3,-7.34,.39,4.6,.69)
   box(wall,slat,x-.78,2.3,-6.99,.05,4.6,.04)
   box(wall,led,x-.9,1.83,-6.98,.051,2.96,.036)
   glow(lights,x-.9,1.83,-6.92,0xff320e,.74,5,.41)
  }
 }
 box(wall,post,0,.548,-7.68,16,.28,.23)
 box(wall,led,0,.62,-7.54,16,.045,.02)
 box(wall,slat,0,.481,-7.54,16,.053,.02)
 for(let k=-3;k<=3;k++)glow(lights,k*2.34,.62,-7.4,0xff3008,6,.8,.31)
 const x=3.95
 box(wall,bayTint,x,2,-7.5,4.83,2.5,.2)
 panel(wall,sign('0'+(i+1),'#676e79','',420),x,2.11,-6.89,2.38,1.79)
 for(let j=0;j<3;j++)box(wall,led,x-1.76+j*.19,2.1,-6.86,.127,1.12,.02).rotation.z=-.29
 for(let j=0;j<3;j++){
  let x=-6.3+j*1.41
  box(wall,post,x,.55,-6.62,1.38,1.1,.88)
  box(wall,slat,x,1.1,-6.62,1.38,.06,.9)
  for(let z=0;z<5;z++)box(wall,bayChar,x,.19+z*.19,-6.17,1.34,.16,.02)
  box(wall,bright,x,2.3,-6.94,1.37,.032,.08)
 }
}
box(building,post,0,5.2,0,18,.15,18)
for(let k=-3;k<=3;k++){
 box(building,bayTint,k*2.28,4.92,0,.17,.52,16)
 box(building,bayChar,0,4.62,k*2.34,16,.22,.16)
 for(let j=-1;j<=1;j++){
  box(building,post,j*5,4.38,k*2.34,4.71,.12,.53)
  for(let x of [-.125,.125])box(building,white,j*5,4.3,k*2.34+x,4.49,.042,.091)
 }
}
batch(building)
const lines=G(showroom)
for(let s of [-1,1]){
 box(lines,slat,1.72*s,.004,0,.018,.006,6.43)
 box(lines,slat,0,.005,s*3.217,3.45,.007,.018)
 for(let z of [-1,1]){
  box(lines,led,1.72*s,.008,2.922*z,.044,.01,.59)
  box(lines,led,1.474*s,.008,3.213*z,.53,.01,.041)
 }
 for(let i=-18;i<=18;i++)box(lines,i%5?slat:bayChar,1.828*s,.006,.164*i,i%5?.059:.103,.008,.014)
}
batch(lines)
const trackGrain=grain(true);trackGrain.repeat.set(3,220)
const raceSmoke=[],sparks=[]
let trackBuilt=false,trackSky,tree=[],finishBridge,trackBg,streaks,stripLight
function makeStrip(){
 if(trackBuilt)return
 trackBuilt=true
 const m=G(strip),postM=unlit(0x252c3d),silver=unlit(0x858d9c),redM=unlit(0xd92c15),rail=unlit(0x414751),dark=unlit(0x101521)
 // Give the mile course a run-off area and keep the road in view beyond the line.
 const length=2140,center=length/2-150
 const asphalt=unlit(0x626877,{map:trackGrain})
 pad(m,asphalt,0,0,center,22,length)
 const rubber=unlit(0x444754,{map:trackGrain})
 for(let s of [-1,1]){
  for(let i of [-1,1])pad(m,rubber,3*s+i*.774,.002,center,.58,length)
  for(let i of [0,5.84])box(m,silver,s*i,.008,center,.103,.012,length)
  box(m,rail,s*7.4,.37,center,.33,.74,length)
  box(m,silver,s*7.4,.755,center,.42,.069,length)
  box(m,dark,s*14,-.053,center,10,.106,length)
  for(let z=-40;z<1960;z+=8){
   box(m,(z/8)%2?redM:silver,s*7.21,.462,z,.042,.432,7.99)
   if(z%24===0){
    let logo=panel(m,sign('TORQUE','#e9edff','#141823'),s*7.162,.45,z,2.88,.55);logo.rotation.y=-s*PI*.5
   }
   if(z%32===0){
    box(m,postM,s*8.3,4.5,z,.16,9,.16)
    box(m,dark,s*8.25,8.93,z,2,.87,.1)
    for(let x=-2;x<=2;x++)for(let y=0;y<2;y++)box(m,bright,s*8.25+.38*x,8.73+y*.39,z,.319,.311,.15)
    glow(strip,s*8.25,8.93,z-.15,0xeaf7ff,8,5,.63)
    box(m,orange,s*7.2,.843,z,.11,.103,.43)
   }
  }
  const tribune=G(strip)
  {
   let z=0
   for(let i=0;i<9;i++){
    box(tribune,i%3===0?redM:rail,s*(11+i*.84),1.2+.47*i,z,1,.57,89)
    for(let k=0;k<84;k++)box(tribune,[postM,silver,redM,dark][rnd()*4|0],s*(11+i*.84),1.47+.47*i,z+k-42,.44,rnd()*.81+.16,.52)
   }
   box(tribune,dark,s*15,7.79,z,10,.4,89).rotation.z=.1*s
   box(tribune,bright,s*10.03,7.24,z,.14,.144,89)
   for(let k=0;k<8;k++)box(tribune,postM,s*17,4,z-43+k*12,.21,8,.33)
  }
  batch(tribune)
  tribune.position.z=15
  for(let z of [189,363,760,1180,1564]){
   const stands=tribune.clone()
   stands.position.z=z
   strip.add(stands)
  }
 }
 for(let i=0;i<3;i++){
  let col=[0x594958,0x353649,0x25293c][i]
  const pts=[]
  for(let k=0;k<=160;k++){
   const a=k*TAU/160,h=12+14*Math.sin(6*a+i)+rnd()*14+16*(2-i)
   pts.push(505*Math.sin(a),-49,505*Math.cos(a),505*Math.sin(a),h,505*Math.cos(a))
  }
  let g=new T.BufferGeometry(),ix=[]
  for(let j=2;j<pts.length/3;j+=2)ix.push(j-2,j-1,j,j,j+1,j-1)
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ix)
  if(!trackBg)trackBg=G(strip)
  let m=mesh(trackBg,g,unlit(col,{fog:false}));m.scale.setScalar(1-.09*i)
 }
 const sky=tex(1024,512,(g,w,h)=>{
  let d=g.createLinearGradient(0,0,0,480)
  for(let [a,b] of [[0,'#070e25'],[.52,'#161e42'],[.74,'#48527c'],[.859,'#c97976'],[.925,'#ffb464'],[1,'#ffcf8d']])d.addColorStop(a,b)
  g.fillStyle=d;g.fillRect(0,0,w,h)
  for(let i=0;i<2000;i++){g.fillStyle='rgba(36,33,57,'+(rnd()*.064)+')';g.fillRect(rnd()*1024,rnd()*317+112,rnd()*128,rnd()*3)}
 })
 trackSky=mesh(strip,new T.CylinderGeometry(850,850,1750,64,1,true),unlit(0xffffff,{map:sky,fog:false}),0,790,0)
 box(m,white,0,.013,2.45,12,.014,.18)
 for(let i of [18.288,100,201.168,300,402.336,600,804.672,1000,1207.008,1400,1500,1609.344])for(let s of [-1,1]){
  const label=({18.288:'60 FT',201.168:'1/8 MI',402.336:'1/4 MI',804.672:'1/2 MI',1207.008:'3/4 MI',1609.344:'1 MILE'})[i]
  let p=panel(m,sign(label||Math.round(i)+' M','#fff',label?'#c63b18':'#171c23',700),s*6.75,1.36,i,2.65,1.03);p.rotation.y=PI
 }
 batch(m)
 finishBridge=G(strip)
 for(let i of [-1,1])box(finishBridge,dark,i*6.74,3.54,0,.73,7.1,1)
 box(finishBridge,redM,0,6.7,0,14.62,1.74,1.1)
 panel(finishBridge,sign('FINISH','#fff'),0,6.7,-.559,7,1.55).rotation.y=PI
 for(let i=0;i<40;i++)for(let j=0;j<4;j++)box(finishBridge,(i+j)%2?white:ink,-5.85+i*.3,.016,.3*j,.3,.015,.3)
 batch(finishBridge)
 box(strip,dark,0,1.6,5,.69,3.2,.32)
 for(let i=0;i<5;i++){
  let light=cyl(strip,rail,0,2.93-.496*i,4.815,.184,.13,'z')
  tree.push({light,halo:glow(strip,0,light.position.y,4.71,i===3?0x37ff77:i===4?0xff2408:0xffb038,1.9,1.9,.8)})
 }
 for(let i=0;i<22;i++){
  let s=new T.Sprite(new T.SpriteMaterial({color:0xd0d6dc,map:soft,depthWrite:false,transparent:true}))
  strip.add(s);s.visible=false;raceSmoke.push(s)
 }
}
const greenM=unlit(0x35ff80),amber=unlit(0xffb11c)
function treeStage(n){
 tree.forEach(({light,halo},i)=>{halo.visible=i===n;light.material=i!==n?bayChar:i===3?greenM:i===4?brake:amber})
}
