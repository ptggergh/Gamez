'use strict';
HW.zone=(x,z)=>(z<-160?0:z>160?6:3)+(x<-160?0:x>160?2:1);
HW.regions=['Bell Hollow','North Cut','Blackwater','Cinder Hill','Ranger Vale','Coil Ridge','Silt Quarry','Camp Alder','White Pines'];
HW.sites=[
  [-304,-286,22,'Sunken chapel','Match the bells'],
  [303,-273,29,'Pump house','Restore lake power'],
  [0,322,19,'Tent seven','Record the silence'],
  [-332,32,17,'Fire lookout','Find the trail boots'],
  [4,-330,19,'Rail depot','Find the long-life cell'],
  [310,314,19,'Stone circle','Find the field compass'],
  [308,0,33,'Switchyard','Start the grid'],
  [-310,308,23,'Service lift','Descend to Level 0'],
  [20,-61,7,'Ranger station','Answer the phone']
].map(([x,z,r,name,hint],id)=>({x,z,r,name,hint,id}));
HW.posts=[[-181,-151],[168,-151],[-177,148],[173,145],[-13,-189],[-170,-315],
  [295,167],[-326,174],[1,179],[318,-140],[165,311],[-178,308],[169,-309],[-321,-126],
  [-172,-9],[182,4]].map(([x,z],i)=>({x,z,id:20+i,name:'Survey tag '+String(i+1).padStart(2,'0')}));
