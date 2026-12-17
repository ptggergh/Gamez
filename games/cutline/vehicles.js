const maps=['panels.webp','trim0.webp','trim1.webp','trim2.webp','trim3.webp'].map(name=>{const img=new Image();img.src=name;return img})
const uvGrid=[
 [[0,465,930,1395,1860],[0,211,423,634,846]],
 [[0,373,744,1116,1489,1860],[0,171,338,507,674,846]],
 [[0,379,754,1118,1497,1860],[0,168,343,514,680,846]],
 [[0,371,744,1115,1488,1859],[0,172,341,507,678,846]],
 [[0,372,744,1116,1488,1860],[0,169,338,507,676,846]]
]
// Parametric vehicle shells. Local axes are half-width, height, length from rear.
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
function carMesh(g,c,col,pose){
 const {x,y,scale,heading=0,elevation,dist,brake,dark,blink=0,details=1,light=0,roll=0}=pose
 const w=c.w*.5,h=c.h,l=c.l,cs=Math.cos(heading),sn=Math.sin(heading),s=sn<0?-1:1,lum=dark?.66+light*.33:1
 const d=Math.max(.1,dist-l*cs*.5),px=scale/d,unit=px*c.w
 const U=['w','v','u','h'].includes(c.body),low=c.body=='e',truck=c.body=='p',van=c.body=='v'
 const cabin=U?.055:truck?.375:low?.27:.20,top=van?.096:U?.127:truck?.408:low?.425:.37
 const belt=low?.68:truck?.60:van?.53:U?.59:.617
 const A=van?.75:low?.57:.615,B=van?.906:low?.773:.788
 const radius=c.body=='u'||truck?.388:low?.361:.329,wh=radius/h,wa=van?.154:low?.175:.19,wb=van?.816:low?.824:.804
 const paint=(n,add=0)=>tone(col,lum*n,add+(dark?2:3))
 const map=c.atlas||0,panels=maps[map],detailed=c.panel!=null&&panels.naturalWidth
 function material(img,sx,sy,sw,sh,tl,tr,bl,alpha=1){
   const a=P(...tl),b=P(...tr),c=P(...bl)
   g.save();g.globalAlpha=alpha
   g.transform(b[0]-a[0],b[1]-a[1],c[0]-a[0],c[1]-a[1],...a)
   g.drawImage(img,sx,sy,sw,sh,0,0,1,1);g.restore()
 }
 function reflect(tl,tr,bl,rate=.35){
   if(!details||!sky.naturalWidth)return
   let xx=clamp(483-heading*347+light*252,0,922)
   material(sky,xx,dark?774:75,590,193,tl,tr,bl,rate)
 }
 const P=(X,Y,Z)=>{
   if(Y>belt){
    const upper=clamp((Y-belt)/(1-belt))
    X*=1+(U?.061:low?-.05:.026)*upper
    if(low)Z+=.034*upper
   }
   const xx=X*w,zz=l*(Z-.5),f=scale/Math.max(.2,dist+zz*cs-xx*sn)
   return [x+(xx*cs+zz*sn)*f,y+(elevation-Y*h+roll*X)*f]
 }
 function shape(points,fill,stroke,width=.003,closed=true){
  g.beginPath()
  for(let i=0;i<points.length;i++){
   const pt=points[i],v=P(...pt)
   if(i==0)g.moveTo(...v)
   else if(pt.length>3)g.quadraticCurveTo(...P(...pt.slice(3)),...v)
   else g.lineTo(...v)
  }
  if(closed)g.closePath()
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.lineWidth=Math.max(.45,unit*width);g.strokeStyle=stroke;g.stroke()}
 }
 const line=(pts,color,u)=>shape(pts,null,color,u,false)
 const layer=(a,b,colors,pos=0)=>gradient(g,...P(0,a,pos),...P(0,b,pos),colors)
 const steel=layer(.9,.2,['#d2e2ed','#536371','#d4e0ef','#37414e','#111924'])
 const shade='#05080e',seam='#010610aa',hi=dark?'#acd8ff94':'#ffffffb5'
 g.lineCap='round';g.lineJoin='round'
 // undertray
 shape([[-.89,.14,.01],[.89,.14,.01],[.95,.14,.94],[-.95,.14,.94]],shade)
 function tire(X,z){
   const e=radius/l,sz=X*.978
   function rim(x,r,fill,stroke){
    let a=[]
    for(let j=0;j<24;j++){let t=j*TAU/24;a.push([x,wh*(1+Math.sin(t)*r),z+e*Math.cos(t)*r])}
    shape(a,fill,stroke,.003)
   }
   const inner=X*(.977-.24/w)
   let a=[]
   for(let j=0;j<=12;j++){let t=Math.PI*j/12;a.push([inner,wh*(1-Math.sin(t)),z-e*Math.cos(t)])}
   for(let j=12;j>=0;j--){let t=Math.PI*j/12;a.push([sz,wh*(1-Math.sin(t)),z-e*Math.cos(t)])}
   shape(a,layer(.28,0,['#010203','#07090d','#181a20','#060609'],z))
   if(X==s&&Math.abs(sn)>.045){
    rim(sz,1,'#06090e','#25292b');rim(sz,.744,'#171a21',dark?'#5b6774':'#8d929e')
    if(details){rim(sz,.62,'#080a10');rim(sz,.48,'#222530')
    for(let j=0;j<10;j++){
     let t=TAU*j/10+light*.4
     line([[sz,wh,z],[sz,wh*(1+.7*Math.sin(t)),z+e*.7*Math.cos(t)]],j%2?'#4f535e':'#333a46',.008)
    }rim(sz,.18,'#13171f','#7c8793')}
   }
 }
 tire(-s,wb);tire(-s,wa);tire(s,wb);tire(s,wa)
 // Roof, rear glass, side glazing and body
 const roof=layer(1.011,.86,[paint(.8,17),paint(.8,12),paint(.54,5)],top)
 const glass=layer(1,belt,['#6684a2','#1d354b','#0a1523','#071220'],top)
 shape([[-.93,belt-.04,cabin],[.93,belt-.04,cabin],[.95,belt,B],[-.95,belt,B]],paint(.6))
 shape([[-.73,.978,top],[.73,.978,top],[.94,belt,cabin],[-.94,belt,cabin]],paint(.84))
 shape([[-.75,.974,top],[.75,.974,top],[.731,.982,A],[-.731,.982,A]],roof)
 g.save();g.clip();reflect([-1.26,.974,top],[1.26,.974,top],[-1.26,.982,A+.07],dark?.23:.17);g.restore()
 shape([[-.731,.982,A],[.731,.982,A],[.9,belt,B],[-.9,belt,B]],glass)
 shape([[-.91,belt,B],[.91,belt,B],[.938,belt-.048,.974],[-.938,belt-.048,.974]],roof)
 shape([[-.68,.953,top-.003],[.68,.953,top-.003],[.824,belt+.015,cabin],[-.824,belt+.015,cabin]],glass,seam,.008)
 if(details){
  function backGlass(t,x){return [x*(.68+t*.142),mix(.953,belt+.015,t),mix(top-.003,cabin,t)]}
  g.save();g.clip();reflect([-.94,.958,top],[.94,.958,top],[-.94,belt,cabin],dark?.35:.20);g.restore()
  for(let j=1;j<10;j++)line([backGlass(.1*j,-1),backGlass(.1*j,1)],'#9bb7dd39',.0016)
  shape([backGlass(0,-1),backGlass(0,.21),backGlass(.98,-.56),backGlass(.98,-1)],'#c9e7ff1e')
  line([backGlass(.03,-1),backGlass(.03,1)],hi,.003)
  line([[0,1,top+.04],[0,1.036,top+.07],[0,.998,top+.08]],paint(.35),.011)
 }
 if(U||c.wing&&c.body=='h'){
   shape([[-.78,.982,top+.04],[.78,.982,top+.04],[.816,.958,top-.06],[-.816,.958,top-.06]],roof,seam)
   line([[-.25,.95,top-.061],[.25,.95,top-.061]],brake?'#ff6763':'#a90e16',.014)
 }else line([[-.21,belt+.045,cabin],[.21,belt+.045,cabin]],brake?'#ff544d':'#6b1620',.013)
 const main=layer(belt,.08,[paint(.93,22),paint(.91,8),paint(.54),paint(.25,1),paint(.56,9),paint(.25)],.18)
 const skin=[[s*.97,.106,.03],[s,belt-.05,.04],[s*.95,belt+.004,cabin],[s*.746,.985,top],[s*.754,.98,A],[s*.934,belt+.015,B],[s*.98,belt-.024,.952],[s*.958,.42,.993],[s*.933,.132,.987]]
 for(let z of [wb,wa]){
  let e=radius/l*1.09
  skin.push([s,.109,z+e*1.04])
  for(let j=0;j<=14;j++){let t=Math.PI*j/14;skin.push([s*1.001,wh*(1+Math.sin(t)*1.075),z+e*Math.cos(t)])}
  skin.push([s,.109,z-e*1.04])
 }
 if(Math.abs(sn)>.097){
 shape(skin,main,seam)
 g.save();g.clip()
 reflect([s*.96,belt+.06,-.16],[s*.96,belt+.06,1.19],[s,.051,-.16],.17)
 g.restore()
 }
 if(Math.abs(sn)>.097){
  shape([[s*.927,belt+.017,cabin+.044],[s*.75,.941,top+.019],[s*.76,.943,A-.009],[s*.923,belt+.035,B-.02]],glass,'#0a0d14',.006)
  g.save();g.clip();reflect([s*.77,.959,top-.094],[s*.77,.959,A+.22],[s*.93,belt-.03,cabin+.05],.44);g.restore()
  line([[s*.932,belt+.023,cabin+.04],[s*.938,belt+.03,B]],steel,.005)
  if(details){
   let split=c.body=='s'||U
   if(split){
    const tz=mix(top,A,.52)
    line([[s*.769,.943,tz],[s*.932,belt+.02,tz-.019]],shade,.018)
    line([[s*.987,belt,tz-.019],[s*.995,.21,tz-.019],[s*.988,.12,tz-.026]],seam,.003)
   }
   for(const z of split?[cabin+.13,top+.178]:[top+.014]){
     line([[s*.995,belt-.066,z],[s*.995,belt-.066,z+.06]],seam,.012)
     line([[s*.995,belt-.059,z],[s*.995,belt-.059,z+.06]],hi,.005)
   }
   line([[s*.99,.116,wa+radius/l],[s*.99,.107,wb-radius/l]],shade,.014)
   line([[s*.986,.17,wa+radius/l],[s*.986,.151,wb-radius/l]],hi,.004)
   if(low)shape([[s,.187,.29],[s,belt-.105,.25],[s,.321,.451]],'#0b131c','#88949b',.002)
   line([[s*.996,belt-.025,.055],[s*.99,belt-.025,.94]],hi,.005)
  }
 }
 for(const k of [-1,1]){
  if(k!==s&&Math.abs(sn)>.087)continue
  shape([[k*.91,belt+.05,B-.03],[k*1.079,belt+.118,B-.07],[k*1.147,belt+.11,B-.058],[k*1.137,belt+.047,B-.07],[k*.93,belt+.021,B-.024]],paint(.33),shade,.005)
  line([[k*1.04,belt+.103,B-.07],[k*1.126,belt+.099,B-.065]],hi,.005)
 }
 // Rear deck, trunk and bumper
 const t=belt-.035
 shape([[-.936,belt+.01,cabin],[.936,belt+.01,cabin],[.973,t,.027],[.77,t+.02,0],[-.77,t+.02,0],[-.973,t,.027]],layer(belt+.025,t-.02,[paint(.69),paint(1.18,36),paint(.82,13)]),seam,.002)
 g.save();g.clip();reflect([-.98,t,0],[.98,t,0],[-.98,belt+.03,cabin],.34);g.restore()
 if(truck)shape([[-.78,belt,cabin-.018],[.78,belt,cabin-.018],[.83,t+.014,.026],[-.83,t+.014,.026]],shade,steel,.006)
 if(low)for(let k of [-1,1])for(let i=0;i<6;i++)line([[k*.34,belt-.01,.095+i*.021],[k*.689,belt-.01,.095+i*.021]],'#090d16',.011)
 const back=layer(t+.02,.1,[paint(1.08,35),paint(.56),paint(.75),paint(.4),paint(.29),paint(.13)])
 shape([[-.984,t-.03,.032],[-.8,t+.012,0,-.968,t+.022,.024],[.8,t+.012,0],[.984,t-.03,.032,.968,t+.022,.024],[1,.3,.025],[.964,.134,.024],[.76,.088,.011],[-.76,.088,.011],[-.964,.134,.024],[-1,.3,.025]],back,seam,.003)
 if(!detailed){
 const center=low?.38:.36
 const bumper=layer(center,.098,[paint(.48),paint(1.27,18),paint(.59),paint(.47),paint(.151),shade])
 shape([[-.996,center,.019],[-.77,center-.038,-.001],[.77,center-.038,-.001],[.996,center,.019],[1,.239,.011],[.954,.117,.02],[.77,.081,-.002],[-.77,.081,-.002],[-.954,.117,.02],[-1,.239,.011]],bumper)
 line([[-.985,center-.032,.022],[-.74,center-.055,-.005],[.74,center-.055,-.005],[.985,center-.032,.022]],hi,.0028)
 shape([[-.932,.154,.018],[-.825,.21,.01],[.825,.21,.01],[.932,.154,.018],[.896,.085,.022],[.54,.066,0],[-.54,.066,0],[-.896,.085,.022]],layer(.22,.08,['#06090d','#202633','#07090c','#010305']),shade,.008)
 if(low||['ring','tri','twin','quad'].includes(c.light)){
  shape([[-.96,t-.012,.021],[-.8,t+.002,.003],[.8,t+.002,.003],[.96,t-.012,.021],[.914,t-.162,.012],[-.914,t-.162,.012]],layer(t,t-.16,['#232838',shade,'#10141c']))
 }
 if(details){
   line([[-.713,t,.003],[-.57,.363,0],[-.44,.347,0],[.44,.347,0],[.57,.363,0],[.713,t,.003]],seam,.004)
   line([[-.91,t-.001,.019],[-.6,t+.012,0],[.6,t+.012,0],[.91,t-.001,.019]],hi,.004)
   for(let j=-2;j<=2;j++)line([[j*.188,.179,0],[j*.188,.073,-.01]],'#000',.012)
   for(const k of [-1,1]){
    line([[k*.805,.229,.005],[k*.92,.254,.008]],'#830d15',.013)
    if(!c.electric){
     for(const xx of c.hp>280?[.60,.757]:[.71]){
      const v=P(xx*k,.135,-.008)
      g.beginPath();g.ellipse(...v,unit*.036,unit*.031,0,0,TAU);g.fillStyle='#030407';g.fill();g.lineWidth=unit*.006;g.strokeStyle=steel;g.stroke()
     }
    }
   }
   // Recessed plate, badging and chrome trim
   const Y=low?.306:.419
   shape([[-.419,Y+.078,.002],[.419,Y+.078,.002],[.349,Y-.069,.001],[-.349,Y-.069,.001]],layer(Y+.08,Y-.06,[shade,paint(.19),paint(.55)]),seam)
   line([[-.38,Y+.075,0],[.38,Y+.075,0]],paint(1.1,33),.006)
   const v=P(0,Y,-.002)
   g.save();g.translate(...v);g.rotate(-roll/w-sn*.1);g.scale(Math.max(.39,cs)*unit,unit)
   g.fillStyle=c.id<100?'#0a0d15':'#dadbd7';g.fillRect(-.108,-.043,.216,.089);g.lineWidth=.004;g.strokeStyle='#949699';g.strokeRect(-.108,-.043,.216,.089)
   g.fillStyle=c.id<100?'#fff8dc':'#15242a';g.font='bold .049px Display, sans-serif';g.textAlign='center'
   g.scale(.001,.001);g.font='bold 49px Display,sans-serif';g.fillText(c.id<100?'CUTLINE':String(5400+c.id*13),0,18,194);g.restore()
   const badge=P(0,t-.04,-.004)
   g.beginPath();g.ellipse(...badge,unit*(c.make=='Subaru'?.044:.028),unit*.022,0,0,TAU);g.fillStyle='#102545';g.fill();g.strokeStyle='#cfdeec';g.lineWidth=unit*.004;g.stroke()
   g.fillStyle='#e5e9ed';g.font='italic bold '+unit*.027+'px Inter';g.textAlign='center';g.fillText(c.make=='Subaru'?'✦':c.make[0],badge[0],badge[1]+unit*.009)
   g.font='italic bold '+unit*.022+'px Inter';g.fillStyle='#dae1ea';g.fillText(c.model.split(' ')[0].toUpperCase(),...P(-.668,.376,-.003),unit*.132)
   if(c.id==0){g.fillStyle='#ff344a';g.fillText('STI',...P(.693,.377,0))}
 }
 // Lamp assemblies and luminous strips
 const lit=brake?'#ffffcf':'#ff3926'
 function led(coords,size=.013){
   line(coords,'#740819',size*2.3);line(coords,'#ff1221',size*1.47);line(coords,lit,size)
 }
 if(['ring','bar'].includes(c.light))led([[-.883,t-.056,.006],[0,t-.044,-.008],[.883,t-.056,.006]],.014)
 for(const k of [-1,1]){
   const L=(x,y)=>[k*x,t-y,x>.82?.017:-.005]
   if(['dot','twin','quad'].includes(c.light)){
    const pair=c.light!='dot'
    for(const a of pair?[.587,.814]:[.752]){
     const r=unit*(pair?.043:.056)
     g.beginPath();g.arc(...P(...L(a,.084)),r,0,TAU);g.fillStyle='#430818';g.fill();g.strokeStyle='#e1091a';g.lineWidth=r*.44;g.stroke();g.strokeStyle=lit;g.lineWidth=r*.19;g.stroke()
    }
   }else{
    const tall=['tall','vert'].includes(c.light)
    const end=tall?.785:c.light=='slim'?.335:.468,hh=tall?.242:c.light=='slim'?.087:.143
    shape([L(.973,.04),L(.871,.013),L(end,.032),L(end+.069,hh-.027),L(.93,hh),L(.977,hh-.01)],layer(t,t-hh,['#190e16','#af0d1e','#491322','#120c17']),'#0c040b',.003)
    switch(c.light){
     case 'tri':for(let n=0;n<3;n++)led([L(.873-n*.131,.038),L(.899-n*.131,.118)],.022);break
     case 'y':for(let n=0;n<2;n++)led([L(.54+n*.21,.038),L(.71+n*.21,.086),L(.54+n*.21,.115)]);break
     case 'ring':led([L(.866,.052),L(.9,.11),L(.038,.11)]);break
     case 'vert':case 'tall':led([L(.891,-.032),L(.91,.201),L(.841,.18)],.018);break
     case 'hook':led([L(.5,.044),L(.861,.042),L(.934,.082),L(.66,.119)],.017);break
     case 'box':led([L(.507,.049),L(.815,.041),L(.853,.095),L(.797,.113),L(.579,.104)],.016);line([L(.518,.076),L(.727,.078)],'#f6ada6',.006);break
     default:led([L(end+.032,.049),L(.766,.075),L(.935,.047)],.017)
    }
   }
   if(k==blink)line([L(.77,.127),L(.963,.124)],'#ffc137',.028)
   if(dark||brake){let v=P(...L(.75,.08)),size=unit*(brake?.32:.21)
    const glow=g.createRadialGradient(...v,0,...v,size)
    glow.addColorStop(0,brake?'#ff2605bd':'#ff230669');glow.addColorStop(.38,brake?'#ff0d0055':'#ff001226');glow.addColorStop(1,'#ff000000')
    g.fillStyle=glow;g.fillRect(v[0]-size,v[1]-size,size*2,size*2)
   }
 }
 }else{
   const start=t+.018,finish=.092,z0=-.002
   const outline=[[-.997,t-.041,.017],[-.897,start,.008,-.98,start,.016],[.897,start,.008],[.991,t-.041,.017,.98,start,.016],[.999,.238,.012],[.939,finish+.007,.011,.983,finish,.009],[.71,finish,.001],[-.71,finish,.001],[-.939,finish+.007,.011],[-.999,.238,.012,-.993,finish,.01]]
   for(let b of [-1,1]){
    shape([[b*.94,.18,.03],[b*.94,.047,.03],[b*.68,.047,.03],[b*.68,.18,.03]],'#07090c')
   }
   shape(outline,shade)
   g.save();g.clip()
   const [us,vs]=uvGrid[map],n=us.length-1,uID=c.panel%n,vID=Math.floor(c.panel/n)
   const sx=us[uID]+5,sy=vs[vID]+3,sw=us[uID+1]-sx-5,sh=vs[vID+1]-sy-3
   const steps=Math.abs(sn)>.13&&details?7:1
   for(let i=0;i<steps;i++){
    const lo=i/steps,hi=(i+1)/steps
    const u=lo*2.036-1.018,v=hi*2.036-1.018
    material(panels,sx+sw*lo,sy,sw/steps,sh,[u,start,z0],[v+.009,start,z0],[u,finish-.006,z0])
   }
   if(dark){g.fillStyle='rgba(0,12,38,'+(.35-light*.16)+')';g.fillRect(x-unit*2,y-unit*2,unit*4,unit*7)}
   g.restore()
   for(const k of [-1,1]){
    if(k==blink)line([[k*.78,t-.142,0],[k*.936,t-.124,0]],'#ffc137',.028)
    if(!dark&&!brake)continue
    const v=P(.781*k,t-.079,-.008),r=unit*(brake?.34:.205)
    const gr=g.createRadialGradient(...v,0,...v,r)
    gr.addColorStop(0,brake?'#fff7cdbb':'#ff3918a6');gr.addColorStop(.24,brake?'#ff160994':'#ff131457');gr.addColorStop(.65,'#ff100017');gr.addColorStop(1,'#ff000000')
    g.fillStyle=gr;g.fillRect(v[0]-r,v[1]-r,r*2,r*2)
   }
 }
 if(c.wing&&!U){
  const height=c.wing==2?(low?.217:.238):.042,hiY=t+height
  if(c.wing==2)for(const k of [-1,1]){
   shape([[k*.679,t+.014,.06],[k*.825,t+.026,.084],[k*.944,hiY+.009,.022],[k*.808,hiY+.002,.01]],layer(hiY,t,[paint(.78,14),paint(.16),paint(.8,7)]),seam)
   line([[k*.81,hiY,.015],[k*.717,t+.026,.057]],shade,.008)
  }
  shape([[-.955,hiY,.002],[-.94,hiY+.032,.067],[.94,hiY+.032,.067],[.955,hiY,.002],[.732,hiY-.008,0],[-.732,hiY-.008,0]],layer(hiY+.04,hiY,[paint(1,30),paint(.53),shade]),seam)
  g.save();g.clip();reflect([-.969,hiY,.002],[.969,hiY,.002],[-.969,hiY+.032,.067],.33);g.restore()
  line([[-.928,hiY+.028,.068],[.928,hiY+.028,.068]],hi,.003)
 }
}
