const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, exp=(rate,dt)=>1-Math.exp(-rate*dt),random=(a,b)=>mix(a,b,Math.random()),pick=a=>a[Math.random()*a.length|0]
const pref={impactCam:true,steering:1,weather:3,density:1,eco:/CrOS/.test(navigator.userAgent)||navigator.hardwareConcurrency<=4,volume:true,metric:false,cam:0,best:0,money:8500,chosen:0,owned:{0:[0,0,0,0]},shake:true}
try{Object.assign(pref,JSON.parse(localStorage.getItem("cutline.save.v1")||'{}'))}catch{}
function save(){try{localStorage.setItem("cutline.save.v1",JSON.stringify(pref))}catch{}}
const key={},heldControls=new Map(),MPH=2.236936, LANE=3.78, lanex=n=>(n-1.5)*LANE
let p,vehicles,sim=0,mode='drive',wet,night,car,spin=0
function stats(c){
 const [power,grip,brake,light]=pref.owned[c.id]||[0,0,0,0]
 return {hp:Math.round(c.hp*(1+.09*power)),kg:Math.round(c.kg*(1-.034*light)),top:c.top*(1+.031*power),mu:(c.body=='e'?1.27:c.body=='u'?.91:1.04)*(1+.058*grip),brakes:8.64+.46*brake,tires:grip}
}
// Keyboard and touch can overlap. The last direction pressed wins until released.
let tapDirection=0,tapUntil=0
function setControl(source,k,down){
 if(down===heldControls.has(source))return
 if(down)heldControls.set(source,k)
 else heldControls.delete(source)
 key.a=key.d=key.w=key.s=key[' ']=false
 for(const action of heldControls.values()){
  if(action==='a'||action==='d')key.a=key.d=false
  key[action]=true
 }
 if(down&&(k==='a'||k==='d')){
  tapDirection=k==='a'?-1:1;tapUntil=sim+.06
 }else if(key.a||key.d)tapUntil=0
}
function release(){heldControls.clear();tapUntil=tapDirection=0;for(const k in key)key[k]=false;document.querySelectorAll('.down').forEach(b=>b.classList.remove('down'))}
function start(){
 release();car=cars[pref.chosen];wet=!!(pref.weather%2);night=pref.weather>1;sim=0;spin=0
 p={...stats(car),x:lanex(1),z:0,v:23,vy:0,yaw:0,r:0,steer:0,pitch:0,roll:0,pitchRate:0,rollRate:0,g:2,rev:.5,shift:0,gas:0,brake:0,ax:0,ay:0,score:0,earned:0,hpLeft:100,combo:1,time:0,passes:0,near:0,max:1,high:23,shake:0,flash:0,wall:0,hurt:0,cx:lanex(1),crash:0}
 collisions.reset();vehicles=[];[49,116,32,76].forEach((first,lane)=>{
   let z=first
   while(z<405){spawn(lane,z);z+=spacing()}
 })
 initWorld();clock=performance.now();change('race');audioStart()
}
function spacing(){return random(.68,1.37)*[114,81,56,41][pref.density]*mix(1,.78,clamp(p.z/7000))}
function spawn(lane,z){
 const c=pick(commuter),base=random(18,26)+(3-lane)*1.3
 const col=c.panel!=null?c.color:pick([c.color,c.color,'#e5e8ef','#485366','#a1a7af','#343942','#912d30','#ecebe6'])
 vehicles.push({x:lanex(lane),z,lane,goal:lane,v:base,base,c,col,gradient:0,yaw:0,hit:0,passed:false,near:100,blink:0,check:random(4,16),bias:random(-.18,.18),phase:random(0,6.28)})
}
function ai(dt){
 const tail=[-100,-100,-100,-100],bucket=[[],[],[],[]]
 for(const a of vehicles){bucket[a.lane].push(a);if(a.goal!=a.lane)bucket[a.goal].push(a)}
 for(const a of vehicles){
   const dz=a.z-p.z
   a.check-=dt;a.hit=Math.max(0,a.hit-dt)
   if(collisions.motion(a,dt)){
    tail[a.goal]=Math.max(tail[a.goal],a.z-p.z)
    continue
   }
   if(a.check<0&&a.lane==a.goal){
     a.check=random(8,23)
     const g=a.lane+(Math.random()<.5?-1:1)
     if(bucket[g]&&dz>60&&dz<220&&Math.abs(lanex(g)-p.x)>1.4&&bucket[g].every(o=>Math.abs(o.z-a.z)>29)){
      a.goal=g;a.blink=1.15;bucket[g].push(a)
     }
   }
   let desired=a.base
   for(const k of (a.lane==a.goal?[a.lane]:[a.lane,a.goal])){
    for(const b of bucket[k])if(b.z>a.z&&b.z-a.z<42&&(!b.shell||Math.abs(b.x-a.x)<(b.c.w+a.c.w)*.6))desired=Math.min(desired,Math.max(0,b.v+.42*(b.z-a.z-20)))
   }
   if(dz<0&&-dz<38&&Math.abs(a.x-p.x)<(car.w+a.c.w)*.52)desired=Math.min(desired,Math.max(0,p.v+(-dz-9)*.48))
   const dv=desired-a.v
   a.braking=dv< -1.6;a.v+=clamp(dv,-dt*8,dt*2.5);a.z+=a.v*dt
   const last=a.x
   a.blink-=dt
   const target=lanex(a.blink>0?a.lane:a.goal)+a.bias+.085*Math.sin(sim*.48+a.phase)
   a.x+=clamp((target-a.x)*dt*1.55,-dt*1.42,dt*1.42)
   if(Math.abs(target-a.x)<.16&&a.blink<=0)a.lane=a.goal
   a.yaw=mix(a.yaw,Math.atan2(a.x-last,Math.max(7,a.v)*dt),exp(5,dt))
   tail[a.goal]=Math.max(tail[a.goal],a.z-p.z)
 }
 const incident=collisions.camera
 const rearLimit=incident?Math.min(p.z-75,incident.focus.z-45):p.z-75
 vehicles=vehicles.filter(a=>a.z>rearLimit&&a.z<p.z+500)
 for(let j=0;j<4;j++){
  if(tail[j]<315)spawn(j,p.z+Math.max(tail[j],298)+spacing())
 }
}
// The bumper and the hitbox use the same plan-view corner radius (metres).
// Folding mirrors, exhaust tips and aero trim do not cause impacts.
function bumperRadius(c){
 return Math.min(c.w*.2,({p:.145,v:.15,u:.19,w:.215,h:.225,s:.24,c:.275,e:.31})[c.body]||.23)
}
function footprint(a,c){
 const r=bumperRadius(c),w=c.w*.5-r,l=c.l*.5-r
 const cs=Math.cos(a.yaw),sn=Math.sin(a.yaw)
 return {x:a.x,z:a.z,cs,sn,r,w,l,halfX:w*Math.abs(cs)+l*Math.abs(sn)+r,halfZ:l*Math.abs(cs)+w*Math.abs(sn)+r}
}
// A rounded rectangle is the sum of an inner rectangle and a disc. Use
// face normals for overlapping cores and exact point-to-edge separation
// for disjoint corners. The normal points from traffic towards the player.
function clearance(A,B){
 const dx=A.x-B.x,dz=A.z-B.z
 const dot=Math.abs(A.cs*B.cs+A.sn*B.sn),cross=Math.abs(A.cs*B.sn-A.sn*B.cs)
 let best=-Infinity,nx=0,nz=0
 function axis(x,z,extent){
   const d=dx*x+dz*z,gap=Math.abs(d)-extent
   if(gap>best){best=gap;nx=d>=0?x:-x;nz=d>=0?z:-z}
 }
 axis(A.cs,-A.sn,A.w+B.w*dot+B.l*cross)
 axis(A.sn,A.cs,A.l+B.l*dot+B.w*cross)
 axis(B.cs,-B.sn,B.w+A.w*dot+A.l*cross)
 axis(B.sn,B.cs,B.l+A.l*dot+A.w*cross)
 if(best>0){
   let least=Infinity
   function corners(a,b,sign){
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
      const x=a.x-b.x+i*a.w*a.cs+j*a.l*a.sn,z=a.z-b.z-i*a.w*a.sn+j*a.l*a.cs
      const u=x*b.cs-z*b.sn,v=x*b.sn+z*b.cs
      const du=u-clamp(u,-b.w,b.w),dv=v-clamp(v,-b.l,b.l),d=du*du+dv*dv
      if(d<least){least=d;nx=sign*(du*b.cs+dv*b.sn);nz=sign*(dv*b.cs-du*b.sn)}
    }
   }
   corners(A,B,1);corners(B,A,-1)
   best=Math.sqrt(least)
   if(best>1e-8){nx/=best;nz/=best}
 }
 return {gap:best-A.r-B.r,nx,nz}
}
function contact(a,hit){
 const dx=p.x-a.x,dz=p.z-a.z,b=a.c
 const {nx,nz}=hit,depth=-hit.gap
 const ratio=b.kg/(p.kg+b.kg),diff=p.v-a.v
 const relativeX=p.vy-collisions.lateral(a)
 const impact=Math.max(0,-nx*relativeX-nz*diff)
 const force=(1.13*impact)*ratio
 p.x+=nx*depth*ratio;p.z+=nz*depth*ratio;a.x-=nx*depth*(1-ratio);a.z-=nz*depth*(1-ratio)
 p.vy=clamp(p.vy+force*nx,-10,10);p.v=clamp(p.v+force*nz,0,150)
 a.v=Math.max(0,a.v-force*nz*(1-ratio)/ratio)
 if(!a.hit){
   const scrub=clamp(impact*.009,0,.16)
   p.v=Math.max(0,p.v-Math.max(0,diff)*scrub)
   p.r+=clamp((nx*dz-nz*dx)*impact/(car.l*car.l)*ratio,-.46,.46)
   p.pitchRate+=nz*Math.min(.38,impact*.016)
   p.rollRate+=nx*Math.min(.43,impact*.045)
   a.hit=1.6;a.passed=true
   damage(clamp(4+.138*impact*impact+Math.abs(diff)*.33+impact*1.21,4,100))
 }
 collisions.fromPlayer(a,nx,nz,force*(1-ratio)/ratio,impact,dx,relativeX,diff)
}
function damage(n){
 if(p.hurt>0||p.hpLeft===0)return
 p.hpLeft=Math.max(0,p.hpLeft-n);p.hurt=.38;p.flash=.32;p.shake=clamp(n/42);p.combo=1;p.time=0
 if(p.hpLeft===0)p.crash=1.6
 beep('hit');notice('Impact','#ff7759')
}
function reward(a){
 a.passed=true
 if(p.hpLeft===0||p.v<24||p.v-a.v<2||p.hurt>0)return
 let amount=42,close=a.near<1.15
 p.passes++
 if(close){
   const tight=a.near<.42
   p.combo=Math.min(16,p.combo+(tight?2:1));p.max=Math.max(p.max,p.combo);p.time=6;p.near++
   amount=tight?290:155
 }
 const score=Math.round(amount*(p.v/31)**.72*p.combo*(wet?1.2:1))
 p.score+=score;p.earned+=Math.round(score*.35)
 if(close){notice((a.near<.42?'Razor edge':'Close call')+'  +'+fmt(score),'#d4ff40');beep('pass')}
}
function step(dt){
 // At zero the result is final. Keep the collision simulation and camera
 // live briefly while braking, with scoring and recovery locked.
 const lost=p.hpLeft===0
 if(lost){
  p.crash-=dt
  if(p.crash<=0){finish();return}
 }else if(p.hurt<-.74)p.hpLeft=Math.min(100,p.hpLeft+dt*18)
 sim+=dt
 p.shake*=Math.exp(-6*dt);p.flash-=dt;p.hurt-=dt;p.wall-=dt
 const input=lost?0:((key.d?1:0)-(key.a?1:0))||(sim<=tapUntil?tapDirection:0)
 p.gas=mix(p.gas,!lost&&key.w&&!key.s?1:0,exp(10,dt));p.brake=mix(p.brake,lost||key.s||key[' ']?1:0,exp(14,dt))

 const v=p.v,limit=p.top/MPH
 // Gear-specific power curve, tire friction circle, rolling loss and aerodynamic drag
 const ratios=car.electric?[1]:car.hp>=450&&car.year>2010?[.252,.37,.485,.61,.739,.88,1.025]:[.242,.374,.517,.692,.855,1.025],maxGear=ratios.length
 p.g=Math.min(maxGear,p.g);p.shift-=dt
 const r=v/(limit*ratios[p.g-1])
 if(p.shift<=0&&!car.electric){
   if(r>.985&&p.g<maxGear){p.g++;p.shift=car.hp>=450&&car.year>2010?.095:.205}
   else if(p.g>1&&v<limit*ratios[p.g-2]*.855){p.g--;p.shift=.12}
 }
 p.rev=mix(p.rev,clamp(v/(limit*ratios[p.g-1]),.115,1),exp(20,dt))
 const wheelbase=car.l*(car.body==='e'?.584:.597)
 const nose=car.body==='e'?.43:car.drive==='FWD'?.605:car.drive==='RWD'?.514:.558
 const transfer=clamp(p.ax*(car.h*.36)/(wheelbase*9.81),-.19,.19)
 const front=clamp(nose-transfer,.25,.8)
 const traction=p.mu*9.81*(wet?.76+p.tires*.011-.09*clamp(v/70):1)
 const grip=traction*(car.drive==='AWD'?.9:car.drive==='RWD'?1-front:front)
 let available=p.hp*745.7*(car.electric?.91:.855)/p.kg
 let power=available*(car.electric?1:clamp(.125+1.32*p.rev-.487*p.rev**5,.24,1))/Math.max(7.5,v)
 let drive=Math.min(grip,power)*p.gas*(p.shift>0?.18:1)*clamp((limit-v)*1.65)
 let drag=.5*1.225*(car.body=='u'?.83:car.body=='e'?.595:.662)*v*v/p.kg
 const braking=Math.min(traction*1.04,p.brakes*(wet?.71:1))*p.brake
 const slowing=(wet?.189:.14)+(1-p.gas)*(car.electric?1.2:.15+.64*p.rev*p.rev+1.15/Math.max(1,p.g))
 p.ax=drive-braking-drag-slowing*clamp(v*1.3)
 // Assisted digital steering. Control lateral velocity directly so releasing a
 // key arrests the slide even at high speed. No lane targets or automatic moves.
 const sensitivity=[.78,1,1.22][pref.steering]??1
 const gripScale=clamp(Math.sqrt(traction/10.2),.78,1.15)
 const load=clamp(Math.abs(drive-braking)/traction)
 const agility=clamp(Math.sqrt(1540/p.kg),.89,1.08)
 const lowSpeed=clamp(v/15)
 const lateralLimit=Math.min(v*.395,(5.9+.52*lowSpeed)*sensitivity*(.59+.41*gripScale))
 const target=input*lateralLimit
 const counter=input*p.vy<0
 const response=gripScale*(1-.13*load*load)*agility
 const accel=(counter?30:input?15.6:25.2)*response*(input&&!counter?sensitivity:Math.max(1,sensitivity))
 const oldVy=p.vy
 const correction=(target-p.vy)*exp(input&&!counter?10:19,dt)
 p.vy+=clamp(correction,-accel*dt,accel*dt)
 if((!input||!v)&&Math.abs(p.vy)<.009)p.vy=0
 p.ay=(p.vy-oldVy)/dt
 // Body attitude follows the travel direction with a short, damped turn-in.
 p.steer=mix(p.steer,input,exp(counter?32:23,dt))
 const heading=Math.atan2(p.vy,Math.max(6,v))
 const aim=clamp(.78*heading+.034*p.steer*lowSpeed,-.275,.275)
 const yawRate=clamp((aim-p.yaw)*16,-1.25,1.25)
 p.r=mix(p.r,yawRate,exp(35,dt))
 p.yaw=clamp(p.yaw+p.r*dt,-.38,.38)
 // Damped pitch and roll are applied only to sprung mass.
 const pitchTarget=p.ax*.0024,rollTarget=clamp(p.ay,-traction,traction)*car.h*.00245
 p.pitchRate+=dt*(106*(pitchTarget-p.pitch)-14.7*p.pitchRate)
 p.rollRate+=dt*(91*(rollTarget-p.roll)-13.3*p.rollRate)
 p.pitch=clamp(p.pitch+p.pitchRate*dt,-.058,.058)
 p.roll=clamp(p.roll+p.rollRate*dt,-.075,.075)
 p.x+=p.vy*dt;p.v=clamp(v+dt*p.ax,0,limit+.3)
 const ds=p.v*Math.cos(p.yaw)*dt
 p.z+=ds;p.high=Math.max(p.high,p.v);p.cx=mix(p.cx,p.x,exp(10,dt))
 if(!lost){
  p.score+=ds*clamp((p.v-18)/27)*.53*p.combo;p.earned+=ds*clamp((p.v-15)/24)*.17
 }
 p.time=Math.max(0,p.time-dt);if(!p.time)p.combo=1
 const maxX=ROAD-footprint(p,car).halfX
 if(Math.abs(p.x)>maxX){
   const side=Math.sign(p.x)
   if(p.wall<=0&&p.v>1){damage(6+Math.abs(p.vy)*2.7);p.v*=.84;p.wall=1.5}
   p.vy=-side*Math.max(1,Math.abs(p.vy)*.36);p.x=side*(maxX-.03);p.yaw=-side*.04;p.r=0
 }
 ai(dt)
 for(const a of vehicles){
   const dz=a.z-p.z
   if(Math.abs(dz)>9)continue
   const playerHull=footprint(p,car),otherHull=footprint(a,a.c)
   const full=playerHull.halfZ+otherHull.halfZ
   if(dz>0&&dz<full+1)a.seen=true
   if(Math.abs(dz)<full&&Math.abs(a.x-p.x)<playerHull.halfX+otherHull.halfX+1.16){
     const hit=clearance(playerHull,otherHull)
     if(hit.gap<-.00001)contact(a,hit)
     else a.near=Math.min(a.near,Math.max(0,hit.gap))
   }
   if(a.seen&&!a.passed&&dz< -full-.38)reward(a)
 }
 collisions.solve(dt)
}
let ctxAudio,motor,sub,filter,vol,wind,master,noise
function audioStart(){
 if(!pref.volume)return
 try{
 if(!ctxAudio){
  let ac=ctxAudio=new AudioContext()
  master=ac.createGain();master.gain.value=.7;master.connect(ac.destination)
  motor=ac.createOscillator();sub=ac.createOscillator();filter=ac.createBiquadFilter();vol=ac.createGain()
  motor.setPeriodicWave(ac.createPeriodicWave(new Float32Array(11),new Float32Array([0,.55,.36,.18,.43,.24,.04,.11,.05,.07,.03])))
  sub.type='sine';sub.connect(filter);motor.connect(filter);filter.connect(vol);vol.gain.value=0;vol.connect(master);sub.start();motor.start()
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const wave=noise.getChannelData(0)
  for(let i=0;i<wave.length;i++)wave[i]=random(-1,1)
  let src=ac.createBufferSource(),low=ac.createBiquadFilter();low.frequency.value=900;src.buffer=noise;src.loop=true;wind=ac.createGain();wind.gain.value=0;src.connect(low);low.connect(wind);wind.connect(master);src.start()
 }
 ctxAudio.resume()
 }catch{}
}
function audioTick(){
 if(!master)return
 const on=pref.volume&&mode=='race',t=ctxAudio.currentTime
 if(on){
  const pitch=car.electric?170+p.v*5:32+Math.max(.12,p.rev)*(car.hp>450?369:240)
  motor.frequency.setTargetAtTime(pitch,t,.048);sub.frequency.setTargetAtTime(pitch*.5,t,.041);filter.frequency.setTargetAtTime(pitch*(1.4+p.gas*2),t,.05)
 }
 vol.gain.setTargetAtTime(on?(car.electric?.017:.045+p.gas*.065)*(p.shift>0?.5:1):0,t,.08);wind.gain.setTargetAtTime(on?(.012+p.v*.002+(wet?.08:0)):0,t,.11)
}
function beep(type){
 if(!master||!pref.volume)return
 const ac=ctxAudio,t=ac.currentTime,g=ac.createGain(),hit=type==='hit',s=hit?ac.createBufferSource():ac.createOscillator()
 if(hit){s.buffer=noise;let f=ac.createBiquadFilter();f.frequency.value=520;s.connect(f);f.connect(g)}
 else{s.frequency.value=type=='pass'?550+18*p.combo:430;s.frequency.exponentialRampToValueAtTime(s.frequency.value*1.5,t+.09);s.connect(g)}
 g.gain.value=hit?.92:.065;g.gain.exponentialRampToValueAtTime(.0001,t+(hit?.64:.26));g.connect(master);s.start();s.stop(t+.68)
}

