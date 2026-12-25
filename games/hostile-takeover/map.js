import {btn,icon,options,num,money,esc} from './ui.js'
import {propertyCost} from './economy.js'
import {projects,development} from './development.js'
import {select,table} from './ui.js'
const pattern=[5,2,1,10,11,6, 3,15,0,7,8,16, 17,4,9,14,12,13]
const limit=(v,a,b)=>Math.max(a,Math.min(v,b))
const cache=new Map()
let city=0, selected=0, overlay='Ownership', zoom=1, pan=[0,0],centered=false,observer,frame
export function resetMap(){city=0;selected=0;zoom=1;pan=[0,0];centered=false;cache.clear()}
export function focusLot(s,id){selected=id;city=s.districts[s.lots[id].district].city;zoom=3;centered=true}
export function districtInfo(s,id){
 const d=s.districts[id]
 return `<div class="stack"><div class="row between"><b>${esc(d.name)}</b><span class="muted">${esc(d.type)}</span></div>
 <div class="grid2 small"><div>${num(d.population)} residents</div><div>${money(d.income)} income</div><div>Demand ${d.demand.toFixed(2)}×</div><div>Infrastructure ${d.infrastructure}%</div></div>
 ${btn('population','Household data',id,'tiny')}</div>`
}
export function lotInfo(s,a,id){
 const l=s.lots[id], b=s.businesses.find(b=>b.id===l.business), mine=l.owner===a
 const price=(type,label)=>btn('property',label+' · '+money(propertyCost(l,type)),l.id,'','data-type="'+type+'"')
 return `<div class="stack">
 <div><div class="label">${esc(l.zone)} · ${l.development?esc(l.development):l.built?'Built':'Land'}</div><h2>${esc(l.name)}</h2></div>
 ${b?`<div class="notice"><b>${esc(b.name)}</b><p>${esc(s.companies[b.owner].name)}</p>${b.owner===a?btn('detail','Manage',b.id,'tiny'):''}</div>`:''}
 <div class="grid2"><div><div class="label">Price</div>${money(l.price)}</div><div><div class="label">Daily rent</div>${money(l.rent)}</div></div>
 ${[['Owner',l.owner==null?'Unowned':esc(s.companies[l.owner].name)],['Floor / land',l.size+' / '+l.land+' m²'],['Condition',l.built?l.condition+'%':'Vacant'],['Traffic',l.traffic.toFixed(2)+'×'],['Daily tax',money(l.tax)]].map(([k,v])=>`<div class="between small"><span class="muted">${k}</span><b>${v}</b></div>`).join('')}
 ${!b&&l.built&&(mine||l.owner==null||l.listed)?btn('open-at',mine?'Start business':'Lease & start business',id,'primary'):''}
 ${l.owner==null?btn('property','Buy · '+money(l.price),id,'','data-type="BUY_LOT"'):mine?`${!l.built?price('BUILD','Construct'):l.condition<100?price('RENOVATE','Renovate'):''}
 ${l.built&&!b?btn('property',l.listed?'Remove rental listing':'List for rent',id,'','data-type="TOGGLE_RENT"'):''}
 ${!b&&!l.listed&&!l.development?btn('development','Develop property',id):''}
 ${price('SELL_LOT','Sell')}`:''}
 <hr>${districtInfo(s,l.district)}</div>`
}
export function mapView({state:s,actor:a}){
 const districts=s.districts.filter(d=>d.city===city)
 return `<div class="row between"><div class="row"><select aria-label="City" id="city">${options(s.cities.map((n,i)=>[i,n]),city)}</select><select aria-label="District" id="district">${options(districts.map(d=>[d.id,d.name]),s.lots[selected].district)}</select>
 <select aria-label="Map overlay" id="overlay">${options(['Ownership','Traffic','Income','Rent','Demand','Condition'],overlay)}</select></div><span class="muted small">Drag to pan · Scroll to zoom · Arrow keys select a lot</span></div>
 <div class="maprow"><div class="mapview"><canvas id="map" tabindex="0" aria-label="City properties. Use arrows to select and plus or minus to zoom."></canvas><div class="mapkey"></div><div class="zoomers">${btn('zoom',icon('minus'),-1,'','aria-label="Zoom out"')}${btn('zoom','Fit',0)}${btn('zoom',icon('plus'),1,'','aria-label="Zoom in"')}</div></div>
 <div class="panel stack" id="inspection">${lotInfo(s,a,selected)}</div></div>`
}
// Each district is a bounded tile. Roads, buildings and parks are rasterized once per detail level.
function tile(s,d,n,detail){
 const lots=s.lots.slice(d*n*n,(d+1)*n*n), key=d+'-'+detail+'-'+lots.map(l=>+l.built).join('')
 if(cache.has(key))return cache.get(key)
 const c=document.createElement('canvas'),m=n*detail;c.width=c.height=m
 const g=c.getContext('2d'),k=d%18
 g.scale(detail,detail)
 const rect=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)}
 rect(0,0,n,n,'#1c2b33')
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const l=lots[j*n+i],r=((l.id*1879+l.size*43)%391)/391
  const u=i+.08+(i%4?0:.09),v=j+.08+(j%4?0:.09)
  const rural=k===5||k===6,industrial=[4,12,13,17].includes(k)
  const base=rural?'#33564c':industrial?'#394751':[1,2,3,15].includes(k)?'#365952':'#334953'
  rect(u-.05,v-.05,.91,.91,base)
  if(!l.built||rural&&r>.48){
   rect(u,v,.8,.8,r>.55?'#477156':'#376454')
   if(detail>8)for(let t=0;t<4;t++)rect(u+.16*t,v+.08,.055,.63,'#628160')
   if(!l.built)continue
  }
  const height=(k===0?.65:k===10||k===7?.34:.11)*r+.04
  const w=rural?.32:industrial?.75:.44+.24*r,h=industrial?.62:.38+.21*(1-r)
  const x=u+.06,y=v+.2
  rect(x+.085,y+.04,w+.02,h+.06,'#12232eb0')
  rect(x,y-height,w,h+height,industrial?'#4a565b':'#364f5c')
  const palette=industrial?['#80867c','#947664','#697e86']:[1,2,3,15].includes(k)?['#b6856a','#7a8c91','#c4a683','#a49082']:[0,10].includes(k)?['#9cbac2','#73a2b8','#a1b9bc','#587b89']:['#637f88','#789099','#5a7884','#879795','#537181']
  rect(x,y-height,w,h,palette[l.size%palette.length])
  if(detail>8){
   rect(x,y-height,w,.048,'#a8bbba')
   rect(x+.075,y-height+.09,w*.34,h*.31,'#425e69')
   if(height>.15)for(let z=0;z<height-.07;z+=.11)rect(x+.045,y-height+h+.03+z,w*.79,.033,r>.73?'#ffce84':'#7396a2')
   if(!industrial&&r>.3){g.fillStyle='#438164';g.beginPath();g.arc(u+.714,v+.6,.106,0,7);g.fill()}
   if([1,2,3,15].includes(k)){
    rect(x,y-height+h/2,w,h/2,'#563f4055')
    rect(x,y-height+h/2,w,.042,'#d8ba92')
    for(let t=0;t<3;t++){
     g.fillStyle=['#205843','#31745c','#609254'][t]
     g.beginPath();g.arc(u+.14+t*.21,v+.7,.116,0,7);g.fill()
    }
   }
   if(industrial)for(let t=0;t<4;t++)rect(x+.08+t*.16,y-height+.05,.04,h-.1,'#3e4a5388')
   if(k===12&&r>.31)for(let t=0;t<3;t++)rect(x+.03,y-height+.13+t*.16,w-.05,.136,['#be7657','#d3ab57','#457a90'][(t+i)%3])
   if(r>.83)rect(i+.19,j-.017,.18,.074,r>.92?'#ffbf73':'#7ecedb')
  }
 }
 if(cache.size>45)cache.delete(cache.keys().next().value)
 cache.set(key,c);return c
}
export function unmount(){observer?.disconnect();cancelAnimationFrame(frame)}
export function mount(ctx){
 unmount()
 const {state:s,actor:a}=ctx,canvas=document.querySelector('#map'),g=canvas.getContext('2d'),n=s.options.size,N=n*n
 const districts=pattern.map((k,i)=>({d:city*18+k,x:i%6*(n+.6)+(i%6>=3?3.1:0),y:Math.floor(i/6)*(n+.6)}))
 const width=n*6+6.1,height=n*3+1.2
 let W,H,unit,scale,drag,hover=-1,slow=false
 const businesses=new Map(s.businesses.map(b=>[b.lot,b.owner]))
 const pos=id=>{const block=districts.find(t=>t.d===Math.floor(id/N));return [block.x+id%n+.5,block.y+Math.floor(id%N/n)+.5]}
 const world=(x,y)=>{const u=(x-W/2)/scale,v=(y-H/2)/scale;return [(u+.215*v)/1.0172+pan[0],(v-.08*u)/1.0172+pan[1]]}
 const screen=(x,y)=>[W/2+scale*((x-pan[0])-.215*(y-pan[1])),H/2+scale*(y-pan[1]+.08*(x-pan[0]))]
 function draw(){
  const start=performance.now()
  const ratio=canvas.width/W;scale=unit*zoom
  g.setTransform(ratio,0,0,ratio,0,0)
  const water=g.createLinearGradient(0,0,0,H)
  water.addColorStop(0,'#153b47');water.addColorStop(1,'#0e2837')
  g.fillStyle=water;g.fillRect(0,0,W,H)
  g.save();g.translate(W/2,H/2);g.scale(scale,scale);g.transform(1,.08,-.215,1,0,0);g.translate(-pan[0],-pan[1])
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  if(!ctx.lite&&!slow)for(let j=0;j<180;j++)rect((j*43.1)%(width+30)-12,(j*11.73)%(height+30)-15,.34+j%5*.16,.061,'#83c7d526')
  for(let i=0;i<2;i++){
   const x=i*(width/2+1.55)
   rect(x-.9,-.9,width/2+.25,height+1.8,'#36707d')
   rect(x-.63,-.63,width/2-.29,height+1.26,'#56747a');rect(x-.46,-.46,width/2-.63,height+.92,'#20313b')
   if(!ctx.lite)for(let t=0;t<3;t++)for(let j=0;j<16;j++){
    rect(x+(n+.6)*(t+1)-.32,(j+.5)*height/16,.047,.56,'#e3c28298')
    rect(x+(j+.5)*(width/2-2)/16,(n+.6)*(t+1)-.32,.58,.047,'#e3c28298')
   }
  }
  // Quays on the south coast, freighters in the channel and the northern airfield.
  for(let i=0;i<9;i++){
   const x=width/2+1.7+n+i*n*.225, y=height+.45
   rect(x,y,.97,1.45+i%3*.7,'#425867')
   for(let j=0;j<4;j++)rect(x+.08,y+.15+j*.31,.76,.24,['#956f56','#b8945d','#4e8797'][(j+i)%3])
   if(i%2)rect(x+1.2,y+1,.41,1.3,'#b1bbba')
  }
  for(const [x,y] of [[-.6,n*.4],[.33,n*1.67],[-.4,2.27*n]]){
   rect(width/2+x,y,.44,1.62,'#bfd5d1')
   rect(width/2+x+.055,y+.34,.33,1.05,'#b5664d')
  }
  const airport=width/2+n+1.4
  rect(airport,-2.8,n+1,2.42,'#3c6254')
  rect(airport+.3,-2.4,n+.4,1.02,'#283b46')
  for(let j=0;j<n;j++)rect(airport+.6+j,-1.94,.46,.081,'#f6e6bd')
  for(let j=0;j<4;j++){const y=j*(n+.6)-.3;rect(width/2-2.1,y-.22,4.2,.44,'#80949b');rect(width/2-2.1,y-.14,4.2,.28,'#374656')}
  for(const {x,y,d} of districts){
   const [cx,cy]=screen(x+n/2,y+n/2)
   if(cx< -n*scale*.65||cy< -n*scale*.65||cx>W+n*scale*.65||cy>H+n*scale*.65)continue
   const detail=scale<12||ctx.lite||slow?16:32
   g.drawImage(tile(s,d,n,detail),x,y,n,n)
   const district=s.districts[d]
   for(let j=0;j<N;j++){
    const l=s.lots[d*N+j],bx=x+j%n,by=y+Math.floor(j/n),owner=businesses.get(l.id)??l.owner
    if(overlay!=='Ownership'){
     const strength=limit(({Traffic:l.traffic/2,Income:district.income/120000,Rent:l.rent/85,Demand:district.demand-.45,Condition:l.condition/100})[overlay],0,1)
     rect(bx+.04,by+.04,.96,.96,'hsla('+(212-178*strength)+',82%,52%,.65)')
    }
    if(owner!=null){rect(bx,by,1,1,owner===a?'#52efad':'#ffab68');if(scale>=16)rect(bx+.2,by+.2,.6,.6,owner===a?'#177a59':'#9c5833')}
    if(l.id===selected||l.id===hover){g.lineWidth=2/scale;g.strokeStyle='#fff';g.strokeRect(bx,by,1,1)}
   }
  }
  g.restore()
  g.textAlign='center';g.textBaseline='middle';g.font='600 '+(scale>12?13:11)+'px Segoe UI, sans-serif'
  function label(t,x,y,color='#e3edf2'){
    const w=g.measureText(t).width+13
    g.fillStyle='#07151fe8';g.beginPath();g.roundRect(x-w/2,y-10,w,21,4);g.fill();g.fillStyle=color;g.fillText(t,x,y)
  }
  for(const {x,y,d} of districts){
    const [u,v]=screen(x+n/2,y+n/2),txt=s.districts[d].name
    if(zoom<2.35&&g.measureText(txt).width+11<n*scale)label(txt,u,v,d===s.lots[selected].district?'#79efc4':undefined)
  }
  if(zoom>=2.35||unit*n<68){const [x,y]=screen(...pos(selected));label(s.lots[selected].name,x,y-14-scale/2,'#90f7cc')}
  if(performance.now()-start>40&&drag)slow=true
 }
 const request=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
 function resize(){
   const ratio=ctx.lite?1:Math.min(devicePixelRatio,1.6)
   W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*ratio;canvas.height=H*ratio;unit=Math.min(W/(width+.215*height+3),H/(height+.08*width+3))
   if(zoom===1)pan=[width/2,height/2]
   if(centered){pan=pos(selected);centered=false}
   request()
 }
 function zoomTo(next,x=W/2,y=H/2){
  const before=world(x,y);zoom=limit(next,1,12);scale=unit*zoom;const after=world(x,y)
  pan=zoom===1?[width/2,height/2]:pan.map((p,i)=>p+before[i]-after[i]);request()
 }
 function inspect(id,focus=false){
  selected=id;document.querySelector('#inspection').innerHTML=lotInfo(s,a,id)
  document.querySelector('#district').value=s.lots[id].district
  if(focus){zoom=Math.max(3,zoom);pan=pos(id)}
  request()
 }
 function getId(e){
   const [u,v]=world(e.offsetX,e.offsetY)
   const row=districts.find(({x,y})=>u>=x&&u<x+n&&v>=y&&v<y+n)
   return row?row.d*N+Math.floor(v-row.y)*n+Math.floor(u-row.x):-1
 }
 canvas.onwheel=e=>{e.preventDefault();zoomTo(zoom*Math.exp(-limit(e.deltaY,-100,100)*.0038),e.offsetX,e.offsetY)}
 canvas.onpointerdown=e=>{drag={x:e.offsetX,y:e.offsetY,pan:[...pan]};canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
   if(drag){
     const dx=(drag.x-e.offsetX)/scale,dy=(drag.y-e.offsetY)/scale
     pan=[limit(drag.pan[0]+dx+.215*dy,0,width),limit(drag.pan[1]+dy-.08*dx,0,height)]
     request()
   }else{const id=getId(e);if(id!==hover){hover=id;request()}}
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.offsetX-drag.x,e.offsetY-drag.y)<5){const id=getId(e);if(id>=0)inspect(id,zoom<2)}drag=null}
 canvas.onkeydown=e=>{
  const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:n,ArrowUp:-n}[e.key]
  if(step){e.preventDefault();inspect(limit(selected+step,city*18*N,(city+1)*18*N-1),true)}
  if(['+','=','-'].includes(e.key))zoomTo(zoom*(e.key==='-'?.67:1.5))
 }
 document.querySelectorAll('[data-act="zoom"]').forEach(el=>el.onclick=()=>zoomTo(+el.dataset.id?zoom*1.6**Number(el.dataset.id):1))
 document.querySelector('#city').onchange=e=>{city=+e.target.value;selected=city*18*N;zoom=1;ctx.render()}
 document.querySelector('#district').onchange=e=>inspect(+e.target.value*N+Math.floor(n/2)*(n+1),true)
 const key=()=>document.querySelector('.mapkey').innerHTML=overlay==='Ownership'?'<i></i><span>You</span><i style="background:#ffab68"></i>Rivals':'Low <i style="background:linear-gradient(90deg,#2184ed,#2ddd8a,#ffb73a);width:75px"></i> High'
 document.querySelector('#overlay').onchange=e=>{overlay=e.target.value;key();request()}
 key();resize();observer=new ResizeObserver(resize);observer.observe(canvas.parentNode)
}

