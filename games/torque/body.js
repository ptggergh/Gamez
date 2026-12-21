const uvGrid=[
 [[0,465,930,1395,1860],[0,211,423,634,846]],
 [[0,373,744,1116,1489,1860],[0,171,338,507,674,846]],
 [[0,379,754,1118,1497,1860],[0,168,343,514,680,846]],
 [[0,371,744,1115,1488,1859],[0,172,341,507,678,846]],
 [[0,372,744,1116,1488,1860],[0,169,338,507,676,846]]
]

// Adapted from Gamez Cutline. Each panel is built in metres then batched by material.
function bodyShell(c,t,paints){
 const root=new T.Group(),hood=new T.Group(),detail=true,pair=[-1,1],series=n=>Array.from({length:n+1},(_,i)=>i/n)
 root.add(hood)
 const hash=n=>{let q=Math.sin(n*78.233)*43758.545;return q-Math.floor(q)}
 const bumperRadius=c=>Math.min(c.w*.2,({u:.19,w:.215,h:.225,s:.24,c:.275,e:.31})[c.body])
 const PAINT=0,GLASS=1,RUBBER=2,ALLOY=3,INK=4,TRIM=5,RED=6,WHITE=7,CHROME=8,DISC=9,VENT=10,SIGNAL=11,CALIPER=12,SEAL=13,CARBON=14,ACCENT=15
 let lid=false
 const batches=new Map()
 function emit(va,ix,mat){
  const key=mat+(lid?50:0)
  if(!batches.has(key))batches.set(key,{p:[],n:[],uv:[],i:[]})
  const b=batches.get(key),offset=b.p.length/3
  for(const a of va){b.p.push(...a.slice(0,3));b.n.push(...a.slice(3,6));b.uv.push(a[7],a[8])}
  for(const i of ix)b.i.push(offset+i)
 }
 const up=[0,1,0],rear=[0,0,-1],front=[0,0,1]
 function grid(us,vs,point,mat,out){
   const verts=[],indices=[],axle=0,base=verts.length,n=us.length,m=vs.length
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const v=point(us[i],vs[j])
    verts.push([v[0],v[1],v[2],0,0,0,mat,v[3]||0,v[4]||0,axle])
    const a=base+j*n+i
    if(i&&j)indices.push(a-n-1,a-n,a,a-n-1,a,a-1)
   }
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const a=base+j*n+i,v=verts[a]
    const l=verts[a-(i?1:0)],r=verts[a+(i+1<n?1:0)],d=verts[a-(j?n:0)],b=verts[a+(j+1<m?n:0)]
    const x=r[0]-l[0],y=r[1]-l[1],z=r[2]-l[2],X=b[0]-d[0],Y=b[1]-d[1],Z=b[2]-d[2]
    const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
    const norm=Math.hypot(nx,ny,nz)||1,k=(nx*out[0]+ny*out[1]+nz*out[2]<0?-1:1)/norm
    v[3]=nx*k;v[4]=ny*k;v[5]=nz*k
   }
   const a=verts[Math.floor((m-1)*.5)*n+Math.floor((n-1)*.5)],l=verts[0],r=verts[n-1],d=verts[(m-1)*n]
   const vv=V(...r).sub(V(...l)).cross(V(...d).sub(V(...l)))
   if(vv.dot(V(...out))<0)indices.reverse()
   emit(verts,indices,mat)
  }
  function quad(a,b,c,d,m,n){grid([0,1],[0,1],(i,j)=>j?(i?c:d):(i?b:a),m,n)}
  function block(x,y,z,dx,dy,dz,mat){
   const a=x-dx*.5,b=x+dx*.5,f=z+dz*.5,r=z-dz*.5,t=y+dy*.5,u=y-dy*.5
   quad([a,t,r],[b,t,r],[b,t,f],[a,t,f],mat,up)
   quad([a,u,r],[b,u,r],[b,u,f],[a,u,f],mat,[0,-1,0])
   for(const s of pair){
    const X=x+s*dx*.5,Z=z+s*dz*.5
    quad([X,u,r],[X,u,f],[X,t,f],[X,t,r],mat,[s,0,0])
    quad([a,u,Z],[b,u,Z],[b,t,Z],[a,t,Z],mat,[0,0,s])
   }
  }
  const w=c.w/2,h=c.h,L=c.l/2,R=bumperRadius(c),Z=t=>c.l*(t-.5)
  const truck=c.body==='p',van=c.body==='v',suv=c.body==='u',hatch='hvuw'.includes(c.body)
  const coupe=c.body==='c',exotic=c.body==='e',fast=/Supra|911|Cayman|Corvette|Mustang|Vantage|350Z|370Z|AMG GT|F-Type|GT-R/.test(c.model)
  const seed=hash(17+c.id)*.026-.013
  const belt=Math.max(.755,h*(van?.54:truck?.605:hatch?.593:exotic?.659:coupe?.626:.61))
  const aero=/McLaren|Ferrari|Lamborghini|Koenigsegg|Pagani|Bugatti/.test(c.make)
  const muscle=/Mustang|Charger|Challenger|Camaro|Shelby/.test(c.model)
  const boxy=/Skyline|Cobra|22B|Evo IX/.test(c.model)
  const roadster=/Miata|S2000|Viper/.test(c.model)
  const back=Z(c.rear?(exotic?.292:.27):hatch?.068+seed:roadster?.267:boxy?.211:muscle?.151:fast?.088:coupe?.146+seed:.194+seed)
  const top=Z(van?.086:truck?.398:hatch?.146+seed:roadster?.354:boxy?.329:exotic?.43:fast?.393:coupe?.401+seed:.383+seed)
  const brow=Z(van?.78:truck?.625:roadster?.492:boxy?.555:exotic?.597:coupe?.556+seed:.587+seed)
  const wind=Z(van?.912:truck?.774:roadster?.685:c.rear?.812:boxy?.72:exotic?.716:coupe?.749+seed:.769+seed)
  const sill=truck||suv?.19:van?.168:exotic?.088:.126,roofW=w*(van?.86:hatch?.791:exotic?.666:.727)
  const rubber=truck?.414:van?.356:suv?.38:exotic?.35:Math.min(.346,h*.234+.012)
  const diff=c.rear?-.024:fast?.1:0,axles=[-c.wb/2+diff,c.wb/2+diff]
  const end= z=>Math.max(0,Math.abs(z)-L+R)
  const half=z=>w-R+Math.sqrt(Math.max(0,R*R-end(z)**2))
  const nose=c.rear&&exotic?.207:roadster||exotic||/Corvette|911|Cayman|GR86|BRZ/.test(c.model)?.126:muscle?.053:.041
  const shoulder=z=>belt-.028-.052*((z-back)/(L-back))**2-nose*Math.max(0,(z-wind)/(L-wind))**1.62+.059*(exotic?1:0)*Math.exp(-(((z-Z(.803))*4)**2))
  const edge=z=>Math.abs(z)>L-R?half(z):w
  const dz=x=>R-Math.sqrt(Math.max(0,R*R-Math.max(0,Math.abs(x)-w+R)**2))
  const crown=(z,u)=>shoulder(z)+.052*(1-u*u)+.014*Math.exp(-(((Math.abs(u)-.78)*11)**2))
  const bodyWidth=(z,t)=>edge(z)-.026*t**6-.036*(1-t)**5-.026*Math.sin(Math.PI*t)**2+.018*Math.cos(5*t)*Math.sin(Math.PI*t)
  const bottom=z=>{
   let base=sill
   for(const a of axles){
    const d=Math.abs(a-z),r=rubber+.038
    if(d<r)base=Math.max(base,rubber+Math.sqrt(r*r-d*d))
   }
   return base
  }
  const archZ=[-L+R,L-R,back,wind,top,brow,...series(detail?22:10).map(t=>mix(-L+R,L-R,t))]
  for(const a of axles){
   const r=rubber+.038
   archZ.push(a-r-.005,a+r+.005)
   for(const t of series(detail?18:8))archZ.push(a+r*Math.cos(t*Math.PI)*.99999)
  }
  const runs=[...new Set(archZ.filter(z=>Math.abs(z)<=L-R))].sort((a,b)=>a-b)
  const span=detail?[-1,-.92,-.82,-.76,-.62,-.38,0,.38,.62,.76,.82,.92,1]:[-1,-.78,0,.78,1]
  const heights=detail?[0,.055,.14,.34,.53,.7,.79,.87,.92,.968,1]:[0,.25,.75,1]
  // Continuous rocker panels and flared wheel arches.
  for(const s of pair){
   const normal=[s,0,0]
   grid(runs,heights,(z,t)=>[s*bodyWidth(z,t),mix(bottom(z),shoulder(z),t),z],PAINT,normal)
   grid(runs,[0,1],(z,t)=>[s*(bodyWidth(z,0)-t*.23),bottom(z)-t*.012,z],INK,normal)
   grid(runs,[0,1],(z,t)=>[s*(w-.25),mix(sill,shoulder(z),t),z],INK,normal)
   if(detail){
    const sidePoint=(z,t,offset=.003)=>[s*(bodyWidth(z,t)+offset),mix(sill,shoulder(z),t),z]
    const mid=(brow+top)*.5,endDoor=axles[1]-rubber-.06,begin=axles[0]+rubber+.06
    if(t.stripe===4){
     for(let i=0;i<3;i++){
      const base=begin+.024+.155*i
      grid([0,1],series(16),(a,b)=>sidePoint(base+.102*a+.34*b,.135+.63*b,.011),ACCENT,normal)
     }
     grid(series(20),[0,1],(a,b)=>sidePoint(mix(begin+.6,endDoor,a),.165+.048*b,.009),ACCENT,normal)
    }
    const split=!coupe&&!exotic&&!van
    for(const z of split?[begin,mid,endDoor]:[begin,endDoor]){
     grid(heights,[-1,1],(t,i)=>sidePoint(z+i*.0036+.023*Math.sin(t*Math.PI),t,.006),SEAL,normal)
    }
    for(const z of split?[begin+.16,mid+.155]:[begin+.21]){
     const [x,y]=sidePoint(z,.797)
     block(x,y,z,.032,.031,.155,VENT);block(x+s*.01,y+.013,z,.031,.02,.146,PAINT)
    }
    grid([begin,mid,endDoor],[.11,.132],(z,t)=>sidePoint(z,t,.008),VENT,normal)
    block(s*(w-.058),sill+.004,mid,.078,.047,endDoor-begin+.18,INK)
    for(const z of axles){
     grid(series(22),[0,1],(t,i)=>{
      const a=t*Math.PI,r=rubber+.038+i*.03
      return [s*(w-.027+i*.012),rubber+Math.sin(a)*r,z+Math.cos(a)*r]
     },PAINT,normal)
    }
   }
  }
  block(0,sill+.06,0,2*w-.46,.12,c.l-.37,INK)
  // Rounded ends. The trim atlas supplies colour, not a rectangular sprite.
  // Recess the plate, raise the bumper, and wrap the lamps around the corners.
  const uu=detail?[-1,-.996,-.98,-.948,-.904,-.83,-.76,-.7,-.59,-.48,-.396,-.33,-.27,-.17,0,.17,.27,.33,.396,.48,.59,.7,.76,.83,.904,.948,.98,.996,1]:[-1,-.95,-.8,-.45,0,.45,.8,.95,1]
  const rows=detail?[0,.045,.09,.16,.217,.25,.28,.318,.39,.46,.495,.53,.56,.595,.665,.763,.81,.89,.94,.98,1]:[0,.18,.48,.6,.85,1]
  for(const s of pair){
   const z=s*(L-R)
   const face=(u,v)=>{
    const X=u*bodyWidth(z,v),Y=mix(sill+.023*(1-u**12)*(1-v)**3,mix(crown(s*(L-dz(u*w)),u)-.036*(1-u*u),shoulder(z),u**12),v)
    const well=s<0?.049*Math.exp(-((u/.391)**6+((v-.56)/.164)**6)):0
    const lip=.036*Math.exp(-(((v-.282)*8)**2))
    const inset=(.039-lip+.019*v+well+.048*(1-v)**8)*(1-u**8)
    return [X,Y,s*(L-dz(u*w)-inset),.5+u*.493,1-v]
   }
   grid(uu,rows,face,s<0?TRIM:PAINT,[0,0,s])
   grid(uu,[0,1],(u,t)=>t?[u*(w-.026),crown(z,u),z]:face(u,1),PAINT,up)
   grid(uu,[0,1],(u,t)=>t?[u*(w-.036),sill,z]:face(u,0),INK,[0,-1,0])
   if(s<0)continue
   const fascia=(lo,hi,b,t,m,off=.013)=>grid(series(8),[0,1],(i,j)=>{
    const u=mix(lo,hi,i)*(1-j*.08),v=mix(b,t,j)+.04*u*u
    let [x,y,z]=face(u,v);return [x,y,z+off+.015]
   },m,front)
   const wide=c.make==='Audi'||c.make==='Lexus'||c.make==='Ford',low=c.body==='e'||c.make==='Porsche',round=/Challenger|911|Cayman|Mini/.test(c.model+c.make)
   const sub=c.make==='Subaru'
   const inset=(x0,x1,bot,top,mat,z,shrink=0,slope=0)=>grid(series(20),[0,.25,.5,.75,1],(u,v)=>{
    let q=mix(x0,x1,u)+(2*u-1)*shrink*v
    let [x,y,h]=face(q,mix(bot,top,v)+slope*u)
    return [x,y,h+z]
   },mat,front)
   inset(-.88,.88,.003,.046,INK,.075)
   inset(-.59,.59,.086,wide?.43:.335,INK,.053,-.072)
   for(let k=0;k<5;k++)inset(-.5,.5,.121+k*.041,.129+k*.041,DISC,.058,-.012)
   if(!low&&!muscle&&!/Skyline/.test(c.model)&&!/GR86|BRZ|Supra|350Z|S2000|Miata|370Z|Corvette/.test(c.model)){
    if(c.make==='Mercedes-AMG'){
     inset(-.434,.434,.415,.889,INK,.048,.014)
     for(let j=-8;j<=8;j++)inset(.047*j-.006,.047*j+.006,.447,.85,CHROME,.052)
    }else if(c.make==='BMW'){
     for(let k of pair)inset(k*.014,k*.36,.4,.853,INK,.042,k*.032)
     for(let k of pair)for(let j=0;j<8;j++)inset(k*(.04+.041*j),k*(.049+.041*j),.438,.825,DISC,.051)
    }else{
     let width=wide?.51:sub?.375:c.make==='Honda'?.347:.43
     inset(-width,width,wide?.27:.485,.875,INK,.047,.072)
     for(let j=0;j<6;j++)inset(-width+.043,width-.043,.518+j*.056,.527+j*.056,VENT,.052,.01)
     inset(-width-.013,width+.013,.711,.747,DISC,.056)
    }
    block(0,mix(sill,shoulder(L),.68),L+.006,.111,.053,.019,CHROME)
    block(0,mix(sill,shoulder(L),.68),L+.018,.102,.037,.009,INK)
   }
   if(muscle||/Skyline/.test(c.model)){
    inset(-.481,.481,.49,.84,INK,.047,.073)
    for(let j=0;j<5;j++)inset(-.454,.454,.52+j*.069,.529+j*.069,VENT,.052,.018)
    if(boxy)inset(.221,.336,.539,.686,RED,.069)
    else inset(-.067,.067,.577,.72,CHROME,.068)
   }
   if(low||/GR86|BRZ|Corvette/.test(c.model)){
    inset(-.481,.481,.072,.405,INK,.058,-.105)
    inset(-.053,.053,.766,.866,aero?SIGNAL:CHROME,.034)
   }
   for(const k of pair){
    inset((aero?.47:.674)*k,.981*k,.142,aero?.529:.425,INK,.042,k*(aero?-.103:.002),aero?-.084:.016)
    for(let i=0;i<3;i++)inset(.719*k,.957*k,.172+.069*i,.189+.069*i,VENT,.052,0,.014)
    if(round){
     for(let a of (low?[.731]:[.592,.821])){
      for(let [r,z,m] of [[.142,.028,INK],[.114,.041,WHITE],[.095,.047,GLASS],[.049,.052,CHROME]]){
       grid(series(24),[0,1],(u,t)=>{let [x,y,p]=face(k*(a+Math.cos(u*TAU)*r*t),.712+Math.sin(u*TAU)*r*1.32*t);return [x,y,p+z]},m,front)
      }
     }
    }else{
     const i=low?.6:wide?.575:boxy?.503:.483,o=.972,f=boxy||muscle?.018:low?.18:c.light==='slash'?.161:.095
     inset(k*i,k*o,.556,.783,INK,.033,k*.028,f)
     inset(k*(i+.025),k*(o-.022),.601,.754,GLASS,.038,k*.019,f)
     for(let j=0;j<3;j++)inset(k*(i+.061+j*.077),k*(i+.119+j*.077),.637+j*.015,.708+j*.015,j===0?WHITE:CHROME,.042,0,.012)
     if(muscle||c.light==='tri'){
      for(let j=0;j<3;j++)inset(k*(i+.045+j*.047),k*(i+.066+j*.047),.545,.741,WHITE,.056,k*.009,.033)
     }else if(aero&&c.light==='y'){
      inset(k*(i+.06),k*.805,.649,.683,WHITE,.056,0,.001)
      inset(k*.805,k*.94,.652,.685,WHITE,.055,0,.142)
      inset(k*.805,k*.94,.656,.682,WHITE,.055,0,-.046)
     }else if(boxy){
      inset(k*(i+.006),k*(o-.034),.585,.727,DISC,.045,0,f)
      for(let j=0;j<2;j++)inset(k*(i+.064+j*.17),k*(i+.18+j*.17),.613,.705,WHITE,.048,0,.006)
     }else inset(k*(i+.002),k*(o-.016),.568,.602,WHITE,.048,0,f)
     inset(k*(o-.035),k*(o-.011),.555+f,.751+f,WHITE,.048)
     inset(k*(i+.01),k*(o-.02),.748,.776,CHROME,.042,k*.012,f)
     inset(k*.959,k*.984,.529+f,.562+f,SIGNAL,.047)
    }
   }
  }
    // Pressed bonnet and trunk lid with raised character lines.
  let hinge=c.rear?Math.min(-.45,back):Math.max(.58,wind+.04),endH=c.rear?-L+R:L-R
  const rim=.78, deck=(lo,hi,from,to,mat=PAINT)=>grid(series(24),series(18),(i,j)=>{
   const u=mix(lo,hi,i),z=mix(from,to,j)
   return [u*(w-.026),crown(z,u),z]
  },mat,up)
  const stripes=[[],[[-.199,.199]],[[-.258,-.037],[.037,.258]],[[.304,.486],[.519,.565]],[]][t.stripe]
  function deckStripes(z0,z1){
   for(let [lo,hi] of stripes){
    grid(series(7),series(30),(i,j)=>{
     const u=mix(lo,hi,i),z=mix(z0,z1,j)
     return [u*(w-.026),crown(z,u)+.004,z]
    },ACCENT,up)
   }
  }
  if(c.rear)deckStripes(wind+.066,L-R)
  else if(!hatch)deckStripes(-L+R,back-.055)
  if(c.rear)deck(-1,1,hinge,L-R);else deck(-1,1,-L+R,hinge)
  for(const s of pair)deck(s*rim,s,hinge,endH)
  lid=true
  deck(-rim+.004,rim-.004,hinge,endH,t.diet?CARBON:PAINT)
  deckStripes(hinge,endH)
  if(t.hoodkit){
   const zz=mix(hinge,endH,.55),sgn=c.rear?-1:1
   for(let k of pair){
    let x=k*w*.565,z=zz,f=crown(zz,.565)
    const length=Math.min(.455,Math.abs(hinge-endH)*.54)
    if(t.hoodkit===3){
     grid(series(9),series(10),(i,j)=>{
       let u=(i-.5)*.194+k*.564,z=zz+sgn*length*(j-.5)
       return [u*w,crown(z,u)+.011+.079*j*(1-(2*i-1)**6),z]
     },CARBON,up)
     block(x,crown(zz+length*.5*sgn,.564)+.033,zz+length*.5*sgn,.141,.059,.018,INK)
    }else{
     for(let j=0;j<(t.hoodkit===2?6:3);j++){
      let d=zz+sgn*length*(j/6-.41)
      block(x,crown(d,.565)+.013,d,.185,.022,.054,CARBON)
      block(x,crown(d,.565)+.025,d+.019,.174,.009,.012,ACCENT)
     }
    }
   }
  }
  if(c.rear){for(let i=0;i<5;i++)block(0,belt+.022,-L+.32+.124*i,w*1.16,.029,.068,INK)}
  if((c.make==='Subaru'&&!/BRZ/.test(c.model))||/Hellcat|Demon|Evo/.test(c.model)){
    const zz=hinge+(endH-hinge)*.53
    grid(series(22),series(12),(i,j)=>{
     const u=i*2-1,z=zz+.48*(j-.5)
     return [u*.356,crown(z,u*.419)+.002+.075*j*(1-u**6),z]
    },t.diet?CARBON:PAINT,up)
    block(0,crown(zz+.24,0)+.038,zz+.23,.591,.067,.022,VENT)
    block(0,crown(zz+.24,0)+.036,zz+.243,.537,.048,.01,INK)
  }
  lid=false
    // The roof, pillars, front and rear glass share all four boundary curves.
  const sillW=w-.071
  const windowW=t=>mix(sillW,roofW,t)+.048*Math.sin(t*Math.PI)
  const endZ=(s,t)=>s<0?mix(back,top,t)-.105*Math.sin(t*Math.PI):mix(wind,brow,t)+.079*Math.sin(t*Math.PI)
  const glassY=(z,t)=>mix(shoulder(z)-.02,h-.041,t)+.056*Math.sin(Math.PI*t)
  const paneZ=(s,t,u)=>endZ(s,t)+s*(1-u*u)*(.075+.064*Math.sin(Math.PI*t))
  const paneY=(z,t,u)=>glassY(z,t)+.041*(1-u*u)
  const steps=series(detail?10:4)
  for(const s of pair){
   const glass=(u,t,off=0)=>{
    const z=paneZ(s,t,u)
    return [u*windowW(t),paneY(z,t,u),z+s*off]
   }
   grid(span,steps,glass,PAINT,[0,.5,s])
   const inset=(u,t)=>glass(u*(.84+.086*Math.sin(Math.PI*t)),t,.009)
   grid(span,steps.map(t=>.065+t*.879),inset,INK,[0,.5,s])
   grid(span,steps.map(t=>.087+t*.828),(u,t)=>glass(u*(.804+.089*Math.sin(Math.PI*t)),t,.016),GLASS,[0,.5,s])
   if(s<0){
    
    block(0,glassY(back,.123)+.04,paneZ(-1,.123,0)-.023,w*.4,.024,.033,RED)
   }
   const flank=(u,t,off)=> {
    const z=mix(endZ(-1,t),endZ(1,t),u)
    return [s*(windowW(t)+off),glassY(z,t),z]
   }
   grid(steps,steps,(u,t)=>flank(u,t,0),PAINT,[s,0,0])
   grid(steps,steps.map(t=>.073+t*.87),(u,t)=>flank(.083+u*.87,t,.01),INK,[s,0,0])
   grid(steps,steps.map(t=>.106+t*.793),(u,t)=>flank(.107+u*.824,t,.018),GLASS,[s,0,0])
   if(!coupe&&!exotic){
    grid([-.043,.043],steps,(u,t)=>[s*(windowW(t)+.025),glassY(top,t),mix(top,brow,.54)+u],INK,[s,0,0])
   }
   if(detail){
    grid([.09,.96],[.061,.081],(u,t)=>flank(u,t,.013),ALLOY,[s,0,0])
    grid([.09,.96],[.087,.102],(u,t)=>flank(u,t,.018),INK,[s,0,0])
   }
   if(c.rear&&exotic){
    const dz=axles[0]+rubber+.08
    grid([0,.55,1],[0,.5,1],(i,j)=>[s*(w-.008),mix(.22,belt-.16,j),dz+i*(.16+.193*j)+.052*j],INK,[s,0,0])
    grid([0,1],[0,1],(i,j)=>[s*(w+.002),mix(.231,belt-.198,j),dz+.14+.197*j+i*.037],VENT,[s,0,0])
   }
   // Solid stalk, painted cap and recessed mirror. The same depth test
   // applies to the far-side mirror as to every piece of glazing.
   const mx=s*(w+.092),my=shoulder(wind)+.126,mz=wind-.245
   block(s*(w-.014),my-.042,mz,.19,.044,.068,VENT)
   grid(series(14),series(7),(u,v)=>{
    const t=u*TAU,a=(v-.5)*Math.PI
    return [mx+.117*Math.cos(t)*Math.cos(a),my+.058*Math.sin(a),mz+.091*Math.sin(t)*Math.cos(a)]
   },PAINT,up)
   grid(series(14),[.001,1],(u,t)=>[mx+t*.092*Math.cos(u*TAU),my+t*.04*Math.sin(u*TAU),mz-.074-.012*t],CHROME,rear)
   grid(series(14),[.001,1],(u,t)=>[mx+t*.085*Math.cos(u*TAU),my+t*.035*Math.sin(u*TAU),mz-.09],GLASS,rear)
   // Wrap-around indicators at the top outside corner of the lamp.
   grid([.775,.844,.916,.965,.99],[.714,.754],(u,v)=>{
    const x=u*w
    return [s*x,mix(sill,shoulder(-L),v),-L+dz(x)-.004]
   },SIGNAL,rear)
  }
  grid(span,steps,(u,t)=>[u*roofW,h-.041*u*u+.008*Math.sin(Math.PI*t),mix(paneZ(-1,1,u),paneZ(1,1,u),t)],t.diet>=2?CARBON:PAINT,up)
  if(detail&&!van){
   const t=top+.145
   quad([-.043,h,t],[.043,h,t],[.012,h+.078,t-.059],[-.012,h+.078,t-.059],PAINT,rear)
   for(const s of pair)quad([s*.043,h,t],[0,h,t+.104],[0,h+.013,t+.104],[s*.012,h+.078,t-.059],PAINT,[s,0,0])
  }
  for(let [lo,hi] of stripes){
   grid(series(7),steps,(a,b)=>{
    let u=mix(lo,hi,a)*(w-.026)/roofW
    return [u*roofW,h-.041*u*u+.011+.008*Math.sin(Math.PI*b),mix(paneZ(-1,1,u),paneZ(1,1,u),b)]
   },ACCENT,up)
  }
  if(t.aero){
   let a=t.aero
   grid(uu,[0,1],(u,j)=>[u*(w+.012*a),sill-.021+.009*u*u,L-dz(u*w)+.044*a-j*.317],CARBON,up)
   grid(uu,[0,1],(u,j)=>[u*(w+.012*a),sill-.022+.009*u*u+.032*j,L-dz(u*w)+.044*a],a>=2?ACCENT:CARBON,front)
   for(let k of pair){
    block(k*(w+.015),sill+.006,0,.09,.052,c.wb-.73,CARBON)
    block(k*(w+.059),sill-.014,0,.017,.022,c.wb-.735,a>1?ACCENT:CARBON)
    if(a>1){
     block(k*(w+.026),sill+.014,L-R,.049,.116,.34,CARBON)
     for(let j=-2;j<=2;j++)block(j*.23,.147,-L+.064,.028,.135,.31,CARBON)
    }
    if(a===3){
     for(let j=0;j<2;j++){
      grid(series(10),[0,1],(i,q)=>[k*(w*(.71+.29*i)+q*.069),.199+.116*j+.105*i,L-.024-i*i*R+.087*q],CARBON,up)
     }
    }
   }
  }
  if(t.spoiler>=2){
   const size=t.spoiler,base=hatch?h-.03:belt-.039,z=hatch?top-.156:-L+.068
   const y=base+(size===2?.085:size===3?.268:.426)
   const span=w*(size===2?.858:size===3?.99:1.06)
   for(let k of pair){
    if(size>2){
     block(k*span*.62,(y+base)*.5,z+.055,.031,y-base+.056,.105,CARBON)
     block(k*span,y+.008,z,.024,size===4?.201:.115,.315,CARBON)
     block(k*(span+.002),y+.065,z,.028,.016,.271,ACCENT)
    }
   }
   if(size===2)block(0,y-.031,z+.016,span*1.97,.101,.148,PAINT)
   block(0,y,z,2*span,.042,size===2?.196:.26,CARBON)
   block(0,y,z-(size===2?.096:.136),2*span,.025,.018,ACCENT)
   if(size===4)block(0,y+.084,z-.067,2*span,.027,.145,CARBON)
  }else if(!t.spoiler&&(hatch||c.wing)){
   const raised=c.wing===2&&!hatch
   const z=hatch?top-.092:-L+.119,y=hatch?h-.01:belt+(raised?h*.206:.043)
   if(raised)for(const s of pair){
    grid([0,1],[0,1],(u,t)=>[s*(w*(.734+.115*t)+u*.044),mix(belt-.062,y,t),z+.12*(1-t)+u*.043],PAINT,rear)
    grid([-.058,.058],[0,1],(u,t)=>[s*w*(.734+.115*t),mix(belt-.063,y,t),z+.12*(1-t)+u],INK,[s,0,0])
   }
   const blade=(u,t,d)=>[u*w*(hatch?.846:.949),y+.046*u*u+.024*t+d,z+.157*t-.094*u*u]
   grid(span,[-.45,1],(u,t)=>blade(u,t,.026),PAINT,up)
   grid(span,[-.45,1],(u,t)=>blade(u,t,-.019),INK,[0,-1,0])
   grid(span,[-.019,.026],(u,d)=>blade(u,-.45,d),PAINT,rear)
   for(const s of pair)grid([-.45,1],[-.019,.026],(t,d)=>blade(s,t,d),PAINT,[s,0,0])
  }

 for(const [k,b] of batches){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  g.setIndex(b.i)
  if(k>=50)g.translate(0,-belt,-hinge)
  const mesh=new T.Mesh(g,paints[k%50]);(k>=50?hood:root).add(mesh)
 }
 hood.position.set(0,belt,hinge)
 return {root,hood,axles,rubber,belt,hinge,endH}
}
