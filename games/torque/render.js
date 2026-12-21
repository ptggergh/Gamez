const T=THREE,PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z)
const screen3=document.querySelector('#view')
const renderer=new T.WebGLRenderer({canvas:screen3,antialias:true,alpha:false,powerPreference:'high-performance'})
const camera=new T.PerspectiveCamera(32,1,.025,1300),scene=new T.Scene()
const G=(parent,x=0,y=0,z=0)=>{let g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
const showroom=G(scene),strip=G(scene),cars3=G(scene)
const common=new Map()
function material(color,metalness=.3,roughness=.35,opts={}){
 return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide,...opts})
}
function alloy(color,m=.55,r=.31){
 const key=color+'-'+m+'-'+r
 if(!common.has(key))common.set(key,material(color,m,r))
 return common.get(key)
}
function unlit(color,opts={}){return new T.MeshBasicMaterial({color,side:T.DoubleSide,...opts})}
function mesh(parent,geo,m,x=0,y=0,z=0){
 const q=new T.Mesh(geo,m);parent.add(q);q.position.set(x,y,z);return q
}
function box(parent,m,x,y,z,a,b,c){return mesh(parent,new T.BoxGeometry(a,b,c),m,x,y,z)}
function cyl(parent,m,x,y,z,r,h,axis='y',segs=24,r2=r){
 let q=mesh(parent,new T.CylinderGeometry(r,r2,h,segs),m,x,y,z)
 if(axis==='z')q.rotation.x=PI/2
 if(axis==='x')q.rotation.z=PI/2
 return q
}
function ring(parent,m,x,y,z,r,d,axis='z',n=32){
 let q=mesh(parent,new T.TorusGeometry(r,d,9,n),m,x,y,z)
 if(axis==='x')q.rotation.y=PI/2
 if(axis==='y')q.rotation.x=PI/2
 return q
}
function pipe(p,m,points,r){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),points.length*4,r,8,false),m)
}
function tex(w,h,job){
 let el=document.createElement('canvas');el.width=w;el.height=h
 job(el.getContext('2d'),w,h)
 let map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
function batch(g){
 g.updateWorldMatrix(true,true)
 const map=new Map(),inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{
  if(!o.isMesh)return
  if(!map.has(o.material))map.set(o.material,{p:[],n:[],u:[],i:[]})
  let d=map.get(o.material),n=d.p.length/3,q=o.geometry
  q.applyMatrix4(inv.clone().multiply(o.matrixWorld))
  for(let v of q.attributes.position.array)d.p.push(v)
  for(let v of q.attributes.normal.array)d.n.push(v)
  for(let v of q.attributes.uv.array)d.u.push(v)
  if(q.index)for(let i of q.index.array)d.i.push(n+i)
  else for(let i=n;i<d.p.length/3;i++)d.i.push(i)
  q.dispose()
 })
 g.clear()
 for(let [m,d] of map){
  let q=new T.BufferGeometry()
  for(let [attr,a,l] of [['position',d.p,3],['normal',d.n,3],['uv',d.u,2]])q.setAttribute(attr,new T.Float32BufferAttribute(a,l))
  q.setIndex(d.i);mesh(g,q,m)
 }
 return g
}
const black=alloy(0x0c1016,.22,.46),matte=alloy(0x16191e,.07,.7),steel=alloy(0x86919d,.79,.26),chrome=alloy(0xe6edf0,.87,.16),iron=alloy(0x363e48,.69,.27),red=alloy(0xc32113,.46,.26),gold=alloy(0xd29743,.78,.27),copper=alloy(0xc37643,.75,.29),white=unlit(0xf1fbff),orange=unlit(0xff4722),brake=unlit(0xff1410),ink=unlit(0x06070a)
const env=tex(1024,512,(g,w,h)=>{
 let grad=g.createLinearGradient(0,0,0,h)
 for(let [n,k] of [[0,'#464959'],[.18,'#717e8d'],[.35,'#b3c3d7'],[.42,'#8292a7'],[.48,'#19202b'],[.51,'#11151b'],[.58,'#4b5262'],[.78,'#333740'],[1,'#11131a']])grad.addColorStop(n,k)
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 for(let i=0;i<12;i++){
  g.fillStyle='#252936';g.fillRect(i*88,70,16,165)
  g.fillStyle='#fcfcff';g.fillRect(i*88+20,112,60,66)
  g.fillStyle='#14151b';g.fillRect(i*88+18,179,62,26)
  g.fillStyle=i%3?'#f4faff':'#ff4b23';g.fillRect(i*88+14,218,71,11)
 }
 g.fillStyle='#ffffff';g.fillRect(0,66,1024,12);g.fillRect(0,89,1024,4)
})
env.mapping=T.EquirectangularReflectionMapping
scene.environment=env
const ambient=new T.HemisphereLight(0xe4efff,0x89818d,1.08);scene.add(ambient)
function sun(x,y,z,col,intensity){let d=new T.DirectionalLight(col,intensity);d.position.set(x,y,z);scene.add(d);return d}
sun(-4,8,3,0xe2edff,2.5);sun(5,3,-4,0xffffff,2.3);sun(-4,1,-5,0xff7037,.37)
const soft=tex(256,256,g=>{
 let d=g.createRadialGradient(128,128,0,128,128,128)
 for(let [k,c] of [[0,'#fff'],[.17,'#ffffff8e'],[.39,'#ffffff38'],[1,'#ffffff00']])d.addColorStop(k,c)
 g.fillStyle=d;g.fillRect(0,0,256,256)
})
function glow(parent,x,y,z,color,w,h,opacity=.5){
 let q=new T.Sprite(new T.SpriteMaterial({map:soft,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity}))
 q.position.set(x,y,z);q.scale.set(w,h,1);parent.add(q);return q
}
const contact=tex(512,512,(g,w,h)=>{
 g.fillStyle='#000';g.filter='blur(22px)'
 g.fillRect(64,62,386,393);g.fillRect(111,89,290,334)
})
const contactMat=unlit(0x000000,{map:contact,transparent:true,opacity:.96,depthWrite:false})
function pad(parent,m,x,y,z,w,h){
 let p=mesh(parent,new T.PlaneGeometry(w,h),m,x,y,z);p.rotation.x=-PI/2;return p
}
const maps=['panels.webp','trim0.webp','trim1.webp','trim2.webp','trim3.webp'].map(src=>{
 let img=new Image();img.src=src;return img
})
function tailPaint(c,t){
 let img=maps[c.atlas],map=new T.Texture()
 function assign(){
  const [u,v]=uvGrid[c.atlas],i=c.panel%(u.length-1),j=Math.floor(c.panel/(u.length-1))
  const w=u[i+1]-u[i]-9,h=v[j+1]-v[j]-8,el=document.createElement('canvas')
  el.width=w;el.height=h
  let g=el.getContext('2d')
  g.translate(w,0);g.scale(-1,1)
  g.drawImage(img,u[i]+5,v[j]+4,w,h,0,0,w,h)
  // The paint layer leaves the lamp lenses, glass and exhaust trim intact.
  if(t.paint&&t.paint!==c.color){
   let pixels=g.getImageData(0,0,w,h),arr=pixels.data
   const col=[1,3,5].map(j=>parseInt(t.paint.slice(j,j+2),16))
   let sum=0,num=0
   for(let j=0;j<arr.length;j+=4){
    if(j/4<w*h*.69&&arr[j+1]>25){sum+=Math.max(arr[j],arr[j+1],arr[j+2]);num++}
   }
   const pivot=Math.max(58,sum/Math.max(1,num))
   for(let j=0;j<arr.length;j+=4){
    const r=arr[j],b=arr[j+2],v=arr[j+1],y=j/4/w/h,x=(j/4%w)/w
    if((y<.375&&r>v*1.48&&r>b*1.24&&x>.035&&Math.abs(.5-x)>.205)||y>.816||(y<.114&&Math.abs(.5-x)<.083))continue
    const light=Math.max(r,b,v),sat=light-Math.min(r,b,v),amount=clamp((light-15)/47)*clamp((.82-y)*12)*clamp((246-Math.min(r,v,b))/60)
    for(let n=0;n<3;n++){
     const shaded=col[n]*(light/pivot)*.75+Math.max(0,light-pivot)*.42
     arr[j+n]=mix(arr[j+n],shaded,amount*.943)
    }
   }
   g.putImageData(pixels,0,0)
  }
  map.image=el;map.flipY=false;map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4;map.needsUpdate=true;dirty=true
 }
 if(img.naturalWidth)assign();else img.addEventListener('load',assign,{once:true})
 map.userData.owned=true
 return material(0xffffff,.26,.49,{map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.31})
}
function wheels(parent,c,t,axles,rubber){
 let res=[],w=c.w*.5,r=rubber,a=t.tyre,ww=.216+(c.hp>440?.05:.01)+.025*a,rim=r*([.693,.578,.768,.861][t.wheelsize]-.032*a)
 let finish=t.rim===2?iron:t.rim===1||c.make==='Subaru'?gold:chrome
 const rubberMat=alloy(0x121318,.09,.67),side=alloy(0x21232a,.05,.63)
 if(t.rimColor)finish=material(t.rimColor,.57,.23)
 const caliper=material(t.caliper,.42,.256)
 for(let z of axles)for(let k of [-1,1]){
  let x=k*(w-.021+.009*a+t.track*.001),q=G(parent,x,r,z)
  if(k<0)q.rotation.y=PI
  cyl(q,rubberMat,-ww/2,0,0,r*.977,ww-.02,'x',48)
  for(let e of [-ww+.012,-.015])ring(q,rubberMat,e,0,0,r*.914,r*.083,'x',48)
  for(let s of [.967,.79,.735])ring(q,side,.003,0,0,s*r,.002,'x',48)
  for(let i=0;i<3-a;i++)ring(q,black,-ww*((i+1)/(4-a)),0,0,r*.967,.004,'x',48)
  cyl(q,ink,.004,0,0,rim,.011,'x',48)
  cyl(q,t.brakeKit===2?iron:steel,.013,0,0,rim*(.777+.059*t.brakeKit),.012,'x',36)
  for(let j=0;j<3;j++)ring(q,iron,.021,0,0,rim*(.48+.128*j),.0027,'x',48)
  box(q,caliper,.026,0,rim*.62,.028,rim*(.84+t.brakeKit*.165),.067+t.brakeKit*.019)
  ring(q,finish,.028,0,0,rim,.011,'x',48);ring(q,chrome,.018,0,0,rim*1.038,.003,'x',48)
  const n=t.rim===2?5:t.rim===1?12:c.id%2?6:10
  for(let i=0;i<n;i++){
   let l=G(q);l.rotation.x=i*TAU/n
   for(let j of n===5||t.rim===1?[-1,1]:[1]){
    let m=box(l,finish,.041,rim*.537,j*.011,.025,rim*.94,n>9?.019:.028)
    m.rotation.x=j*.165;m.rotation.z=.067
   }
  }
  cyl(q,finish,.048,0,0,rim*.245,.04,'x',24);cyl(q,black,.071,0,0,rim*.128,.01,'x')
  for(let i=0;i<5;i++)cyl(q,chrome,.07,Math.sin(i*1.257)*rim*.187,Math.cos(i*1.257)*rim*.187,.007,.013,'x',7)
  if(t.tyre>=2)for(let j=0;j<2;j++)for(let i=0;i<12;i++){
   let l=G(q);l.rotation.x=PI*j+i*.062
   box(l,white,.012,r*.852,0,.003,.022,.012)
  }
  batch(q);res.push(q)
  pad(parent,contactMat,x-k*ww/2,.011,z,ww*1.9,.58)
  cyl(parent,t.susp?red:iron,x-k*ww,.48,z,.042,.47)
 }
 return res
}
function vehicle(parent,c,t,full=true){
 const p=G(parent)
 let col=t.paint||c.color
 const paint=material(col,[.57,.24,.77,.925][t.finish],[.205,.65,.24,.104][t.finish],{envMapIntensity:[1.26,.86,1.79,1.94][t.finish]})
 const glass=material([0x080f19,0x362021,0x183f5c,0x040406][t.tin],.29,.203,{envMapIntensity:[.289,.38,.595,.071][t.tin]})
 const lightColor=[0xecfaff,0x32d0ff,0xff9621,0xc479ff,0xb7ff27][t.lights]
 const paints=[paint,glass,matte,steel,black,tailPaint(c,t),brake,unlit(lightColor),chrome,iron,alloy(0x202229),orange,red,ink,alloy(0x171d23,.61,.23),material(t.accent,.36,.22)]
 const body=bodyShell(c,t,paints),{root,hood,axles,rubber,belt,hinge,endH}=body
 p.add(root);root.position.y=-.013*t.susp+t.ride*.001
 const rims=wheels(p,c,t,axles,rubber)
 const l=c.l/2,hw=c.w/2
 const shadow=pad(p,contactMat,0,.006,0,c.w*1.48,c.l*1.32)
 shadow.renderOrder=1
 if(t.glow){
  const a=unlit(t.neon,{map:soft,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.84})
  for(let k of [-1,1]){
   const lateral=pad(p,a,k*(hw+.028),.022,0,1.32,c.l*.97)
   const axial=pad(p,a,0,.023,l*k,c.w*1.55,1.24)
   lateral.renderOrder=axial.renderOrder=4
   box(root,unlit(t.neon),k*hw,.077,0,.039,.012,c.wb-.721)
  }
 }
 const effects=G(root)
 for(let k of [-1,1]){
  glow(effects,k*hw*.69,belt-.246,l-.002,lightColor,.85,.35,t.lights?.98:.44)
  glow(effects,k*hw*.69,belt-.246,l+.006,lightColor,1.8,.084,t.lights?.67:.28)
  glow(effects,k*hw*.72,belt-.181,-l-.03,0xff1808,1.05,.33,.4)
  let x=k*hw*.67,r=.048+t.exhaust*.012
  for(let j=0;j<(t.exhaust>=2?1:2);j++){
   const tx=x+.121*j*k
   cyl(root,t.exhaust===2?alloy(0x514f95):chrome,tx,.179,-l+.041,r,.242,'z',24)
   cyl(root,ink,tx,.179,-l-.082,r*.87,.004,'z')
  }
  box(root,black,k*(hw-.027),.117,0,.085,.063,c.wb-.62)
  if(t.diet===3)box(root,iron,k*hw,.132,0,.06,.072,c.wb-.62)
 }
 if(t.inter>0){
  box(root,steel,0,.264,l+.017,.77,.128,.035)
  for(let i=0;i<7;i++)box(root,iron,0,.207+i*.018,l+.038,.754,.008,.012)
 }
 let plate=panel(root,sign(plateText(t.plate),'#ffb88e','#0b0c11'),0,belt-.264,-l+.001,.458,.153)
 plate.rotation.y=PI
 if(c.make==='Subaru'&&c.model!=='BRZ tS'){
  let mark=mesh(root,new T.SphereGeometry(.062,20,12),alloy(0x05276b),0,.604,l+.042)
  mark.scale.set(1,.47,.22)
  for(let [x,y] of [[-.025,0],[.01,.012],[.022,-.009],[.038,.004]])box(root,white,x,.604+y,l+.056,x<0?.032:.012,.005,.004)
 }
 let motor
 if(full){
  const bay=G(root,0,belt-.34,(hinge+endH)*.5)
  box(bay,black,0,-.149,0,hw*1.68,.064,Math.abs(hinge-endH))
  for(let k of [-1,1]){
   box(bay,black,k*.536,.023,0,.158,.41,Math.abs(hinge-endH)*.975)
   cyl(bay,iron,k*.526,.239,-.197,.082,.05)
   cyl(bay,chrome,k*.526,.272,-.197,.044,.018)
   box(bay,black,k*.536,.25,.198,.149,.076,.182)
   box(bay,red,k*.536,.294,.236,.056,.028,.054)
  }
  box(bay,black,0,.035,(c.rear?1:-1)*Math.abs(hinge-endH)*.48,hw*1.59,.52,.054)
  motor=engine(bay,c,t,false)
  motor.scale.setScalar(Math.min(.985,Math.abs(hinge-endH)*1.09))
  if(c.rear)motor.rotation.y=PI
 }
 return {p,body,rims,motor,c,root,rubber,hood,paint}
}
function dispose(g){
 const mats=new Set(common.values())
 g.traverse(o=>{
  if(o.isMesh)o.geometry.dispose()
  if(o.material&&!mats.has(o.material)&&![white,orange,brake,ink,contactMat].includes(o.material)){
   if(o.material.map?.userData.owned)o.material.map.dispose()
   o.material.dispose()
  }
 })
 g.removeFromParent()
}
