// Assemblies use one drawing function for the installed engine, bench, and exploded view.
function engine(parent,c,t,explode,selected=''){
 let model=G(parent),groups={}, moving=[]
 let gap=explode?1:0,key=''
 const part=(id,x=0,y=0,z=0)=>{
  key=id
  if(!groups[id]){
   groups[id]=G(model,x*gap,y*gap,z*gap);groups[id].name=id
  }
  return groups[id]
 }
 const hi=alloy(0xff5a13,.42,.25)
 const mat=(d=iron)=>[d,steel,copper,red,gold][t[key]||0]
 const type=c.layout[0],banks=type==='I'?1:type==='W'?4:2,n=c.cyl/banks
 const angle=type==='F'?1.48:type==='V'?.68:type==='W'?.42:0,step=.62/Math.max(4,n),front=n*step*.5
 const xs=type==='W'?[-.21,-.072,.072,.21]:type==='I'?[0]:[-.07,.07]
 const width=type==='I'?.249:type==='W'?.62:.376
 let q=part('block')
 box(q,mat(),0,0,0,width,.197,front*2+.048)
 for(let j=0;j<n;j++)box(q,mat(),0,.014,(j-(n-1)*.5)*step,width+.018,.19,.019)
 box(q,black,0,-.119,0,width*.85,.051,front*2)
 for(let l=0;l<t.block;l++)for(let k of [-1,1])box(q,mat(),k*(width/2+.012),-.064+.044*l,0,.018,.021,front*2+.024)
 q=part('crank',0,-.27,0)
 cyl(q,mat(steel),0,-.033,0,.036,front*2+.26,'z')
 for(let i=0;i<n;i++)cyl(q,mat(),0,-.041,(i-(n-1)*.5)*step,.072,.037,'z',14)
 for(let i of [1,.79,.54].concat([.42,.32,.26].slice(0,t.crank)))cyl(q,mat(),0,-.03,front+.102-i*.025,.103*i,.036,'z')
 for(let b=0;b<banks;b++){
  let a=banks===1?0:b<banks/2?angle:-angle,k=Math.sign(-a)||1,x=xs[b],cx=Math.sin(-a)
  function bank(id,dx,dy,dz){
   let g=G(part(id),x+dx*gap,.041+dy*gap,dz*gap)
   g.rotation.z=a;return g
  }
  let h=bank('head',cx*.39,.34,0)
  box(h,mat(steel),0,.165,0,.201,.089,front*2+.018)
  for(let i=0;i<4;i++)box(h,mat(),0,.154+i*.014,0,.215,.005,front*2+.025)
  box(h,mat(black),0,.239,0,.18,.066+t.head*.007,front*2+.016)
  for(let k of [-1,1]){
   box(h,mat(),k*.063,.278,0,.018,.019,front*2-.012)
   for(let j of [-1,1])cyl(h,chrome,k*.066,.286,j*(front-.021),.009,.009,'y',6)
  }
  let ga=bank('gasket',cx*.28,.278,0);box(ga,mat(copper),0,.115,0,.202,.012+t.gasket*.006,front*2+.017)
  let ca=bank('cams',cx*.53,.528,0)
  for(let j of [-1,1]){
   cyl(ca,mat(chrome),.047*j,.205,0,.016,front*2+.085,'z')
   cyl(ca,mat(),.047*j,.205,front+.052,.047,.023,'z',24)
   cyl(ca,chrome,.047*j,.205,front+.066,.014,.011,'z',6)
   for(let i=0;i<n;i++)cyl(ca,mat(),.047*j,.214,(i-(n-1)*.5)*step,.021+t.cams*.004,.024,'z')
  }
  for(let j=0;j<n;j++){
   let z=(j-(n-1)*.5)*step
   let g=bank('rods',cx*.083,.009,0)
   box(g,mat(steel),0,.019,z,.026+t.rods*.006,.17,.022+t.rods*.003)
   ring(g,mat(),0,-.061,z,.026,.009)
   let piston=bank('pistons',cx*.165,.157,0)
   let r=step*(.34+t.pistons*.013)
   cyl(piston,mat(chrome),0,.084,z,r,.058,'y')
   ring(piston,iron,0,.097,z,r,.004,'y',16)
   ring(piston,iron,0,.08,z,r,.003,'y',16)
   let sp=bank('springs',cx*.473,.438,0)
   for(let i=0;i<4+t.springs;i++)ring(sp,mat(steel),.021,.206+.011*i,z,.015+t.springs*.001,.004,'y',12)
   let inj=bank('inject',cx*.43,.36,.245)
   cyl(inj,mat(red),-.094*k,.23,z,.014+.002*t.inject,.089,'y',12)
   cyl(inj,black,-.094*k,.276,z,.019,.023,'y',12)
   q=part('header',0,-.13,0)
   const startX=x+cx*.228+k*.073,sy=.041+Math.cos(a)*.164
   pipe(q,mat(copper),[[startX,sy,z],[startX+k*.093,sy-.03,z],[k*.431,-.062,z*.7],[k*.4,-.08,-front-.044]],.022+.002*t.header)
  }
  if(n>=2){
   q=bank('pump',cx*.405,.46,.312)
   cyl(q,mat(steel),-.098*k,.284,0,.017+t.pump*.003,front*2+.045,'z')
   for(let j=0;j<=t.pump;j++)cyl(q,mat(black),-.098*k,.259,-front-.025-j*.047,.023,.096)
  }
 }
 q=part('plenum',0,.65,0)
 let y=type==='F'?.192:.382
 box(q,mat(iron),0,y,0,.208+t.plenum*.026,.102,front*1.74)
 for(let j=0;j<n;j++)for(let k of (banks>1?[-1,1]:[-1])){
  let z=(j-(n-1)*.5)*step
  pipe(q,mat(steel),[[0,y+.027,z],[.117*k,y+.045,z],[.174*k,y-.002,z],[k*(type==='F'?.246:.129),y-.121,z]],.028)
 }
 q=part('throttle',0,.6,.28)
 cyl(q,mat(steel),0,y,front+.016,.061+t.throttle*.009,.153,'z')
 cyl(q,black,0,y,front+.093,.052,.022,'z')
 const kit=fittedInduction(t),compressors=kit?kit[1]:t.turbo?1:({TT:2,Q:4,T:1,S:0,N:0})[c.feed]
 q=part('turbo',-.38,.266,.18)
 if(!compressors&&(kit||c.feed==='S')){
  const width=.227+t.turbo*.018,top=y+.079+.009*t.turbo
  box(q,mat(steel),0,top,0,width,.118+.012*t.turbo,.453)
  for(let j=-4;j<=4;j++)box(q,chrome,0,top+.061+.006*t.turbo,j*.046,width*.94,.01,.009)
  cyl(q,iron,0,top,.284,.052,.12,'z')
  for(let j=0;j<3;j++)ring(q,black,0,top,.313+j*.01,.05,.006)
  for(let k of [-1,1])pipe(q,black,[[k*.05,top,.327],[k*.065,top*.6,.33],[k*.083,.02,.33]],.009)
 }
 for(let i=0;i<compressors;i++){
  const k=i%2?1:-1,x=k*(.398+.022*t.turbo),z=front*.61-(i>1?.335:0),r=.083+t.turbo*.017
  let u=G(q,x,.183,z)
  ring(u,mat(steel),0,0,0,r,r*.43)
  ring(u,iron,0,0,-r*.76,r*.84,r*.405)
  cyl(u,black,0,0,.004,r*.72,r*.48,'z')
  ring(u,chrome,0,0,r*.326,r*.667,r*.084)
  for(let n=0;n<13;n++){
   let v=G(u);v.rotation.z=n*TAU/13
   let f=box(v,chrome,r*.35,0,r*.29,r*.61,r*.056,r*.149);f.rotation.z=.355
  }
  cyl(u,chrome,0,0,r*.387,r*.108,r*.21,'z',7)
  pipe(q,mat(steel),[[x,.183+r,z],[x-k*.102,.195+r,z+.086],[k*.247,y,front+.083],[0,y,front+.108]],.046)
  cyl(q,red,x-k*.174,y,front+.082,.052,.051,'x')
 }
 q=part('intake',.38,.26,0)
 let ix=.39
 pipe(q,mat(iron),[[0,y,front+.074],[ix*.66,y,front+.078],[ix,.224,.112],[ix,.212,-.095]],.046+t.intake*.009)
 cyl(q,mat(red),ix,.212,-.18,.069+t.intake*.014,.176,'z',24,.044)
 for(let i=0;i<11;i++)ring(q,mat(red),ix,.212,-.26+.015*i,.048+i*.002+t.intake*.01,.005)
 for(let [id,yy,zz,ww,hh] of [['rad',.032,front+.139,.77,.245],['oil',-.065,front+.208,.367,.094],['inter',.142,front+.227,.675,.141]]){
  q=part(id,0,id==='oil'?-.18:id==='inter'?.135:0,id==='rad'?.29:.51)
  const w=ww+.048*t[id],h=hh+.027*t[id]
  if((id==='oil'||id==='inter'&&c.feed==='N'&&!t.turbo)&&!t[id])continue
  box(q,mat(steel),0,yy,zz,w,h,.044)
  for(let i=0;i<12;i++)box(q,iron,0,yy+h*(i-5.5)/13,zz+.025,w-.072,.005,.005)
  for(let k of [-1,1])box(q,mat(),k*(w/2-.017),yy,zz,.042,h+.019,.063)
 }
 for(let [id,k] of [['meth',-1],['nitro',1]]){
  q=part(id,k*.34,.04,-.22)
  if(!t[id])continue
  let x=k*.539
  cyl(q,id==='meth'?alloy(0x28adb9):alloy(0x163eee),x,.126,-.226,.064,.23+t[id]*.052)
  cyl(q,steel,x,.25+t[id]*.026,-.226,.021,.04)
  for(let yy of [.091,.21])cyl(q,chrome,x,yy,-.226,.068,.013)
  pipe(q,red,[[x,.269+t[id]*.026,-.226],[x*.844,.368,-.219],[0,y+.074,-.201]],.012)
 }
 q=part('ecu',-.32,0,-.29)
 box(q,mat(black),-.314,.132,-front-.059,.192,.139,.049)
 for(let i=0;i<=t.ecu;i++)box(q,mat(gold),-.382+i*.039,.215,-front-.054,.023,.039,.041)
 q=part('clutch',0,0,-.306)
 for(let j=0;j<=t.clutch;j++)cyl(q,mat(steel),0,0,-front-.071-j*.028,.153,.017,'z')
 q=part('gearbox',0,-.07,-.508)
 cyl(q,mat(),0,0,-front-.23,.17,.24,'z',16,.091)
 for(let j=0;j<=t.gearbox;j++)ring(q,mat(steel),0,0,-front-.135-j*.031,.169-j*.01,.009)
 q=part('exhaust',.19,-.22,-.356)
 for(let k of [-1,1])cyl(q,mat(steel),k*.393,-.083,-front-.18,.034+t.exhaust*.009,.31,'z')
 for(let [id,g] of Object.entries(groups)){
  batch(g)
  if(id===selected)g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.emissive.setHex(0xff470b);m.material.emissiveIntensity=.31}})
 }
 return model
}
// Axles, prop shaft, suspension and wheels sit in their actual relative locations.
function driveline(parent,c,t,selected){
 let g=G(parent,0,-.33,0),q=G(g)
 const axles=[-c.wb/2,c.wb/2],radius=c.body==='u'?.38:.344
 wheels(g,c,t,axles,radius)
 for(let z of axles){
  let driven=c.drive==='AWD'||(c.drive==='FWD')===(z>0)
  for(let k of [-1,1]){
   let x=k*(c.w*.5-.312)
   pipe(q,iron,[[k*.142,.247,z-.25],[x,.237,z],[k*.142,.247,z+.25]],.027)
   cyl(q,chrome,x,.541,z,.034,.457)
   cyl(q,t.susp?red:iron,x,.469,z,.062,.252)
   for(let j=0;j<7+t.susp*2;j++)ring(q,[steel,red,gold][t.susp],x,.437+j*.031,z,.087,.012,'y',20)
   cyl(q,black,x,.803,z,.102,.051)
   if(driven){
    cyl(q,steel,k*.445,radius,z,.032,.78,'x')
    for(let j=0;j<5;j++)cyl(q,black,x+k*j*.019,radius,z,.065-j*.005,.015,'x')
   }
  }
  box(q,iron,0,.215,z,1.14,.085,.149)
  if(driven){
   const color=[iron,steel,gold][t.diff]
   cyl(q,color,0,radius,z,.163+t.diff*.013,.296,'x')
   for(let j=0;j<4+t.diff*2;j++)ring(q,color,-.116+j*.032,radius,z,.177+.014*t.diff,.01,'x')
   for(let k of [-1,1])cyl(q,black,k*.159,radius,z,.106,.037,'x')
  }
 }
 if(c.drive==='AWD'||(c.drive==='RWD'&&!c.rear)){
  cyl(q,iron,0,radius,0,.052,c.wb,'z')
  for(let k of [-1,1])cyl(q,steel,0,radius,k*(c.wb*.5-.216),.081,.112,'z')
 }
 batch(q);return g
}
