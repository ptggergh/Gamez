const maps=['panels.webp','trim0.webp','trim1.webp','trim2.webp','trim3.webp'].map(name=>{const img=new Image();img.src=name;return img})
const uvGrid=[
 [[0,465,930,1395,1860],[0,211,423,634,846]],
 [[0,373,744,1116,1489,1860],[0,171,338,507,674,846]],
 [[0,379,754,1118,1497,1860],[0,168,343,514,680,846]],
 [[0,371,744,1115,1488,1859],[0,172,341,507,678,846]],
 [[0,372,744,1116,1488,1860],[0,169,338,507,676,846]]
]
// Parametric vehicle shells. Axes are right, up and forward from the vehicle centre in metres.
const TAU=Math.PI*2
const tone=(hex,n,white=0)=>{
 const rgb=parseInt(hex.slice(1),16)
 return 'rgb('+[16,8,0].map(s=>clamp(((rgb>>s)&255)*n+white,0,255)|0).join(',')+')'
}
function gradient(g,x,y,X,Y,colors){
 const gr=g.createLinearGradient(x,y,X,Y)
 colors.forEach((v,i)=>typeof v=='string'?gr.addColorStop(i/(colors.length-1),v):gr.addColorStop(...v))
 return gr
}

// Depth-tested vehicle pass. Small, reusable tile buffers work in the same
// Canvas2D context as the road (including devices without WebGL).
const coachwork=(()=>{
 const models=new Map(),finishes=new Map(),pair=[-1,1]
 const PAINT=0,GLASS=1,RUBBER=2,ALLOY=3,INK=4,TRIM=5,RED=6,WHITE=7,CHROME=8,DISC=9,VENT=10,SIGNAL=11,CALIPER=12,SEAL=13
 const series=n=>Array.from({length:n+1},(_,i)=>i/n)
 function finish(c){
  if(finishes.has(c.id))return finishes.get(c.id)
  const m=c.atlas||0,img=maps[m]
  if(!img.naturalWidth||c.panel==null)return null
  const [xs,ys]=uvGrid[m],columns=xs.length-1,col=c.panel%columns,row=Math.floor(c.panel/columns)
  const x=xs[col]+5,y=ys[row]+3,w=xs[col+1]-x-5,h=ys[row+1]-y-3
  const q=surface(w,h).getContext('2d',{willReadFrequently:true})
  try{
   q.drawImage(img,x,y,w,h,0,0,w,h)
   const tex={w,h,data:q.getImageData(0,0,w,h).data}
   finishes.set(c.id,tex)
   return tex
  }catch{finishes.set(c.id,null);return null}
 }
 function make(c,detail){
  const id=c.id*2+Number(detail)
  if(models.has(id))return models.get(id)
  const verts=[],indices=[],up=[0,1,0],rear=[0,0,-1],front=[0,0,1]
  let axle=0
  // Each surface owns its normals. Sharing vertices within a panel rounds
  // the shoulders while leaving the edges of glass, trim and vents crisp.
  function grid(us,vs,point,mat,out){
   const base=verts.length,n=us.length,m=vs.length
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
  const belt=h*(van?.54:truck?.605:hatch?.593:exotic?.659:coupe?.626:.61)
  const back=Z(van?.041:truck?.37:hatch?.068+seed:exotic?.261:fast?.088:coupe?.146+seed:.194+seed)
  const top=Z(van?.086:truck?.398:hatch?.146+seed:exotic?.435:fast?.393:coupe?.389+seed:.36+seed)
  const brow=Z(van?.78:truck?.625:exotic?.588:coupe?.59+seed:.635+seed)
  const wind=Z(van?.912:truck?.774:exotic?.799:coupe?.763+seed:.802+seed)
  const sill=truck||suv?.19:van?.168:exotic?.088:.126,roofW=w*(van?.86:hatch?.791:exotic?.68:.75)
  const rubber=truck?.414:van?.356:suv?.38:exotic?.35:Math.min(.346,h*.234+.012)
  const axles=[Z(van?.155:exotic?.177:.191+seed*.42),Z(van?.827:exotic?.824:.806-seed*.4)]
  const end= z=>Math.max(0,Math.abs(z)-L+R)
  const half=z=>w-R+Math.sqrt(Math.max(0,R*R-end(z)**2))
  const shoulder=z=>belt-.028-.052*((z-back)/(L-back))**2-(exotic?.065:.033)*Math.max(0,(z-wind)/(L-wind))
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
    const X=u*bodyWidth(z,v),Y=mix(sill+.061*u**8*(1-v)**3,crown(s*(L-dz(u*w)),u)-.022*(1-u*u)-.052*u**8,v)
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
   fascia(-.68,.68,.08,.394,INK,.037);fascia(-.42,.42,.48,.797,VENT,.031)
   for(const k of pair){
    fascia(k*.512,k*.97,.562,.822,INK)
    fascia(k*.54,k*.925,.646,.765,CHROME,.02)
    fascia(k*.553,k*.923,.62,.653,WHITE,.024)
    fascia(k*.73,k*.94,.134,.36,VENT,.04)
   }
   if(detail){
    for(let i=0;i<4;i++)fascia(-.63,.63,.123+i*.062,.132+i*.062,DISC,.047)
    fascia(-.13,.13,.52,.674,CHROME,.03)
   }
  }
  // Pressed bonnet and trunk lid with raised character lines.
  const stations=series(detail?18:7).map(i=>mix(-L+R,L-R,i))
  grid(span,stations,(u,z)=>[u*(w-.026),crown(z,u),z],PAINT,up)
  if(truck)block(0,belt+.008,(-L+back)*.5,w*1.64,.032,back+L-.25,VENT)
  if(exotic)for(let i=0;i<5;i++)block(0,belt+.022,-L+.32+.124*i,w*1.16,.029,.068,INK)
  if(c.make==='Subaru'&&c.body!=='w'){
   block(0,belt+.032,wind+.31,w*.88,.078,.35,PAINT)
   block(0,belt+.033,wind+.49,w*.72,.041,.013,INK)
  }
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
  grid(span,steps,(u,t)=>[u*roofW,h-.041*u*u+.008*Math.sin(Math.PI*t),mix(paneZ(-1,1,u),paneZ(1,1,u),t)],PAINT,up)
  if(detail&&!van){
   const t=top+.145
   quad([-.043,h,t],[.043,h,t],[.012,h+.078,t-.059],[-.012,h+.078,t-.059],PAINT,rear)
   for(const s of pair)quad([s*.043,h,t],[0,h,t+.104],[0,h+.013,t+.104],[s*.012,h+.078,t-.059],PAINT,[s,0,0])
  }
  if(hatch||c.wing){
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
  // Tread, sidewalls, ventilated discs and paired spokes. Rotate only the rims.
  const wheels=[]
  for(const s of pair)for(const a of axles){
   wheels.push({begin:verts.length*10,side:s,axle:a})
   const ring=series(detail?26:12)
   const wheel=(u,r,d)=>[s*(w+d),rubber+rubber*r*Math.sin(u*TAU),a+rubber*r*Math.cos(u*TAU)]
   const n=[s,0,0],band=(r0,r1,d,m)=>grid(ring,[r0,r1],(u,r)=>wheel(u,r,d),m,n)
   grid(ring,[-.249,-.211,-.059,-.024],(u,d)=>wheel(u,d<-.215||d>-.04?.94:1,d),RUBBER,n)
   band(.68,.956,-.021,RUBBER);band(.001,.692,-.041,INK)
   wheels[wheels.length-1].end=verts.length*10
   if(!detail)continue
   band(.646,.707,-.014,ALLOY);band(.002,.532,-.033,DISC);band(.468,.491,-.031,VENT)
   block(s*(w-.032),rubber,a-.134,.012,.165,.069,c.hp>260?CALIPER:ALLOY)
   axle=a
   const spokes=c.id%3===0?10:c.id%3===1?7:5
   for(let j=0;j<spokes;j++){
    const u=j/spokes
    quad(wheel(u-.049,.165,-.009),wheel(u-.006,.686,-.009),wheel(u+.015,.686,-.009),wheel(u+.029,.165,-.009),ALLOY,n)
    quad(wheel(u-.049,.165,-.008),wheel(u-.006,.686,-.008),wheel(u-.002,.686,-.008),wheel(u-.033,.165,-.008),CHROME,n)
   }
   axle=0
   band(0,.174,-.004,ALLOY);band(0,.099,0,VENT)
   wheels[wheels.length-1].end=verts.length*10
  }
  if(detail){
   if(!c.electric){
    const quadTips=c.id===0||/M3 |M4 |M5 |Corvette|Lancer|GT-R/.test(c.model)
    const pipes=c.id===0?[.656,.803]:quadTips?[.656,.807]:[]
    for(const s of pair)for(const d of pipes){
     const xx=w*d*s,yy=sill+.054,r=quadTips?.064:.062
     const tip=(u,k,z)=>[xx+r*k*Math.cos(u*TAU),yy+r*k*Math.sin(u*TAU),z]
     grid(series(16),[-L-.016,-L+.154],(u,z)=>tip(u,1,z),ALLOY,up)
     grid(series(16),[.894,1],(u,t)=>tip(u,t,-L-.017),CHROME,rear)
     grid(series(16),[0,.9],(u,t)=>tip(u,t,-L-.014),INK,rear)
    }
   }
   if(c.hp>250)for(let j=-2;j<=2;j++)block(j*.142,sill+.008,-L+.102,.015,.113,.199,VENT)
  }
  const geometry={v:new Float32Array(verts.flat()),i:new Uint16Array(indices),rubber,detail,wheels}
  if(models.size>30)models.delete(models.keys().next().value)
  models.set(id,geometry)
  return geometry
 }
 // Store reciprocal depth so triangles from any car may be drawn in any
 // order. Colour and trim coordinates interpolate across each surface.
 let tile,ctx,pixels,depth,stride,high,projected=new Float32Array(0)
 let ox,oy,zoom,sw,sh
 function begin(x,y,width,height,res){
  ox=x;oy=y;zoom=res;sw=Math.ceil(width*zoom);sh=Math.ceil(height*zoom)
  if(!tile||sw>stride||sh>high){
   stride=Math.ceil(Math.max(sw,stride||0)/128)*128;high=Math.ceil(Math.max(sh,high||0)/64)*64
   tile=surface(stride,high);ctx=tile.getContext('2d',{willReadFrequently:true})
   pixels=ctx.createImageData(stride,high);depth=new Float32Array(stride*high)
  }
  depth.fill(0,0,sh*stride);pixels.data.fill(0,0,sh*stride*4)
 }
 function endPass(q){
  ctx.putImageData(pixels,0,0,0,0,sw,sh)
  q.drawImage(tile,0,0,sw,sh,ox,oy,sw/zoom,sh/zoom)
 }
 function draw(c,color,pose){
  const {dist,scale,heading=0,elevation,brake,dark,blink,light=0,pitch=0,roll=0}=pose
  const geo=collisions.skin(make(c,!!pose.details),c,pose.shell),v=geo.v,idx=geo.i,tex=finish(c)
  if(projected.length<v.length)projected=new Float32Array(v.length)
  const f=projected,cs=Math.cos(heading),sn=Math.sin(heading),zRoad=pose.positionZ||0,xRoad=pose.lateral||0
  const paint=parseInt(color.slice(1),16),red=paint>>16,green=(paint>>8)&255,blue=paint&255
  const ambient=dark?.51+light*.36:1,spin=(pose.wheelTravel||0)/geo.rubber,rotC=Math.cos(spin),rotS=Math.sin(spin)
  const cx=pose.originX??pose.x,cam=pose.offset||0
  const lightsOn=dark||pose.player&&wet
  const tint=dark?.65:1
  for(let i=0;i<v.length;i+=10){
   const x=v[i],m=v[i+6],axle=v[i+9]
   let y=v[i+1],z=v[i+2]
   if(axle){
    const u=y-geo.rubber,t=z-axle
    z=axle+t*rotC+u*rotS;y=geo.rubber+u*rotC-t*rotS
   }
   if(m!==RUBBER&&m!==DISC&&m!==ALLOY&&m!==CALIPER&&m!==CHROME){
    y+=(pitch*z-roll*x*2/c.w)*clamp(y*3)
   }
   const X=cam+x*cs+z*sn,Y=y-elevation,Z=dist+z*cs-x*sn,iz=1/Math.max(.08,Z)
   f[i]=(cx-ox+scale*X*iz)*zoom-.5;f[i+1]=(pose.y-oy-scale*Y*iz)*zoom-.5;f[i+2]=iz;f[i+9]=Z
   const nx=v[i+3]*cs+v[i+5]*sn,ny=v[i+4],nz=v[i+5]*cs-v[i+3]*sn
   const sun=Math.max(0,.59*nx+.734*ny-.34*nz)
   let r=0,g=0,b=0
   if(m===PAINT||m===GLASS||m===TRIM){
    // Local reflection vector samples the alternating skyline, sky strip
    // and road lamps. Highlights travel with pose, not with the texture.
    const inv=1/Math.sqrt(X*X+Y*Y+Z*Z+.000001)
    const dot=Math.max(0,-(X*nx+Y*ny+Z*nz)*inv)
    const rx=X*inv+2*nx*dot,ry=Y*inv+2*ny*dot,rz=Z*inv+2*nz*dot
    const fresnel=(1-dot)**3
    const yy=ry+.045
    const skyMix=clamp(.3+yy*2.6),haze=1/(1+yy*yy*58)
    const h=zRoad+z+(rz/(.165+Math.abs(rx)))*(16-xRoad*Math.sign(rx))
    const block=Math.sin(h*.208)+.58*Math.cos(h*.33)
    const building=clamp((.29+block*.18-ry)*14)*clamp((ry+.16)*9)
    const strip=1/(1+((ry-.28-.12*block)*30)**2)
    const skyLight=skyMix*(1-.78*building)
    const lampZ=zRoad+z+rz*7.55/Math.max(.11,ry)-8
    const ld=lampZ-Math.round(lampZ/32)*32
    const lx=6.95-Math.abs(x+xRoad+rx*7.5/Math.max(.11,ry))
    const flash=clamp(ry*4)/(1+.21*ld*ld+.36*lx*lx)
    const gloss=dark?flash*142+strip*38+building*(.5+.5*block)*12:flash*33+strip*71+sun**14*75
    const env=(haze*62+skyLight*67+14+fresnel*38)*tint
    if(m===GLASS){
     r=3+env*.57+gloss*.93;g=8+env*.72+gloss*.99;b=15+env*.94+gloss
     const deck=clamp((y/c.h-.59)*4+.21)
     r*=deck;g*=deck;b*=deck
    }else if(m===TRIM&&tex){
     r=ambient*(.73+sun*.25+Math.max(0,ny)*.13)+.08
     g=gloss*.42+env*.072;b=0
     f[i+7]=v[i+7]*(tex.w-1)*iz;f[i+8]=v[i+8]*(tex.h-1)*iz
    }else{
     const lambert=.54+.32*sun+.14*ny+.155*skyLight+.16*haze
     const shade=ambient*lambert*(.57+.43*clamp((y-.12)*2.5))
     const spec=env*(.15+fresnel*.24)+gloss*.78
     r=red*shade+spec*.87;g=green*shade+spec*.97;b=blue*shade+spec*1.13
    }
   }else{
    const lum=ambient*(.62+sun*.64)
    let n=m===RUBBER?13+ny*5:m===ALLOY?112+ny*54:m===CHROME?200:m===DISC?63:m===SEAL?40:m===VENT?24:7
    r=n*lum;g=r*1.06;b=r*1.19
    if(m===RED||m===CALIPER){r=brake?255:157;g=brake?52:9;b=19}
    if(m===SIGNAL){r=255;g=173;b=29}
    if(m===WHITE){r=lightsOn?243:193;g=r+13;b=254}
   }
   f[i+3]=r;f[i+4]=g;f[i+5]=b
  }
  const out=pixels.data,marks=pose.shell?.marks
  const burned=pose.burn? .39:pose.wreck?.72:1
  for(let j=0;j<idx.length;j+=3){
   const a=idx[j]*10,b=idx[j+1]*10,d=idx[j+2]*10,m=v[a+6]
   if(m===SIGNAL&&(!blink||blink*v[a]<=0))continue
   if(f[a+9]<=.08&&f[b+9]<=.08&&f[d+9]<=.08)continue
   const x=f[a],y=f[a+1],X=f[b],Y=f[b+1],U=f[d],V=f[d+1]
   const left=Math.max(0,Math.ceil(Math.min(x,X,U))),right=Math.min(sw-1,Math.floor(Math.max(x,X,U)))
   if(left>right)continue
   const top=Math.max(0,Math.ceil(Math.min(y,Y,V))),bottom=Math.min(sh-1,Math.floor(Math.max(y,Y,V)))
   if(top>bottom)continue
   const det=(X-x)*(V-y)-(Y-y)*(U-x)
   if(Math.abs(det)<1e-6)continue
   const bx=(V-y)/det,by=(x-U)/det,dx=(y-Y)/det,dy=(X-x)/det
   const textured=m===TRIM&&tex,td=textured?tex.data:null
   const za=f[a+2],zb=f[b+2]-za,zd=f[d+2]-za
   for(let row=top;row<=bottom;row++){
    let l=(left-x)*bx+(row-y)*by,k=(left-x)*dx+(row-y)*dy
    let at=row*stride+left
    for(let col=left;col<=right;col++,at++,l+=bx,k+=dx){
     const t=1-l-k
     if(l<-.00002||k<-.00002||t<-.00002)continue
     const z=za+zb*l+zd*k
     if(z<depth[at])continue
     depth[at]=z
     let r=f[a+3]*t+f[b+3]*l+f[d+3]*k,g=f[a+4]*t+f[b+4]*l+f[d+4]*k,bv=f[a+5]*t+f[b+5]*l+f[d+5]*k
     if(textured){
      const tx=((f[a+7]*t+f[b+7]*l+f[d+7]*k)/z+.5)|0,ty=((f[a+8]*t+f[b+8]*l+f[d+8]*k)/z+.5)|0
      const uv=(ty*tex.w+tx)*4
      const tail=ty<tex.h*.43&&td[uv]>td[uv+1]*1.72+18&&td[uv]>td[uv+2]*1.41+20
      const light=tail?(brake?1.95:dark?1.37:1.06):r
      bv=td[uv+2]*light+g*1.05;g=td[uv+1]*light+g;r=td[uv]*light+(tail?15:g*.047)
     }
     if(marks&&(m===PAINT||m===GLASS||m===TRIM)){
      const X=v[a]*t+v[b]*l+v[d]*k,Y=v[a+1]*t+v[b+1]*l+v[d+1]*k,Z=v[a+2]*t+v[b+2]*l+v[d+2]*k
      r*=burned;g*=burned;bv*=burned
      for(let n=0;n<marks.length;n++){
       const mark=marks[n],side=Math.abs(mark.face)===1
       const edge=clamp((side?X:Z)*mark.face/.61)
       if(!edge)continue
       const u=(side?Z:X)-mark.along,h=Y-mark.y,reach=mark.span+.29*mark.force
       if(Math.abs(u)>reach||Math.abs(h)>.73)continue
       const d=(u/reach)**2+(h/(.1+mark.force*.48))**2
       const scar=clamp(1-d)*(.26+.24*mark.force)*edge
       const line=h+.061*u+.004*Math.sin(u*18+mark.grain*15)
       const band=Math.round(line*25),noise=Math.sin(211*band+mark.grain*314)
       const scratch=Math.abs(line*25-band+.31*noise+.21*u*noise)<.061&&Math.abs(u+.18*noise)<reach*(.74+.24*noise)
       const metal=scratch&&Math.abs(line)<.09+mark.force*.08&&d<1?edge*(.60+.3*noise):0
       const breakage=m===GLASS&&mark.force>.41&&Math.abs(Math.sin(Math.atan2(h-.491,u)*6+mark.grain*4+.21*Math.sin(52*u+12*h)))>.984?.75*clamp(1.08-1.2*Math.hypot(h-.491,u)):0
       const paint=1-scar
       r=mix(r*paint,185,metal+breakage);g=mix(g*paint,195,metal+breakage);bv=mix(bv*paint,206,metal+breakage)
      }
     }
     const offset=at*4
     out[offset]=r;out[offset+1]=g;out[offset+2]=bv;out[offset+3]=255
    }
   }
  }
 }
 // The same vertex buffers also run on WebGL 2 with per-pixel shading.
 // Draw only the occupied rectangle and keep the colour and depth buffers
 // separate from the road, so the road need not be uploaded every frame.
 const vertexSource=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 pos;
 layout(location=1) in vec3 norm;
 layout(location=2) in vec4 surfaceInfo;
 uniform vec4 view, lens, body, wheel;
 out vec3 viewPos, localPos, normal;
 out vec2 uv;
 flat out int mat;
 void main(){
   vec3 P=pos;
   mat=int(surfaceInfo.x);uv=surfaceInfo.yz;
   if(surfaceInfo.w!=0.){
     vec2 pivot=vec2(wheel.z,surfaceInfo.w);
     P.yz=pivot+mat2(wheel.x,wheel.y,-wheel.y,wheel.x)*(P.yz-pivot);
   }
   if(mat!=2&&mat!=3&&mat!=8&&mat!=9&&mat!=12){
     P.y+=(P.z*body.z-P.x*body.w)*clamp(P.y*3.,0.,1.);
   }
   localPos=P;
   mat2 turn=mat2(body.x,-body.y,body.y,body.x);
   normal=norm;normal.xz=turn*norm.xz;
   P.xz=turn*P.xz;
   P+=view.xyz;
   viewPos=P;
   gl_Position=vec4(P.x*lens.x+lens.z*P.z,P.y*lens.y+lens.w*P.z,P.z*1.0002-.12,P.z);
 }`
 const fragmentSource=`#version 300 es
 precision highp float;
 precision highp int;
 in vec3 viewPos, localPos, normal;
 in vec2 uv;
 flat in int mat;
 uniform vec4 base, road, state;
 uniform sampler2D fascia;
 uniform vec4 damage, scars[6], cuts[6];
 out vec4 color;
 float sat(float v){return clamp(v,0.,1.);}
 float sq(float v){return v*v;}
 void main(){
   vec3 N=normalize(normal),V=normalize(viewPos);
   float sun=max(dot(N,vec3(.59,.734,-.34)),0.);
   float night=state.x,brake=state.y,ambient=mix(1.,.48+.42*road.z,night);
   float y=localPos.y;
   vec3 co;
   if(mat==11&&localPos.x*state.z<=0.)discard;
   if(mat==0||mat==1||mat==5){
    vec3 R=reflect(V,N);
    float fresnel=pow(1.-sat(-dot(N,V)),3.);
    float xx=road.x+localPos.x,zz=road.y+localPos.z;
    float h=zz+R.z/(.16+abs(R.x))*(18.-xx*sign(R.x));
    float skyline=.2+.11*sin(h*.208)+.069*cos(h*.33);
    float buildings=(1.-smoothstep(skyline-.017,skyline+.017,R.y))*smoothstep(-.1,.08,R.y);
    float ry=R.y+.04,horizon=1./(1.+ry*ry*76.);
    float sky=sat(.34+ry*2.8)*(1.-.8*buildings);
    float windows=buildings*smoothstep(.12,.48,sin(1.9*h))*smoothstep(.18,.55,sin(R.y*145.+.4));
    float roof=1./(1.+sq((R.y-skyline)*55.));
    vec2 lamp=vec2(xx,zz-8.)+R.xz*7.5/max(.11,R.y);
    float lane=abs(lamp.x)-6.95,ld=mod(lamp.y+16.,32.)-16.;
    float shine=sat(R.y*4.)/(1.+.39*ld*ld+1.18*lane*lane);
    vec3 lampColor=mix(vec3(1.,.774,.48),vec3(.56,.81,1.),step(64.,mod(lamp.y+16.,128.)));
    vec3 gloss=lampColor*shine*mix(43.,254.,night)+vec3(.8,.9,1.)*(roof*mix(48.,17.,night)+windows*mix(17.,71.,night)+pow(sun,20.)*87.*(1.-night));
    float env=(horizon*66.+sky*81.+13.+fresnel*31.)*mix(1.,.59,night);
    if(mat==1){
     co=(vec3(4.,9.,17.)+vec3(.53,.715,.96)*env+gloss*.82)*sat((y/base.w-.59)*4.+.21);
     if(N.z<-.4&&abs(N.x)<.5)co+=vec3(11.,6.,2.)*smoothstep(.925,1.,sin(y*172.));
    }else{
     float light=ambient*(.49+.35*sun+.12*N.y+.19*sky+.17*horizon)*(.56+.44*sat((y-.12)*2.45));
     vec3 paint=base.rgb*light+vec3(.83,.96,1.13)*env*(.154+fresnel*.245)+gloss*.77;
     if(mat==5&&road.w>.5){
      vec3 t=texture(fascia,uv).rgb*255.;
      float hot=smoothstep(17.,72.,t.r-max(t.g*1.52,t.b*1.29))*(1.-smoothstep(.35,.46,uv.y));
      co=t*(ambient*(.73+sun*.25+max(0.,N.y)*.13)+.08)+gloss*.5+env*.062;
      co+=vec3(61.+118.*brake,35.*brake,13.*brake)*hot*(.3+.65*night+brake);
      float edge=smoothstep(.425,.50,abs(uv.x-.5))*(1.-hot);
      co=mix(co,paint,edge);
     }else co=paint;
    }
    if(state.w>.5&&viewPos.z<14.){
      vec2 st=vec2(localPos.x+localPos.z*.73,y+localPos.z*.31)*83.;
      float seed=fract(sin(dot(floor(st),vec2(43.1,77.3)))*127.15);
      vec2 bead=fract(st)-.5;
      if(seed>.71&&dot(bead,bead)<.043)co+=bead.y>0.?vec3(53.,57.,66.):vec3(-22.);
    }
   }else{
    float k=mat==2?14.+N.y*5.:mat==3?105.+N.y*64.:mat==8?181.:mat==9?66.:mat==13?40.:mat==10?22.:7.;
    co=vec3(1.,1.06,1.19)*k*ambient*(.62+sun*.64);
    if(mat==6||mat==12)co=vec3(155.+100.*brake,9.+50.*brake,19.);
    if(mat==11)co=vec3(255.,174.,22.);
    if(mat==7)co=vec3(197.,216.,238.)+night*50.;
   }
   if(damage.x>.5){
    co*=mix(1.,.68,damage.y);
    co=mix(co,vec3(23.,22.,24.)+co*.185,damage.z);
    if(mat==0||mat==1||mat==5||mat==6||mat==7){
     for(int i=0;i<6;i++){
      if(float(i)>=damage.x)break;
      vec4 hit=scars[i];
      bool side=abs(hit.x)<1.5;
      float f=cuts[i].x,seed=cuts[i].y;
      float dist=(side?localPos.x:localPos.z)*sign(hit.x);
      if(dist<=.04)continue;
      float u=(side?localPos.z:localPos.x)-hit.y;
      float v=localPos.y-hit.z;
      float edge=smoothstep(.035,side?.61:1.14,dist);
      float reach=hit.w+.29*f;
      if(abs(u)>reach+.16||abs(v)>1.45)continue;
      float h=v+.057*u+.005*sin(13.*u+seed*25.)+.002*cos(39.*u);
      float elliptical=sq(u/reach)+sq(v/(.13+f*.47));
      float ragged=.66+.26*sin(31.*u+13.*v)+.12*cos(22.*v+6.*u);
      float bruise=sat(1.05-elliptical)*ragged*edge;
      float scuff=(1.-smoothstep(.58,1.,abs(u)/reach))*(1.-smoothstep(.07,.125+f*.13,abs(h)));
      float band=floor(h*24.+.5);
      float variation=sin(band*132.+seed*23.);
      float groove=abs(h*24.-band+.28*variation+.11*u*variation+.052*sin(67.*u+230.*h));
      scuff*=1.-smoothstep(.51+variation*.23,.74+variation*.26,abs(u+.19*variation)/reach);
      float streak=(1.-smoothstep(.019,.14,groove))*scuff*edge;
      if(mat==1){
       // A fan of tapered cracks in glass above a hard impact.
       vec2 q=vec2(u,v-.49);
       float angle=atan(q.y,q.x)+seed*.9;
       float crack=abs(sin(angle*6.+sin(21.*length(q))*.11+sin(angle*5.)*.61));
       float mask=edge*sat((f-.29)*3.)*sat(1.-length(q)/(.3+f*.74));
       co=mix(co,vec3(187.,206.,215.),mask*(.16+.84*(1.-smoothstep(.018,.10,crack))));
      }else{
       co*=1.-sat((.27+.19*f)*bruise+.18*scuff*edge);
       co=mix(co,vec3(176.,187.,194.),sat(streak*(.75+.25*sin(h*91.))));
       co+=vec3(28.,31.,34.)*bruise*ragged*(1.-smoothstep(.06,.24,groove));
       if(f>.45&&mat==5)co*=1.-.32*edge*sat(1.15-elliptical);
      }
     }
    }
   }
   color=vec4(co/255.,1.);
 }`
 let glPass,glAttempted=false
 function hardware(){
  const layer=surface(512,256)
  const gl=layer.getContext('webgl2',{alpha:true,depth:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'})
  if(!gl||typeof gl.createShader!=='function')return null
  const prog=gl.createProgram()
  function compile(type,src){
   const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
   gl.attachShader(prog,sh);gl.deleteShader(sh)
  }
  compile(gl.VERTEX_SHADER,vertexSource);compile(gl.FRAGMENT_SHADER,fragmentSource);gl.linkProgram(prog)
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
  const loc={}
  for(const n of ['lens','view','body','wheel','state','road','base','damage','scars[0]','cuts[0]'])loc[n]=gl.getUniformLocation(prog,n)
  gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
  const textures=new Map(),objects=new Map()
  function bindTexture(c){
   const t=finish(c),id=t?c.id:-1
   if(textures.has(id)){gl.bindTexture(gl.TEXTURE_2D,textures.get(id));return !!t}
   const texture=gl.createTexture();textures.set(id,texture);gl.bindTexture(gl.TEXTURE_2D,texture)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,t?t.w:1,t?t.h:1,0,gl.RGBA,gl.UNSIGNED_BYTE,t?new Uint8Array(t.data.buffer):new Uint8Array(4))
   gl.generateMipmap(gl.TEXTURE_2D)
   return !!t
  }
  const scars=new Float32Array(24),cuts=new Float32Array(24)
  function bindModel(c,detail,shell){
   const key=2*c.id+Number(detail)+(shell?1000:0)
   if(objects.has(key)){
    const obj=objects.get(key);gl.bindVertexArray(obj.va)
    if(shell&&(obj.last!==shell||obj.revision!==shell.revision)){
     const mesh=collisions.skin(make(c,detail),c,shell)
     gl.bindBuffer(gl.ARRAY_BUFFER,obj.vert)
     gl.bufferData(gl.ARRAY_BUFFER,mesh.v,gl.DYNAMIC_DRAW)
     obj.last=shell;obj.revision=shell.revision
    }
    return obj
   }
   const data=collisions.skin(make(c,detail),c,shell),va=gl.createVertexArray(),vert=gl.createBuffer(),index=gl.createBuffer()
   gl.bindVertexArray(va)
   gl.bindBuffer(gl.ARRAY_BUFFER,vert);gl.bufferData(gl.ARRAY_BUFFER,data.v,gl.STATIC_DRAW)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data.i,gl.STATIC_DRAW)
   for(let i=0;i<3;i++){
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?4:3,gl.FLOAT,false,40,i*12)
   }
   const obj={va,vert,index,rubber:data.rubber,count:data.i.length,last:shell,revision:shell?.revision}
   if(objects.size>=40){
    const [id,old]=objects.entries().next().value
    gl.deleteVertexArray(old.va);gl.deleteBuffer(old.vert);gl.deleteBuffer(old.index);objects.delete(id)
   }
   objects.set(key,obj);return obj
  }
  return (q,batch,x,y,w,h)=>{
   if(gl.isContextLost())return false
   if(w>layer.width)layer.width=Math.ceil(w/256)*256
   if(h>layer.height)layer.height=Math.ceil(h/128)*128
   gl.viewport(0,layer.height-h,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   for(const {c,col,pose:o} of batch){
    const obj=bindModel(c,!!o.details,o.shell),hasMap=bindTexture(c)
    const marks=o.shell?.marks
    gl.uniform4f(loc.damage,marks?.length||0,+!!o.wreck,+!!o.burn,0)
    if(marks){
     for(let i=0;i<marks.length;i++){
      const m=marks[i],k=i*4
      scars[k]=m.face;scars[k+1]=m.along;scars[k+2]=m.y;scars[k+3]=m.span
      cuts[k]=m.force;cuts[k+1]=m.grain
     }
     gl.uniform4fv(loc['scars[0]'],scars);gl.uniform4fv(loc['cuts[0]'],cuts)
    }
    const paint=parseInt(col.slice(1),16),spin=(o.wheelTravel||0)/obj.rubber
    gl.uniform4f(loc.view,o.offset||0,-o.elevation,o.dist,0)
    gl.uniform4f(loc.lens,2*o.scale/w,2*o.scale/h,2*((o.originX??o.x)-x)/w-1,1-2*(o.y-y)/h)
    gl.uniform4f(loc.body,Math.cos(o.heading),Math.sin(o.heading),o.pitch||0,(o.roll||0)*2/c.w)
    gl.uniform4f(loc.wheel,Math.cos(spin),Math.sin(spin),obj.rubber,0)
    gl.uniform4f(loc.base,paint>>16,(paint>>8)&255,paint&255,c.h)
    gl.uniform4f(loc.road,o.lateral||0,(o.positionZ||0)%8192,o.light||0,+hasMap)
    gl.uniform4f(loc.state,+!!o.dark,+!!o.brake,o.blink||0,+(!!wet&&o.positionZ!=null))
    gl.drawElements(gl.TRIANGLES,obj.count,gl.UNSIGNED_SHORT,0)
   }
   q.drawImage(layer,0,0,w,h,x,y,w,h)
   return true
  }
 }
 function render(q,batch,aa=1){
  if(!batch.length)return
  let left=q.canvas.width,right=0,top=q.canvas.height,bottom=0
  for(const {c,pose:o} of batch){
   const sn=Math.sin(o.heading),cs=Math.cos(o.heading)
   for(const x of [-c.w*.5-.235,c.w*.5+.235])for(const z of [-c.l*.51,c.l*.51]){
    const f=o.scale/Math.max(.08,o.dist+z*cs-x*sn)
    const X=(o.originX??o.x)+((o.offset||0)+x*cs+z*sn)*f
    left=Math.min(left,X);right=Math.max(right,X)
    top=Math.min(top,o.y+(o.elevation-c.h-.19)*f);bottom=Math.max(bottom,o.y+(o.elevation+.05)*f)
   }
  }
  left=Math.max(0,Math.floor(left)-2);top=Math.max(0,Math.floor(top)-2)
  right=Math.min(q.canvas.width,Math.ceil(right)+2);bottom=Math.min(q.canvas.height,Math.ceil(bottom)+2)
  if(right<=left||bottom<=top)return
  try{
   if(!glAttempted){glAttempted=true;glPass=hardware()}
   if(glPass&&glPass(q,batch,left,top,right-left,bottom-top))return
  }catch(err){glPass=null;console.warn('Using software vehicle rendering',err)}
  const area=(right-left)*(bottom-top)
  begin(left,top,right-left,bottom-top,Math.min(aa,Math.sqrt((pref.eco?440000:1800000)/area)))
  for(const {c,col,pose} of batch)draw(c,col,pose)
  endPass(q)
 }
 return {render}
})()
function carMesh(q,c,col,pose){
 coachwork.render(q,[{c,col,pose:{details:true,...pose}}],pose.positionZ==null?1.5:1)
}