export function projectPlanner({state:s,actor,modal},lot){
 const d=s.districts[s.lots[lot].district]
 modal('Develop '+d.name,`<form class="stack" id="project" data-act="do-development" data-id="${lot}" data-district="${d.id}">
 <p>Build on one property or combine nearby lots. Each phase uses vacant sites you own in this district, starting at ${esc(s.lots[lot].name)}. Remove rental listings first.</p>
 <div class="grid2">${select('Development','plan',projects.map((p,i)=>[i,p.name]),0)}${select('Properties in phase','extent',[1,3,6,12],1)}</div>
 <section id="sites" class="stack"></section><button class="primary"></button></form>`)
 const form=document.querySelector('#project')
 function refresh(){
   const n=+form.elements.extent.value
   const q=development(s,actor,lot,+form.elements.plan.value,n)
   const enough=q.upgrades.length===n,button=form.querySelector('button')
   form.dataset.amount=q.amount;button.disabled=!enough
   form.querySelector('#sites').innerHTML=`<p>${q.plan.benefit} Redeveloped sites may be rented, sold or used for new locations. Projects cannot be repeated on the same site.</p>
   ${table(['Address','New area','Daily rent','Build cost'],q.upgrades.map(u=>[esc(u.built.name),num(u.built.size)+' m²',money(u.built.rent),money(u.amount)]))}
   <p class="notice">${enough?'Projected '+num(q.residents)+' new residents. Full occupancy would bring '+money(q.rent)+' per day before property taxes.':'Only '+q.upgrades.length+' eligible properties. Buy more sites or reduce the phase size.'}</p>`
   button.textContent=enough?'Build now · '+money(q.amount):'More properties needed'
 }
 form.onchange=refresh;refresh()
}
