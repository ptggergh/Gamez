// Traffic wrecks use planar rigid bodies coupled to a damped, yielding
// lattice in local body coordinates. Distances are metres, time is seconds.
const collisions=(()=>{
 const X=5,Y=4,Z=13,plane=X*Y,count=plane*Z
 const links=[]
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++){
  const n=i+j*X+k*plane
  if(i)links.push(n,n-1)
  if(j)links.push(n,n-X)
  if(k)links.push(n,n-plane)
 }
 const debris=[],tracks=[]
 let camera,blastTime,soundTime,contacts,totals
 function reset(){
  debris.length=tracks.length=0
  camera=null;blastTime=-20;soundTime=-1;contacts=new WeakMap()
  totals={crashed:0,chain:0,blasts:0}
 }
 reset()
 function cage(c){
  const nodes=new Float32Array(count*3)
  for(let n=0;n<count;n++){
   nodes[n*3]=c.w*((n%X)/(X-1)-.5)
   nodes[n*3+1]=c.h*(Math.floor(n/X)%Y)/(Y-1)
   nodes[n*3+2]=c.l*(Math.floor(n/plane)/(Z-1)-.5)
  }
  return {nodes,shift:new Float32Array(nodes.length),rest:new Float32Array(nodes.length),
   speed:new Float32Array(nodes.length),force:new Float32Array(nodes.length),
   marks:[],revision:0,until:0,cache:[],wear:0}
 }
 function flexBody(b,dt){
  if(!b.until)return
  const {shift:q,rest:r,speed:v,force:f}=b
  if(sim>=b.until){
   q.set(r);v.fill(0);b.until=0;b.revision++;return
  }
  // A spring to the local chassis plus shear springs between adjacent
  // nodes. Plastic rest lengths store crushed metal after rebound.
  for(let i=0;i<v.length;i++)f[i]=(r[i]-q[i])*720-v[i]*31
  for(let e=0;e<links.length;e+=2){
   const a=links[e]*3,d=links[e+1]*3
   for(let j=0;j<3;j++){
    const u=a+j,w=d+j
    const spring=((q[w]-r[w])-(q[u]-r[u]))*146+(v[w]-v[u])*2.1
    f[u]+=spring;f[w]-=spring
   }
  }
  for(let i=0;i<v.length;i++){
   v[i]+=f[i]*dt;q[i]+=v[i]*dt
   const strain=q[i]-r[i]
   if(Math.abs(strain)>.042)r[i]+=Math.sign(strain)*(Math.abs(strain)-.042)*.14
  }
  b.revision++
 }
 // Sample the cage by trilinear interpolation, with the same weights for
 // adjoining panels. Copy only a damaged car's vertex buffer, never the
 // base model shared by the player's garage or another traffic instance.
 function skin(mesh,c,b){
  if(!b)return mesh
  const level=+mesh.detail
  let out=b.cache[level]
  if(!out||out.v.length!==mesh.v.length){
   out=b.cache[level]={...mesh,v:mesh.v.slice(),original:mesh.v,revision:-1}
  }
  if(out.revision===b.revision)return out
  const v=out.v,src=mesh.v,shift=b.shift
  const sx=(X-1)/c.w,sy=(Y-1)/c.h,sz=(Z-1)/c.l
  let nextWheel=0
  for(let i=0;i<v.length;i+=10){
   // Push a wheel and its brake assembly in as one rigid unit. Move its
   // axle too, so the spokes keep turning around the displaced hub.
   const wheel=mesh.wheels[nextWheel]
   if(wheel&&i===wheel.begin){
    const x=wheel.side*(c.w*.5-.11),z=wheel.axle
    const dx=clamp(panelShift(b.shift,c,x,z,1,0)*.69,-.32,.32)
    const dz=clamp(panelShift(b.shift,c,x,z,0,1)*.63,-.23,.23)
    for(let j=i;j<wheel.end;j+=10){
     v[j]=src[j]+dx;v[j+2]=src[j+2]+dz
     if(src[j+9])v[j+9]=src[j+9]+dz
    }
    i=wheel.end-10;nextWheel++;continue
   }
   const x=clamp(src[i]*sx+2,0,X-1.00001),y=clamp(src[i+1]*sy,0,Y-1.00001),z=clamp(src[i+2]*sz+6,0,Z-1.00001)
   const a=x|0,d=y|0,e=z|0,u=x-a,w=y-d,t=z-e,N=(a+d*X+e*plane)*3
   // Use the deformation gradient to bend the surface normal as well.
   let nx=src[i+3],ny=src[i+4],nz=src[i+5]
   for(let j=0;j<3;j++){
    const m=N+j,p=m+plane*3
    const A=shift[m],B=shift[m+3],C=shift[m+X*3],D=shift[m+X*3+3]
    const E=shift[p],F=shift[p+3],G=shift[p+X*3],H=shift[p+X*3+3]
    const h=mix(A,B,u),l=mix(C,D,u),o=mix(E,F,u),k=mix(G,H,u)
    const f=mix(h,l,w),g=mix(o,k,w),normal=src[i+3+j]
    v[i+j]=src[i+j]+mix(f,g,t)
    nx-=normal*sx*mix(mix(B-A,D-C,w),mix(F-E,H-G,w),t)
    ny-=normal*sy*mix(l-h,k-o,t)
    nz-=normal*sz*(g-f)
   }
   const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+.00001)
   v[i+3]=nx*inv;v[i+4]=ny*inv;v[i+5]=nz*inv
  }
  out.revision=b.revision
  return out
 }
 function local(a,x,z){
  const cs=Math.cos(a.yaw),sn=Math.sin(a.yaw)
  return [x*cs-z*sn,x*sn+z*cs]
 }
 // Feed the displaced panels back into traffic contacts. Sample the cage
 // at bumper height, with a cap for the rigid frame behind the sheet metal.
 function crush(a,x,z,nx,nz){
  if(!a.shell)return 0
  const [u,v]=local(a,x-a.x,z-a.z),[dx,dz]=local(a,nx,nz)
  return clamp(panelShift(a.shell.shift,a.c,u,v,dx,dz),0,.28+.17*dz*dz)
 }
 function panelShift(s,c,u,v,dx,dz){
  const r=clamp((u/c.w+.5)*(X-1),0,X-1.00001)
  const t=clamp((v/c.l+.5)*(Z-1),0,Z-1.00001)
  const i=r|0,k=t|0,m=3*(i+X+k*plane)
  const q=j=>dx*s[j]+dz*s[j+2]
  const l=mix(q(m),q(m+3),r-i),n=m+3*plane
  return mix(l,mix(q(n),q(n+3),r-i),t-k)
 }
 function dent(a,x,z,nx,nz,speed,slide){
  const c=a.c,b=a.shell??=cage(c)
  const [u,v]=local(a,x-a.x,z-a.z),[dx,dz]=local(a,nx,nz)
  const side=Math.abs(dx)>Math.abs(dz)
  const ax=clamp(u,-c.w*.5,c.w*.5),az=clamp(v,-c.l*.5,c.l*.5)
  const force=clamp(speed/13),y=clamp(.43+.13*Math.sin(a.phase+az*2)+.15*force,.35,c.h*.57)
  const along=side?az:ax,face=side?(ax<0?-1:1):(az<0?-2:2)
  const swipe=clamp(Math.abs(slide)/19)
  const span=.115+.73*swipe+.35*force
  const mark={face,along,y,span,force,grain:hash(sim+13*ax+az)}
  const old=b.marks.find(m=>m.face===face&&Math.abs(m.along-along)<.42)
  if(old){old.span=Math.max(old.span,span);old.force=Math.max(old.force,force)}
  else{b.marks.push(mark);if(b.marks.length>6)b.marks.shift()}
  const width=(side?.65:.48)+.46*force+.18*swipe
  const depth=clamp((speed-.3)*(.035+.011*force)*(side?1.43:1),.005,side?.56:.83)
  const {nodes,rest,speed:vel}=b
  for(let i=0;i<nodes.length;i+=3){
   const X=nodes[i]-ax,Y=nodes[i+1]-y,Z=nodes[i+2]-az
   const inward=X*dx+Z*dz,lateral=X*dz-Z*dx
   const f=Math.exp(-((lateral/width)**2+(Y/(.42+.38*force))**2+(inward/(.49+.51*force))**2))
   if(f<.002)continue
   const fold=.8+.2*Math.cos(13*lateral+9*Y+3*a.phase)
   const d=depth*f*fold
   const raise=d*(.29*Math.sin(12*lateral+a.phase)-Y*.36+.09)
   const limitX=c.w*.317,limitZ=c.l*.181
   rest[i]=clamp(rest[i]+d*dx,-limitX,limitX)
   rest[i+1]=clamp(rest[i+1]+raise,-Math.min(.23,nodes[i+1]*.62),.23)
   rest[i+2]=clamp(rest[i+2]+d*dz,-limitZ,limitZ)
   vel[i]+=dx*f*Math.min(14,speed*.82)
   vel[i+1]+=raise*11
   vel[i+2]+=dz*f*Math.min(14,speed*.82)
  }
  b.until=sim+.61;b.revision++
  b.wear+=speed*speed*.0054+Math.min(.065,Math.abs(slide)*.002)
  return {side,face,along,y,force}
 }
 // Pick the midpoint of the overlapping portions of the two support
 // features. A glancing corner hit creates a lever arm, a square hit does not.
 function support(A,nx,nz){
  const u=nx*A.cs-nz*A.sn,v=nx*A.sn+nz*A.cs
  const x=Math.abs(u)<.035?0:Math.sign(u)*A.w
  const z=Math.abs(v)<.035?0:Math.sign(v)*A.l
  const span=(!x?A.w:0)+(!z?A.l:0)
  const tx=A.x+x*A.cs+z*A.sn+nx*A.r,tz=A.z-x*A.sn+z*A.cs+nz*A.r
  return {normal:tx*nx+tz*nz,tangent:-tx*nz+tz*nx,span}
 }
 function point(A,B,nx,nz){
  const a=support(A,-nx,-nz),b=support(B,nx,nz)
  const d=(b.normal-a.normal)*.5
  const low=Math.max(-a.tangent-a.span,b.tangent-b.span)
  const high=Math.min(-a.tangent+a.span,b.tangent+b.span)
  const t=(low+high)*.5
  return [d*nx-t*nz,d*nz+t*nx]
 }
 function invI(a){return 12/(a.c.kg*(a.c.l*a.c.l+a.c.w*a.c.w))}
 function lateral(a){return a.vx??(a.v*a.yaw)}
 function kick(a,x,z,jx,jz){
  a.stopped=false
  const inv=1/a.c.kg
  a.vx=clamp(lateral(a)+jx*inv,-36,36);a.v=clamp(a.v+jz*inv,-29,132)
  a.spin=clamp((a.spin||0)+((z-a.z)*jx-(x-a.x)*jz)*invI(a),-5.8,5.8)
  a.rollRate=clamp((a.rollRate||0)+jx*inv*.22,-2.3,2.3)
  a.pitchRate=clamp((a.pitchRate||0)+jz*inv*.073,-1.3,1.3)
  a.free=Math.max(a.free||0,.24+clamp(Math.hypot(jx,jz)*inv*.164,0,1.44))
  a.blink=0;a.braking=true
 }
 function approach(v,amount){return v-clamp(v,-amount,amount)}
 function coast(a,dt){
  const cs=Math.cos(a.yaw),sn=Math.sin(a.yaw),strength=wet?.68:1
  let side=a.vx*cs-a.v*sn,long=a.vx*sn+a.v*cs
  const skid=Math.abs(side)>2.2||Math.abs(a.spin)>.9
  if(skid&&(a.traceAt??0)<=sim){
   const z=-a.c.l*.32
   if(a.lastTrace)for(const s of [-1,1]){
    const x=a.c.w*.436*s
    const t=a.lastTrace
    tracks.push([t.x+cs*x+sn*z,t.z-sn*x+cs*z,a.x+cs*x+sn*z,a.z-sn*x+cs*z,sim])
   }
   a.lastTrace={x:a.x,z:a.z};a.traceAt=sim+.048
  }else if(!skid)a.lastTrace=null
  const friction=skid?2.48:5.55
  side=approach(side,dt*strength*friction)
  long=approach(long,dt*(.13+.00052*long*long+strength*(a.wreck?6.45:skid?2.5:1.45)))
  a.vx=side*cs+long*sn;a.v=long*cs-side*sn
  a.spin=approach(a.spin,dt*strength*(.58+Math.abs(a.spin)*.69))
  a.free-=dt
  if(!a.wreck&&a.free<0){
   const error=Math.atan2(sn,cs)
   if(Math.abs(error)>1.32)disable(a)
   else{
    a.spin+=(-10*error-5.3*a.spin)*dt
    if(Math.abs(error)<.08&&Math.abs(a.spin)<.35&&Math.abs(a.vx)<.75){
     a.free=0;a.spin=0;a.vx=undefined;a.yaw=error
     a.travel=undefined;a.roll=a.pitch=a.rollRate=a.pitchRate=0;a.lastTrace=null
     a.lane=a.goal=clamp(Math.round(a.x/LANE+1.5),0,3);a.check=4
     return
    }
   }
  }
  a.yaw+=a.spin*dt;a.x+=a.vx*dt;a.z+=a.v*dt
  a.travel=(a.travel??a.z)+long*dt
  a.lane=a.goal=clamp(Math.round(a.x/LANE+1.5),0,3)
  a.braking=!a.burn
  if(a.wreck&&Math.abs(a.spin)+Math.abs(a.vx)+Math.abs(a.v)<.01){
   a.stopped=true;a.spin=a.vx=a.v=0
  }
 }
 function disable(a){
  if(a.wreck)return
  a.wreck=true;a.passed=true;totals.crashed++
 }
 function spring(a,dt){
  a.rollRate-=dt*((a.roll||0)*94+a.rollRate*9)
  a.roll=clamp((a.roll||0)+a.rollRate*dt,-.19,.19)
  a.pitchRate-=dt*((a.pitch||0)*91+a.pitchRate*11)
  a.pitch=clamp((a.pitch||0)+a.pitchRate*dt,-.089,.089)
 }
 function motion(a,dt){
  if(a.shell)flexBody(a.shell,dt)
  if(a.vx==null)return false
  spring(a,dt)
  if(!a.stopped)coast(a,dt)
  if(a.vx!=null)wall(a)
  return true
 }
 function wall(a){
  const H=footprint(a,a.c),s=Math.sign(a.x),penetration=Math.abs(a.x)+H.halfX-ROAD
  if(penetration<=0)return
  a.x-=s*penetration
  const feature=support(H,s,0),x=ROAD*s,z=feature.tangent*s
  const closing=s*(a.vx+a.spin*(z-a.z))
  if(closing<=0)return
  const j=1.18*closing/(1/a.c.kg+(z-a.z)**2*invI(a))
  const drag=-Math.sign(a.v)*Math.min(.29*j,a.c.kg*Math.abs(a.v))
  kick(a,x,z,-s*j,drag)
  if((a.wallAt||0)<=sim&&closing>.62){
   a.wallAt=sim+.32;strike(a,x,z,-s,0,closing,a.v,false)
  }
 }
 function collide(a,b,A,B,hit){
  const {nx,nz}=hit,[x,z]=point(A,B,nx,nz)
  const compressed=crush(a,x,z,nx,nz)+crush(b,x,z,-nx,-nz)
  const gap=hit.gap+compressed
  if(gap>=-.0001)return
  const ma=1/a.c.kg,mb=1/b.c.kg,ia=invI(a),ib=invI(b)
  const ax=x-a.x,az=z-a.z,bx=x-b.x,bz=z-b.z
  const av=a.spin||0,bv=b.spin||0
  const rx=lateral(a)+av*az-lateral(b)-bv*bz,rz=a.v-av*ax-b.v+bv*bx
  const closing=-(nx*rx+nz*rz),slip=nx*rz-nz*rx
  const correction=(-gap-.0001)*.95/(ma+mb)
  a.x+=nx*correction*ma;a.z+=nz*correction*ma
  b.x-=nx*correction*mb;b.z-=nz*correction*mb
  if(closing<.01)return
  const ta=az*nx-ax*nz,tb=bz*nx-bx*nz
  const la=-az*nz-ax*nx,lb=-bz*nz-bx*nx
  const restitution=clamp(.22-.011*closing-.15*compressed,.045,.19)
  const j=(1+restitution)*closing/(ma+mb+ta*ta*ia+tb*tb*ib)
  const jt=clamp(-slip/(ma+mb+la*la*ia+lb*lb*ib),-.29*j,.29*j)
  const jx=nx*j-nz*jt,jz=nz*j+nx*jt
  kick(a,x,z,jx,jz);kick(b,x,z,-jx,-jz)
  if(closing<.43&&Math.abs(slip)<4)return
  if((contacts.get(a)?.get(b)??-1)>sim)return
  for(const [first,second] of [[a,b],[b,a]]){
   if(!contacts.has(first))contacts.set(first,new WeakMap())
   contacts.get(first).set(second,sim+.27)
  }
  const group=(camera&&(a.group===camera.group||b.group===camera.group))?camera.group:
   a.group?.expires>sim?a.group:b.group?.expires>sim?b.group:null
  if(group){
   group.expires=sim+4
   for(const o of [a,b]){
    o.group=group
    if(!group.members.has(o)){group.members.add(o);group.count++}
   }
   totals.chain=Math.max(totals.chain,group.count)
   if(camera?.group===group&&closing>2.1){
    camera.focus=Math.abs(a.z-p.z)<Math.abs(b.z-p.z)?b:a
    camera.until=Math.min(camera.start+6.6,Math.max(camera.until,sim+2.55))
   }
  }
  // Each body absorbs the impact in proportion to the other body's mass.
  const energy=Math.sqrt(Math.max(0,j*closing/(1+restitution)))
  strike(a,x,z,nx,nz,energy*Math.sqrt(2*ma),slip,false)
  strike(b,x,z,-nx,-nz,energy*Math.sqrt(2*mb),-slip,false,true)
 }
 function solve(dt){
  // Sweep along the highway. A second pass propagates impulses through
  // tight groups without ever applying a second solver to the player.
  const list=vehicles.slice().sort((a,b)=>a.z-b.z)
  for(let pass=0;pass<2;pass++){
   let touched=false
   for(let i=0;i<list.length;i++){
    const a=list[i]
    for(let j=i+1;j<list.length;j++){
     const b=list[j]
     if(b.z-a.z>6.4)break
     if(Math.abs(a.x-b.x)>6.4||a.stopped&&b.stopped)continue
     if(a.vx==null&&b.vx==null&&Math.abs(a.x-b.x)>2.4)continue
     const A=footprint(a,a.c),B=footprint(b,b.c)
     if(Math.abs(a.x-b.x)>A.halfX+B.halfX||Math.abs(a.z-b.z)>A.halfZ+B.halfZ)continue
     const hit=clearance(A,B)
     if(hit.gap<-.0001){collide(a,b,A,B,hit);touched=true}
    }
   }
   if(!touched)break
  }
  for(const a of vehicles)if(a.vx!=null)wall(a)
  effectsStep(dt)
 }
 // The original player impulse already transferred the forward component.
 // Supply the missing lateral and angular motion to traffic only.
 function fromPlayer(a,nx,nz,impulse,impact,dx,relativeX,relativeZ){
  const slip=relativeZ*nx-relativeX*nz
  if(impact<.035&&Math.abs(slip)<.25)return
  const [x,z]=point(footprint(p,car),footprint(a,a.c),nx,nz)
  const jt=clamp(slip*.39,-impulse*.245,impulse*.245)
  const jx=-nx*impulse-nz*jt,jz=-nz*impulse+nx*jt
  const forward=a.v
  kick(a,x,z,jx*a.c.kg,jz*a.c.kg)
  a.v=clamp(forward+nx*jt,-29,132)
  if((a.playerAt||0)>sim||a.playerAt&&impact<.35&&Math.abs(slip)<2)return
  a.playerAt=sim+.34
  const strength=impact*Math.sqrt(2*p.kg/(p.kg+a.c.kg))
  if(!a.group||a.group!==camera?.group){
   const group=a.group={count:1,expires:sim+4,members:new WeakSet([a])}
   const localHit=local(a,x-a.x,z-a.z)
   camera={group,focus:a,start:sim,until:sim+(strength<2?2.25:3.85),side:Math.sign(localHit[0]||dx||1)}
  }
  strike(a,x,z,-nx,-nz,strength,slip,true)
 }
 function particle(kind,x,y,z,vx,vy,vz,life,r,col){
  debris.push({kind,x,y,z,vx,vy,vz,life,total:life,r,col})
 }
 function spray(a,x,y,z,nx,nz,speed,slip,blast){
  const amount=Math.round((pref.eco?.52:1)*(blast?92:clamp(speed*2.6+Math.abs(slip)*.42,2,42)))
  for(let i=0;i<amount;i++){
   const hot=blast||i%3!==0,spark=hot&&(!blast||i%3===1)
   const kind=spark?'spark':blast&&i%2?'flame':'shard'
   const k=blast?16:clamp(speed*.58+2,2,13),dir=random(0,TAU),vel=random(.12,1)*k
   const vx=Math.cos(dir)*vel+a.vx*.6-nx
   const vz=Math.sin(dir)*vel+a.v*.69-nz
   particle(kind,x,y,z,vx,random(.03,1)*k*.73,vz,random(.24,blast?1.23:.79),
     kind==='flame'?random(.22,.84):spark?.012:random(.021,.11),pick([a.col,'#141d23','#bdd2d9','#464e5b']))
  }
 }
 function impactSound(a,velocity,slip,blast){
  if(!master||!pref.volume||!noise||!blast&&sim<soundTime)return
  soundTime=sim+.067
  const ac=ctxAudio,t=ac.currentTime,distance=Math.abs(a.z-p.z)
  const level=clamp((velocity+Math.abs(slip)*.12)/12,.13,1)/(1+distance*.026)
  const pan=ac.createStereoPanner()
  pan.pan.value=clamp((a.x-p.x)/7,-.9,.9);pan.connect(master)
  function envelope(source,gain,dur){
   const g=ac.createGain()
   g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(gain*level,t+.006)
   g.gain.exponentialRampToValueAtTime(.0001,t+dur);source.connect(g);g.connect(pan)
  }
  const src=ac.createBufferSource(),f=ac.createBiquadFilter();src.buffer=noise
  const scrape=Math.abs(slip)>velocity*1.8&&!blast
  src.playbackRate.value=blast?.52:1
  f.type=scrape?'bandpass':'lowpass';f.frequency.setValueAtTime(scrape?3800:blast?1350:2210,t)
  f.frequency.exponentialRampToValueAtTime(scrape?770:125,t+(blast?.85:.34))
  src.connect(f);envelope(f,blast?.86:scrape?.23:.41,blast?1.26:scrape?.57:.36);src.start(t);src.stop(t+1.3)
  if(!scrape){
   const bass=ac.createOscillator();bass.frequency.setValueAtTime(blast?108:142,t)
   bass.frequency.exponentialRampToValueAtTime(blast?31:51,t+.28)
   envelope(bass,blast?.65:.32,blast?.98:.33);bass.start(t);bass.stop(t+1)
  }
 }
 function strike(a,x,z,nx,nz,speed,slip,player,quiet=false){
  const info=dent(a,x,z,nx,nz,speed,slip)
  const hard=info.side?8.3:11.5
  if(speed>hard||a.shell.wear>.96)disable(a)
  if(!quiet){
   spray(a,x,info.y,z,nx,nz,speed,slip,false)
   if(!player||Math.abs(slip)>7)impactSound(a,speed,slip,false)
  }
  if(player){
   const text=speed<2?'Paint scrape':info.side?(speed>5?'Side crushed':'Sideswipe'):info.face>0?'Front impact':'Rear impact'
   notice(text,'#ffba6c')
  }
  // Ignition is a rare consequence of a violent, destructive strike near
  // an end of the car. Never roll a chance every frame of resting contact.
  const severity=clamp((speed-16)/18)
  const endHit=!info.side||Math.abs(info.along)>a.c.l*.28
  if(a.wreck&&!a.burn&&endHit&&severity>0&&sim-blastTime>1.65&&Math.random()<severity*(wet?.19:.29)){
   a.burn=true;a.ignition=sim+random(.12,.48);blastTime=sim
  }
 }
 function effectsStep(dt){
  if(camera&&sim>camera.until)camera=null
  for(const a of vehicles){
   if(!a.shell)continue
   if(a.burn&&sim>=a.ignition&&!a.ignited){
    a.ignited=true;totals.blasts++
    spray(a,a.x,.87,a.z,0,0,23,0,true);impactSound(a,27,0,true)
   }
   if((a.ignited||a.wreck||a.shell.wear>.27)&&sim>=(a.fumesAt||0)&&(!a.stopped||sim<(a.untilSmoke??Infinity))){
    a.fumesAt=sim+(pref.eco?.115:.066)
    if(a.stopped&&!a.untilSmoke)a.untilSmoke=sim+7
    const x=a.x+Math.sin(a.yaw)*a.c.l*.31,z=a.z+Math.cos(a.yaw)*a.c.l*.31
    particle('smoke',x,.86,z,random(-.5,.8),random(1.08,2.7),a.v*.56,random(.7,1.74),random(.31,.61),a.ignited?'#161922':'#6f7a89')
    if(a.ignited)particle('flame',x,.78,z,random(-1.4,1.4),random(1.63,4.4),a.v*.83,random(.27,.71),random(.24,.52),'')
   }
  }
  const cap=pref.eco?104:238
  if(debris.length>cap)debris.splice(0,debris.length-cap)
  let live=0
  for(const o of debris){
   o.life-=dt
   if(o.life<=0)continue
   const gas=o.kind==='smoke'||o.kind==='flame'
   if(!gas)o.vy-=dt*14.2
   o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt
   const drag=1-dt*(gas?1.2:o.kind==='shard'?.78:.45)
   o.vx*=drag;o.vz*=drag
   if(o.y<.014){o.y=.014;o.vy=Math.abs(o.vy)*.36;o.vx*=.66;o.vz*=.73}
   if(Math.abs(o.x)>ROAD&&!gas){o.x=Math.sign(o.x)*ROAD;o.vx*=-.37}
   debris[live++]=o
  }
  debris.length=live
  while(tracks.length>320||tracks.length&&sim-tracks[0][4]>7)tracks.shift()
 }
 return {reset,solve,fromPlayer,motion,skin,lateral,
  get camera(){return camera},get stats(){return totals},debris,tracks}
})()
