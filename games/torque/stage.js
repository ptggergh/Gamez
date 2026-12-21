let dirty=true,displayCar,rivalCar,stand,reflection,camAngle=.764,camPitch=.156,camZoom=1,carView='car',moving=false,inspect='',mode='garage',savedAngle=0
let cameraKind=0,renderAt=0
function current(){return garage[profile.index]}
function setup(){return profile.builds[current().id]??=baseTune()}
function selectView(v){
 carView=v
 camAngle=v==='car'?.764:v==='bay'?(current().rear?PI+.36:.36):.63
 camPitch=v==='car'?.156:v==='bay'?.95:.411
 camZoom=1;dirty=true
}
function refreshVehicle(){
 for(let q of [displayCar?.p,stand,reflection])if(q)dispose(q)
 let t=shownTune(),c=powertrain(current(),t)
 displayCar=vehicle(cars3,c,t)
 stand=G(cars3,0,.82,0)
 let isDrive=carView==='drive'
 let model=isDrive?driveline(stand,c,t,inspect):engine(stand,c,t,carView==='exploded',inspect)
 model.scale.setScalar(isDrive?.77:carView==='exploded'?1.12:1.68)
 reflection=G(cars3)
 if(!profile.low&&carView==='car'){
  const shadowless=displayCar.root.clone()
  shadowless.remove(...shadowless.children.filter(o=>o.isSprite||o.type==='Group'&&o!==shadowless.children[0]))
  reflection.add(shadowless)
  for(let w of displayCar.rims)reflection.add(w.clone())
  reflection.scale.y=-1
  reflection.traverse(q=>{if(q.isMesh)q.material=unlit(q.material.color.clone().multiplyScalar(.36))})
 }
 dirty=true
}
function setSize(){
 const w=innerWidth,h=innerHeight
 renderer.setPixelRatio(Math.min(profile.low?.78:1.7,devicePixelRatio,Math.sqrt((profile.low?770000:3000000)/(w*h))))
 renderer.setSize(w,h,false);dirty=true
}
function aim(a,b,dist,y,z,screenX,screenY,fov=30){
 camera.clearViewOffset();camera.aspect=innerWidth/innerHeight;camera.fov=fov;camera.updateProjectionMatrix()
 camera.position.set(Math.sin(a)*Math.cos(b)*dist,y+Math.sin(b)*dist,z+Math.cos(a)*Math.cos(b)*dist)
 camera.lookAt(0,y,z)
 camera.setViewOffset(innerWidth,innerHeight,(.5-screenX)*innerWidth,(.5-screenY)*innerHeight,innerWidth,innerHeight)
}
function renderGarage(){
 let mobile=matchMedia('(max-width:720px) and (max-aspect-ratio:1.03)').matches,work=mode==='workshop',engineOnly=['engine','exploded','drive'].includes(carView)
 const c=current()
 scene.background=new T.Color(0x111319);scene.fog=new T.FogExp2(0x151920,.058)
 displayCar.p.visible=!engineOnly;stand.visible=engineOnly;reflection.visible=!profile.low&&carView==='car'
 displayCar.motor.parent.visible=carView==='bay';displayCar.hood.rotation.x=carView==='bay'?(c.rear?1:-1)*1.27:0
 showroom.visible=true;strip.visible=false
 floorMat.opacity=profile.low||engineOnly?1:.897
 let w=work&&!mobile?document.querySelector('aside').offsetWidth:0
 let sx=work?.5-w/innerWidth*.5:mobile?.552:.571,sy=work?(mobile?.295:.532):mobile?.487:.518
 let avail=(innerWidth-w)/innerHeight
 const wide=carView==='drive'?4.27:carView==='car'?Math.max(7.22,c.l*1.56):carView==='bay'?3.04:carView==='exploded'?3.5:3.05
 let targetH=carView==='drive'?3.4:carView==='car'?(mobile?3.1:3.76):carView==='bay'?2.89:carView==='exploded'?2.87:2.27
 let size=Math.max(targetH*(work&&mobile?2.47:1),wide/(avail*(mobile?1.35:work?1.15:1)))
 let dist=camZoom*size/(2*Math.tan(PI/12))
 let h=engineOnly?.87:carView==='bay'?.692:c.h*.466
 aim(camAngle,camPitch,dist,h,carView==='bay'?(displayCar.body.hinge+displayCar.body.endH)*.5:0,sx,sy)
 // Keep the camera in the studio for narrow screens by matching a longer lens.
 if(dist>7.1){let real=6.82;aim(camAngle,camPitch,real,h,carView==='bay'?(displayCar.body.hinge+displayCar.body.endH)*.5:0,sx,sy,2*Math.atan(size*camZoom/(2*real))*180/PI)}
 renderer.render(scene,camera);dirty=false
}
function begin3D(other,dist,tune=baseTune()){
 makeStrip();showroom.visible=false;strip.visible=true
 scene.fog=new T.FogExp2(0x846c75,.0031);scene.background=new T.Color(0xf6af6f)
 finishBridge.position.z=dist+2.32
 if(rivalCar)dispose(rivalCar.p)
 rivalCar=vehicle(cars3,other,tune,false)
 reflection.visible=false;stand.visible=false
 displayCar.p.visible=true;displayCar.motor.parent.visible=false;displayCar.hood.rotation.x=0
 camera.clearViewOffset()
}
function leave3D(){
 if(rivalCar){dispose(rivalCar.p);rivalCar=null}
 displayCar.p.position.set(0,0,0);displayCar.p.rotation.x=0
 dirty=true
}
function renderRace(run){
 let {r,ai}=run
 for(let [i,car] of [displayCar,rivalCar].entries()){
  const u=i?ai:r
  car.p.position.set(i?-3:3,0,u.x+(4.6-car.c.l)/2)
  car.p.rotation.x=-clamp(u.acc*.0022,-.014,.026)
  for(let wheel of car.rims)wheel.rotation.x=(u.x+u.spin*u.sec*6)/car.rubber
 }
 let x=r.x,f=clamp(r.v/79),z=3
 camera.clearViewOffset()
 camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth/innerHeight<1?68:51+f*8;camera.updateProjectionMatrix()
 if(cameraKind===0){
  camera.position.set(2.42,2.11+f*.4,x-(camera.aspect<.78?7.24:6.84)-f*.71)
  camera.lookAt(camera.aspect<.78?3.06:1.44,1.13,x+3.57)
 }else if(cameraKind===1){
  camera.position.set(2.926,1.45,x+.28);camera.lookAt(2.826,.964,x+11)
 }else if(cameraKind===2){
  camera.position.set(6.49,1.47,x-5.53);camera.lookAt(1.77,.94,x+1.8)
 }else{
  camera.position.set(5.86,2.06,x+6.63);camera.lookAt(1.41,1.01,x)
 }
 trackBg.position.z=trackSky.position.z=x
 treeStage(run.state==='stage'?-1:run.clock<0?Math.floor((run.clock+1.8)/.6):3)
 for(let i=0;i<raceSmoke.length;i++){
  let s=raceSmoke[i],phase=(i/22+(r.sec+run.after)*1.7)%1,fail=!!r.fault
  s.visible=(r.spin>.03&&r.v<31||fail)&&run.clock>0
  if(!s.visible)continue
  s.position.set(z+(i%2?-1:1)*(.75+phase*.43),.27+phase*(fail?3:.84),x+(fail?(current().rear?-1.75:1.55):-1.22)-phase*(1+.19*r.v))
  s.scale.setScalar(1.27+phase*2.47);s.material.opacity=(1-phase)*(fail?.86:r.spin*.63)
 }
 renderer.render(scene,camera)
}
let drag=null
screen3.addEventListener('pointerdown',e=>{
 if(!['garage','workshop'].includes(mode))return
 drag=[e.clientX,e.clientY];screen3.setPointerCapture(e.pointerId)
})
screen3.addEventListener('pointermove',e=>{
 if(!drag||mode==='race')return
 camAngle-=(e.clientX-drag[0])*.009;camPitch=clamp(camPitch+(e.clientY-drag[1])*.006,.026,1.44)
 drag=[e.clientX,e.clientY];dirty=true
})
screen3.onpointerup=screen3.onpointercancel=()=>drag=null
screen3.addEventListener('wheel',e=>{camZoom=clamp(camZoom*Math.exp(e.deltaY*.0009),.66,1.35);dirty=true},{passive:true})
window.addEventListener('resize',setSize)