HW.roads=[];
for(const path of [[0,25,4,32,1,29,6,26,5,30,2,31,7,27,3,33,0],[0,20,8,21,1],[7,22,28,23,5],
  [4,24,8],[3,34,8,35,6],[8,28,2],[25,20,34,22],[21,35,23],[20,24,21],[22,31],[23,30],[33,20],[29,21],[27,22],[26,23]]){
  const get=i=>i<20?HW.sites[i]:HW.posts[i-20];
  for(let i=1;i<path.length;i++)HW.roads.push([get(path[i-1]),get(path[i])]);
}
HW.buildSites=function({Batch,land,walls,rock}){
  const {T,V,scene,sites}=HW;
  const {cos,sin,PI}=Math;
  const iron=[.24,.27,.29],rust=[.55,.25,.12],pale=[.65,.61,.5],coal=[.08,.089,.1],gold=[.92,.62,.18];
  const tags=[];
  // Separate the large landmarks so a single hill or interior can be culled as a unit.
  let lit,props,bark,stone;
  function batch(){
    if(lit){lit.mesh();props.mesh(true);bark.mesh(true);stone.mesh(true)}
    lit=new Batch('LIT');props=new Batch('PLAIN');bark=new Batch('BARK');stone=new Batch('ROCK');
  }
  batch();
  function site(x,z){
    const y=land(x,z);
    const p=(u,v,w)=>new V(x+u,y+v,z+w);
    function box(u,v,w,a,b,c,color=iron,solid=false,batch=props){
      batch.cube(x+u,y+v,z+w,a,b,c,color);
      if(solid)walls.push({x:x+u,z:z+w,w:a/2,d:c/2});
    }
    const rod=(a,b,r,color=iron,t=r)=>props.tube(p(...a),p(...b),r,t,color,7);
    const wood=(u,v,w,a,b,c,solid=false)=>box(u,v,w,a,b,c,[1.15,1.04,.93],solid,bark);
    const lamp=(u,v,w,c=[1,.47,.13],r=.16)=>box(u,v,w,r,r*.75,r,c,false,lit);
    function sign(u,v,w,name,width=2.2){
      const canvas=document.createElement('canvas');
      canvas.width=512;canvas.height=104;
      const g=canvas.getContext('2d');
      g.fillStyle='#263534';g.fillRect(0,0,512,104);
      g.strokeStyle='#bdb48d';g.lineWidth=4;g.strokeRect(6,6,500,92);
      g.font='bold 52px monospace';g.textAlign='center';g.fillStyle='#f2dfb8';
      g.fillText(name.toUpperCase(),256,70,460);
      const m=new T.Mesh(new T.PlaneGeometry(width,width*.203),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),side:T.DoubleSide}));
      m.position.copy(p(u,v,w));scene.add(m);return m;
    }
    function gantry(u,w,h,span){
      for(const s of [-1,1]){
        const a=u+s*span;
        box(a,h/2,w,.24,h,.24,iron,true);
        for(let i=0;i<h-1;i+=2)rod([a,i,w],[a-s*1.1,i+1.4,w],.065,rust);
      }
      box(u,h,w,2*span+.7,.29,.39,rust);
      lamp(u,h+.2,w,[1,.09,.04],.28);
    }
    return {p,box,wood,rod,lamp,sign,gantry};
  }
  for(const s of sites.slice(0,8)){
    batch();
    const {x,z,id,name}=s;
    const {box,wood,rod,lamp,sign,gantry,p}=site(x,z);
    if(id<6){
      wood(-2.35,1,2.7,.14,2.8,.14,true);
      sign(-2.35,2,2.79,name);
      lamp(-2.35,2.35,2.7);
    }
    if(id===0){
      // Nave, ruined masonry, staggered pews and a three-bell carillon.
      for(const d of [-1,1]){
        for(let i=-3;i<=4;i++){
          let h=i===1?1.1:3.2+.6*sin(i*4);
          box(d*6,h*.5,i*2,1,h,1.94,pale,true,stone);
          box(d*6,h+.13,i*2,1.14,.26,2,pale,false,stone);
          if(i%2===0){
            wood(d*5.8,3.35,2*i,.44,7,.46,true);
            rod([d*5.8,6.8,i*2],[0,10.2,i*2],.16,iron);
            rod([d*5.8,4,i*2],[d*3.2,6.8,i*2],.1);
          }
        }
        for(let i=0;i<3;i++){
          wood(d*3,.52,3+i*2,3,.22,.77,true);
          wood(d*3,.92,3.34+i*2,3,.85,.13);
          for(let j of [-1,1])wood(d*3+j,.24,3+i*2,.18,.55,.67);
        }
        for(let i=0;i<9;i++){
          const u=(10+i%3*3)*d,w=Math.floor(i/3)*4-4;
          box(u,.75,w,.85,1.7,.36,pale,true,stone);
          box(u,1.6,w,.94,.18,.49,pale,false,stone);
        }
      }
      gantry(0,-5,7,4.6);
      for(let i=-1;i<=1;i++){
        const u=i*2.75,h=4+i*.48;
        rod([u,7,-5],[u,h,-5],.06);
        rod([u,h,-5],[u,h-.85,-5],.38,[.52,.39,.18],.76);
        rod([u,h-.85,-5],[u,h-.95,-5],.79,gold);
        rod([u,h-1,-5],[u,.7,-5],.025,pale);
        lamp(u,.82,-5,gold);
      }
      wood(0,8.7,-5,.28,4.8,.32);wood(0,10,-5,2.45,.25,.3);
    }else if(id===1){
      // Shallow flooded basin. The boards stay just above the moving water.
      const water=new Batch('WATER');
      for(let i=0;i<64;i++){
        const a=i*PI/32,b=(i+1)*PI/32;
        water.quad(p(0,.14,0),p(27*cos(a),.14,27*sin(a)),p(27*cos(b),.14,27*sin(b)),p(0,.14,0),[.14,.24,.33]);
      }
      water.mesh();
      for(let i=-10;i<=54;i++){
        wood(0,.19,i*.5,2.9+.13*sin(i),.12,.46);
        if(i%5===0)for(let d of [-1,1]){
          wood(d*1.46,.55,i*.5,.15,1.27,.15,true);
          if(i%10===0)lamp(d*1.46,1.22,i*.5,gold,.105);
        }
      }
      for(const d of [-1,1]){
        wood(d*4.6,2.25,-2,.27,4.7,.27,true);wood(d*4.6,2.25,-8,.27,4.7,.27,true);
        box(d*4.6,2.15,-5,.16,4.3,5.8,iron,true);
        rod([d*2.2,2,-5],[d*2.2,2,-16],.72,rust);
        for(let w=-5;w>-16;w-=2)rod([d*2.2,2,w],[d*2.2,2,w-.23],.85);
        box(d*2.2,1.1,-10,1.5,2.2,11,iron,true);
      }
      box(0,4.6,-5,10,.25,7.7,rust);
      sign(0,3.57,-1.2,'INTAKE  02',3);
      for(let i=0;i<38;i++){
        const a=i*2.4,r=12+13*Math.abs(cos(i*72));
        if(Math.abs(cos(a))<.18)continue;
        rod([r*cos(a),-.2,r*sin(a)],[r*cos(a)+.6,1.5+4*sin(i)**2,r*sin(a)],.26,coal,.09);
      }
    }else if(id===2){
      for(let i=0;i<6;i++){
        let u=i%2?6:-6,w=-7+Math.floor(i/2)*7;
        for(const d of [-1,1])props.quad(p(u,2.7,w-2),p(u,2.7,w+2),p(u+d*2,0,w+2),p(u+d*2,0,w-2),[.53,.37,.19]);
        box(u,1.11,w-2,2.1,2.2,.06,iron);
        wood(u,1.36,w+2,.08,2.8,.08,true);
      }
      for(let d of [-1,1]){
        wood(d*3,2,-4,.2,4.5,.2,true);
        props.quad(p(0,4.7,-10),p(0,4.7,-3),p(3.5*d,2.7,-3),p(3.5*d,2.7,-10),[.64,.38,.15]);
      }
      box(0,1.51,-10,6,3,.14,iron,true);sign(0,3.32,-3,'ALDER  /  07',2.5);
      for(let i=-6;i<=6;i++)lamp(i,3.1+.024*i*i,-2.95,[1,.49,.12],.09);
    }else if(id===3){
      for(let u of [-4,4])for(let w of [-9,-1]){
        wood(u,9,w,.52,18.4,.52,true);
        for(let i=0;i<4;i++){
          rod([u,i*4.5,w],[-u,(i+1)*4.5,w],.126);
          rod([u,i*4.5,w],[u,(i+1)*4.5,-10-w],.126);
        }
      }
      wood(0,18,-5,11,.55,11);box(0,19.8,-5,7,3.5,7,iron);box(0,21.7,-5,8,.4,8,rust);
      for(let i=-2;i<=2;i++)box(i*1.27,20,-1.46,1.1,1.56,.09,[.87,.32,.085],false,lit);
      for(let i=0;i<5;i++)wood(-4+i*2,.65,-9,1.9,1.4,1.5,true);
    }else if(id===4){
      for(let i=-17;i<=17;i++)wood(i,.12,-6,.41,.24,4.2);
      for(let d of [-1,1])box(0,.31,-6+d*1.24,36,.25,.14);
      for(let u of [-8,5]){
        box(u,2,-6,11,3.4,3.22,rust,true);
        box(u,3.8,-6,11.5,.27,3.6,coal);
        for(let a=-5;a<=5;a++)box(u+a,2,-4.31,.12,3.4,.12);
        box(u,2,-4.19,3.6,3.1,.1,coal);sign(u,2,-4.12,'HW  0213',2);
        for(let a of [-4,-2,2,4])rod([u+a,.54,-7.58],[u+a,.54,-4.42],.61,coal);
      }
      gantry(0,6,5,6);
    }else if(id===5){
      for(let i=0;i<14;i++){
        const a=i*PI/7,u=12*cos(a),w=12*sin(a),h=3+3*sin(i)**2;
        box(u,h/2,w,1.7,h,1.5,[.91,.94,.9],true,stone);
        box(u,h,w,2.25,.48,2.2,pale,false,stone);
        lamp(u*.925,h*.63,w*.925,[.45,.95,1],.24);
      }
      for(let i=0;i<8;i++)rock(x+5*cos(i*.785),z+5*sin(i*.785),.88,true);
    }else if(id===6){
      for(let u of [-15,15])for(let i=-2;i<=2;i++){
        const w=i*12;
        gantry(u,w,9,4);
        for(const a of [-3,0,3]){
          rod([u+a,9,w],[u+a,11,w],.18,pale);
          if(i<2){
            rod([u+a,11,w],[u+a,10,w+6],.045,coal);
            rod([u+a,10,w+6],[u+a,11,w+12],.045,coal);
          }
        }
        box(u,1.5,w,5,3,4,iron,true);
        for(let j=-4;j<=4;j++)box(u+j*.54,1.5,w, .17,2.75,4.6,coal);
      }
      for(let [u,w] of [[0,0],[-8,-21],[8,18]]){
        box(u,.95,w-1.22,1.58,2,.73,iron,true);
        sign(u,1.52,w-.839,'HV  33 kV',1.42);lamp(u,2.16,w-1.2,[1,.13,.06],.28);
        for(let i=0;i<3;i++)box(u-.45+i*.45,1.02,w-.78,.19,.51,.11,gold);
      }
    }else{
      gantry(0,-3,15,5);gantry(0,-10,15,5);
      for(const u of [-5,5]){
        box(u,4.75,-6.5,.42,10,7,iron,true);
        for(let i=0;i<3;i++)rod([u,i*5,-3],[u,(i+1)*5,-10],.12,rust);
      }
      for(let i=-9;i<=9;i++)box(.5*i,2.6,-2.8,.107,5.2,.21,iron,true);
      box(0,2.5,-3.2,9.6,5,.16,coal,true);box(0,5.5,-3,10,.82,.55,rust);
      sign(0,5.51,-2.68,'SHAFT  0',3.3);
      for(let d of [-1,1]){
        rod([d*2,5,-6],[d*2,15,-6],.08);
        lamp(d*3.8,4,-2.6,[1,.09,.04],.34);
        for(let i=0;i<4;i++)wood(d*(7+i*1.12),.6,2.1,1,1.35,1.1,true);
      }
    }
  }
  batch();
  // Survey stakes and reflective trail blazes.
  for(const s of HW.posts){
    const {wood,box}=site(s.x,s.z);
    wood(0,.9,0,.145,2,.145);
    box(0,1.65,0,.19,.18,.19,gold);
    const gem=new T.Mesh(new T.OctahedronGeometry(.19),new T.MeshBasicMaterial({color:new T.Color(.99,.66,.18),opacity:0}));
    gem.position.set(s.x,land(s.x,s.z)+2.19,s.z);tags.push(gem);scene.add(gem);s.gem=gem;
  }
  for(const [a,b] of HW.roads){
    const d=Math.hypot(a.x-b.x,a.z-b.z);
    for(let l=a.r||10;l<d-(b.r||10);l+=27){
      const {wood,lamp}=site(a.x+((b.x-a.x)*l+2.7*(b.z-a.z))/d,a.z+((b.z-a.z)*l-2.7*(b.x-a.x))/d);
      wood(0,.51,0,.11,1.2,.11);lamp(0,.98,0,[.8,.61,.32],.12);
    }
  }
  // Separate interiors keep the flashlight and near plane inside the room.
  function room(x,z,w,d,h){
    const {box,wood,rod,lamp}=site(x,z);
    for(let i=-w;i<w;i++)wood(i+.5,-.13,0,.99,.25,d*2);
    box(0,h+.1,0,w*2,.22,d*2,coal);
    for(let u of [-w,w])wood(u,h/2,0,.3,h,2*d,true);
    for(let i=-d;i<d;i+=3){
      for(const u of [-w+.28,w-.28])wood(u,h/2,i,.19,h,.24);
      wood(0,h-.12,i,2*w,.22,.24);
      rod([w-.49,h-.4,i],[w-.49,h-.4,i+3],.11,rust);
      if(i%2===0)lamp(0,h-.29,i,[1,.34,.13],.21);
    }
  }
  batch();
  room(1200,0,5,6,3.65);
  {
    const {box,wood,rod,lamp,sign}=site(1200,0);
    for(const w of [-6,6])wood(0,1.85,w,10,3.7,.32,true);
    box(0,1.29,5.8,1.5,2.57,.14,iron);lamp(.52,1.27,5.66);
    sign(0,2.72,-5.79,'HOLLOWWOOD   /   DISPATCH',5);
    wood(0,.93,-4.15,5,.16,1.34,true);
    for(const d of [-1,1]){
      wood(2*d,.44,-4.1,.16,1,1);
      box(d*1.81,1.5,-4.1,1,.99,.76,iron);
      box(d*1.81,1.58,-3.695,.84,.58,.03,[.16,.55,.45],false,lit);
      for(let i=0;i<5;i++)lamp(d*1.8-.3+i*.15,1.16,-3.68,gold,.04);
      for(let j=-2;j<=2;j++){
        wood(4.1*d,1.36,j*1.43,1.34,2.8,1.37,true);
        for(let k=0;k<6;k++){
          box(d*3.39,.28+k*.44,j*1.43,.08,.4,1.2,iron);
          box(d*3.33,.28+k*.44,j*1.43,.05,.1,.36,pale);
        }
      }
    }
    box(0,1.27,-3.96,1,.53,.77,coal);
    for(let d of [-1,1])rod([d*.24,1.3,-3.59],[d*.24,1.3,-3.52],.19,pale);
    lamp(0,1.14,-3.56,[1,.09,.02],.08);
    lamp(0,2.64,5.63,[.24,1,.68],.28);
  }
  batch();
  const gates=[-22,-40].map(z=>{
    const gate=new T.Group(),metal=new T.MeshBasicMaterial({color:new T.Color(.22,.28,.31)});
    const strip=new T.MeshBasicMaterial({color:new T.Color(1,.12,.035),opacity:0});
    function bar(u,v,a,b,material){
      const m=new T.Mesh(new T.BoxGeometry(a,b,.09),material);
      m.position.set(u,v,0);if(material===metal)m.layers.enable(1);gate.add(m);
    }
    for(let i=-6;i<=6;i++)bar(i*.29,1.56,.056,3.12,metal);
    for(let i of [.26,1.52,2.79])bar(0,i,3.8,.12,metal);
    for(let i of [.9,2.2])bar(0,i,3.8,.027,strip);
    gate.position.set(1450,0,z-.46);scene.add(gate);
    return gate;
  });
  HW.liftGates=step=>gates.forEach((gate,i)=>{gate.visible=step<=i});
  room(1450,-20,2,24,3.25);
  room(1450,-52,6,8,4.35);
  {
    const {box,wood,rod,lamp,sign}=site(1450,0);
    wood(0,1.62,4,4,3.25,.32,true);
    wood(0,2.15,-60,12,4.4,.3,true);
    for(const d of [-1,1])wood(4*d,2.15,-44,4.12,4.4,.4,true);
    box(0,3.78,-44,4,1.14,.3);
    for(let i=0;i<4;i++){
      const u=i%2?-.95:.95,w=-6-i*10;
      box(u,1.47,w,2.05,3,.44,iron,true);
      box(u,1.41,w+.24,1.81,.17,.05,rust);
      lamp(u,2.55,w+.3,[1,.12,.04]);
      sign(u,1.83,w+.25,'0'+(4-i),1.09);
    }
    for(const d of [-1,1]){
      rod([d*.75,.04,4],[d*.75,.04,-44],.045,iron);
      for(let i=0;i<5;i++){
        const w=-46-i*2.8;
        box(d*5,1.79,w,1.5,3.6,2.5,iron,true);
        for(let j=0;j<11;j++){
          box(d*4.21,.28+j*.28,w,.15,.22,2.25,coal);
          lamp(d*4.11,.28+j*.28,w+.61,j%2?[1,.12,.07]:[.27,.85,.7],.085);
        }
      }
    }
    for(const [i,w] of [[0,-22.26],[1,-40.26]]){
      const plaque=sign(0,2.52,w,i?'LIGHTS OUT':'BREAKER',1.63);
      gates[i].attach(plaque);
    }
    box(-1,1,-20,1.22,2,.44,iron,true);lamp(-1,2.1,-20);
    box(0,1,-56,3.5,2,1.26,iron,true);sign(0,1.57,-55.32,'ARCHIVE   02 13',2.84);
    for(let i=-2;i<=2;i++)rod([i*.61,.78,-55.37],[i*.61,.78,-55.29],.24,pale);
    lamp(0,2.2,-56,[.38,.9,1],.31);
    sign(0,2.65,-59.8,'IN CASE OF ECHO   /   DO NOT REPLY',7.5);
  }
  batch();
  // Airborne ash on the burn scar, reeds of mist around water, pollen in the south.
  const traces=new T.BufferGeometry(),seeds=[];
  for(let i=0;i<330;i++)seeds.push((i*.61803%1)*44-22,(i*.32173%1)*12-3,(i*.8291%1)*44-22);
  traces.setAttribute('position',new T.Float32BufferAttribute(seeds,3));
  const dust=new T.Points(traces,new T.ShaderMaterial({
    uniforms:{now:{value:0},tone:{value:new T.Vector3()},fall:{value:0},size:{value:1}},
    vertexShader:`
      uniform float now,fall,size;
      void main(){
        vec3 q=position;
        q.x+=1.7*sin(now*.42+q.z);
        q.y=mod(q.y+now*fall,12.)-3.;
        vec4 v=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(31.*size/max(1.,-v.z),1.,6.);
      }`,
    fragmentShader:`
      uniform vec3 tone;
      void main(){
        float f=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
        if(f<.45)discard;
        gl_FragColor=vec4(tone*f,.01);
      }`
  }));
  scene.add(dust);
  return (time,pos,detail)=>{
    const z=HW.zone(pos.x,pos.z),ash=z===3||z===6;
    dust.visible=pos.x<800&&[2,3,6,7,8].includes(z);
    if(dust.visible){
      dust.position.set(pos.x,pos.y,pos.z);
      const u=dust.material.uniforms;
      u.now.value=time;u.fall.value=ash?.62:z===2?-1.3:-.28;u.size.value=detail;
      u.tone.value.set(...(ash?[1,.39,.09]:z===7?[.86,.93,.49]:[.55,.68,.74]));
    }
    tags.forEach((m,i)=>{m.rotation.y=time*1.8+i;m.rotation.z=.18*sin(time+i)});
  };
};
