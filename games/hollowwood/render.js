'use strict';
const HW = {
  T: THREE,
  V: THREE.Vector3,
  scene: new THREE.Scene(),
  camera: new THREE.PerspectiveCamera(59, 1, 0.065, 345),
};
HW.makeRenderer = async function () {
  const { T, V, scene, camera } = HW;
  const renderer = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
  const canvas = renderer.domElement;
  document.body.prepend(canvas);
  canvas.id = 'view';
  camera.rotation.order = 'YXZ';
  const texture = async (file) => {
    const t = await new T.TextureLoader().loadAsync(file);
    t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return t;
  };
  const [floor, pine] = await Promise.all([texture('floor.webp'), texture('pines.webp')]);
  const noiseData = new Uint8Array(256 * 256);
  for (let i = 0; i < noiseData.length; i++) noiseData[i] = Math.random() * 256;
  const noise = new T.DataTexture(noiseData, 256, 256, T.RedFormat);
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.magFilter = noise.minFilter = T.LinearFilter;
  noise.needsUpdate = true;
  const target = (size) =>
    new T.WebGLRenderTarget(size, size, {
      depthTexture: new T.DepthTexture(size, size, T.UnsignedIntType),
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
  const frame = target(2),
    shadow = target(512);
  const lampCamera = new T.PerspectiveCamera(49, 1, 0.12, 32);
  lampCamera.layers.set(1);
  const depthMat = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide });
  const U = {};
  const uni = (name, value) => (U[name] = { value });
  uni('worldTex', frame.texture);
  uni('zTex', frame.depthTexture);
  uni('shadowMapHW', shadow.depthTexture);
  uni('time', 0);
  uni('eye', camera.position);
  uni('invVP', new T.Matrix4());
  uni('torchVP', new T.Matrix4());
  uni('lamp', new V());
  uni('beam', new V());
  uni('beacon', new V());
  uni('signal', new V());
  uni('towerWorld', new V());
  uni('signalWorld', new V());
  uni('station', new V());
  uni('playerBase', new V());
  uni('power', 1);
  uni('pulse', 1);
  uni('danger', 0);
  uni('inside', 0);
  uni('grade', new V(1,1,1));
  uni('surge',0);
  uni('dawn',0);
  uni('flood',new V());
  uni('mist',1);
  uni('nearSignal', 0);
  uni('first', 0);
  uni('noiseTex', noise);
  uni('grainScale', new T.Vector2());
  uni('moon', new V(0.115, 0.43, -1).normalize());
  // All surfaces use the same world-space illumination. Red, green and blue
  // vertex channels on the ground carry path weight, occlusion, and wetness.
  const materials = {};
  HW.surface = (kind) => {
    if (materials[kind]) return materials[kind];
    return (materials[kind] = new T.ShaderMaterial({
      uniforms: { atlas: { value: floor }, needles: { value: pine }, time: U.time, noiseTex: U.noiseTex },
      defines: { [kind]: 1 },
      side: T.DoubleSide,
      vertexColors: true,
      vertexShader: `
    varying vec3 p, tint, norm;varying vec2 st;uniform float time;
    void main(){
      vec3 v=position;
      #ifdef PINE
      v.x+=.14*uv.y*uv.y*sin(time*.74+v.z*.22+v.x*.13);
      #endif
      #ifdef HERB
      v.x+=.033*uv.y*sin(position.x*.7+position.z*.21+time*1.62);
      #endif
      p=(modelMatrix*vec4(v,1.)).xyz;
      tint=color;
      st=uv;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    varying vec3 p,tint,norm;varying vec2 st;
    uniform sampler2D atlas,needles,noiseTex;
    uniform float time;
    vec3 tile(vec2 xy, vec2 quadrant){
      vec2 q=abs(fract(xy*.5)*2.-1.);
      return texture2D(atlas,quadrant+q*.485+.0075).rgb;
    }
    float n(vec2 p){return texture2D(noiseTex,p/256.).r;}
    void main(){
     vec3 col=tint;
     float spec=1.;
     #ifdef GROUND
       float patchNoise=n(p.xz*1.6);
       float a=smoothstep(.18,.82,tint.r+.6*(patchNoise-.5));
       vec2 crd=p.xz*.385+vec2(sin(p.x*.88+p.z*.53),cos(p.z*.62+p.x*.37))*.055;
       vec3 trail=tile(crd,vec2(0.,.5));
       vec3 cover=tile(crd*.95,vec2(0.));
       col=mix(cover*vec3(.72,.9,.76),trail,a)*tint.g;
       float fleck=dot(col,vec3(.29,.6,.11));
       float water=smoothstep(.6,.77,patchNoise*.37+n(p.xz*.65)*.58+tint.b*.3)*a;
       spec=1.-.42*water;
       col=mix(col,vec3(.18,.24,.27)+.11*fleck,water*.7);
     #endif
     #ifdef BARK
       col=tile(vec2(st.x,st.y),vec2(.5))*tint;
     #endif
     #ifdef ROCK
       vec3 N=abs(normalize(norm));vec2 uvRock=N.y>.58?p.xz:(N.z>.6?p.xy:p.zy);
       col=tile(uvRock*.48,vec2(.5,0.))*tint;
     #endif
     #ifdef PINE
       float ink=texture2D(needles,st).r;
       if(ink>.54)discard;
       col*=.57+ink*.92;
     #endif
     #ifdef HERB
       col*=.24+.76*st.y;
     #endif
     #ifdef PLAIN
       col*=.75+.21*n(p.xy*5.+p.z*7.)+.09*n(p.xz*35.);
     #endif
     #ifdef WATER
       float ring=sin(length(p.xz-vec2(303.,-273.))*6.-time*2.3+n(p.xz*.8)*4.);
       float ripple=n(p.xz*vec2(3.,18.)+time*.55);
       col*=.66+.51*ripple+.17*ring;
       spec=.25+.21*ripple+.12*ring;
     #endif
     #ifdef LIT
       spec=.0;
     #endif
     gl_FragColor=vec4(col,spec);
    }`,
    }));
  };
  const fullScene = new T.Scene(),
    screen = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const post = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: U,
    vertexShader: `varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
 varying vec2 coord;
 uniform mat4 invVP,torchVP;
 uniform sampler2D worldTex,zTex,shadowMapHW,noiseTex;
 uniform float power,pulse,time,danger,nearSignal,first,inside,surge,dawn,mist;
 uniform vec3 grade,flood;
 uniform vec3 playerBase,eye,lamp,beam,moon,beacon,signal,towerWorld,station,signalWorld;
 uniform vec2 grainScale;
 float n(vec2 p){return texture2D(noiseTex,p/256.).r;}
 float fbm(vec2 p){
   mat2 rot=mat2(1.62,1.23,-1.23,1.62);
   return .5*n(p)+.26*n(rot*p)+.15*n(rot*rot*p)+.09*n(rot*rot*rot*p);
 }
 float sat(float a){return clamp(a,0.,1.);}
 vec3 night(vec3 r){
   float h=sat(r.y);
   vec2 c=r.xz/(max(r.y,0.)+.14)*1.8+vec2(time*.006,0.);
   float m=length(r-moon);
   float layer=fbm(c*1.6);
   float veil=smoothstep(.35,.69,layer*.8+.2*n(c*19.));
   vec3 sky=mix(vec3(.29,.455,.582),vec3(.018,.055,.119),smoothstep(-.13,.65,h));
   sky+=vec3(.08,.14,.21)*exp(-m*3.4);
   sky=mix(sky,sky*.49+vec3(.014,.024,.04),veil*.87);
   sky+=vec3(.039,.087,.133)*smoothstep(.38,.6,layer)*exp(-m*2.);
   vec3 starCell=floor(r*460.);
   float star=step(.994,n(starCell.xy+starCell.z*vec2(7.,37.)))*sat(1.-length(fract(r*460.)-.5)*2.4);
   sky+=.46*star*smoothstep(.14,.44,h)*(1.-veil);
   sky+=vec3(.22,.44,.6)*exp(-m*13.)+vec3(.14,.26,.32)*exp(-abs(m-.052)*58.);
   if(m<.055){
     vec2 q=(r.xy-moon.xy)*80.;
     float pitted=.27*fbm(q)+.16*n(q*2.7)+.12*n(q*6.);
     vec3 disc=vec3(.87,1.07,1.2)-pitted*vec3(.78,.55,.36)+.13*smoothstep(.033,.054,m);
     sky=mix(sky,disc,1.-smoothstep(.05,.054,m));
   }
   sky=mix(sky,vec3(.93,.25,.13)*(.6+.33*layer)+sky*vec3(.75,.17,.12),surge);
   sky=mix(sky,vec3(1.12,.81,.59)*(.72+.3*layer)+.32*sky,dawn);
   return sky;
 }
 float beamShadow(vec3 p){
    vec4 q=torchVP*vec4(p,1.);
    vec3 uv=q.xyz/q.w*.5+.5;
    if(q.w<.2 || max(abs(uv.x-.5),abs(uv.y-.5))>.498 || uv.z>1.)return 1.;
    float z=uv.z-.00035;
    vec2 d=vec2(.00092,.00082);
    return .25*(step(z,texture2D(shadowMapHW,uv.xy+d).r)+step(z,texture2D(shadowMapHW,uv.xy-d).r)+
         step(z,texture2D(shadowMapHW,uv.xy+vec2(d.x,-d.y)).r)+step(z,texture2D(shadowMapHW,uv.xy+vec2(-d.x,d.y)).r));
 }
 // Integrate only the length of the beam between the camera and the
 // visible surface. Each sample is checked against the flashlight depth map.
 float scatter(vec3 ray,float stopAt){
   float align=dot(ray,beam);
   if(align<.47 || power<.01)return 0.;
   vec3 v=eye-lamp;
   float k=dot(v,beam);
   float start=max(0.,(.045-k)/align);
   float len=min(stopAt,(21.-k)/align)-start;
   if(len<=0.)return 0.;
   float haze=0.;
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   float taps=grainScale.x<860.?6.:12.;
   for(int i=0;i<12;i++){
     if(float(i)>=taps)break;
     float s=(float(i)+jitter)/taps;
     float t=start+len*s*s;
     float h=k+t*align;
     vec3 d=v+t*ray-h*beam;
     float spread=dot(d,d)/(.0025+h*h*.041);
     if(spread<1.45){
       vec4 proj=torchVP*vec4(eye+t*ray,1.);
       vec3 uv=proj.xyz/proj.w*.5+.5;
       float vis=step(uv.z-.0005,texture2D(shadowMapHW,uv.xy).r);
       haze+=vis*(.6*exp(-spread*6.)+.4*(1.-smoothstep(.22,1.43,spread)))*s*exp(-h*.124)/(.12+h*.57);
     }
   }
   return haze*len*2./taps*mix(1.01,.084,first);
 }
 vec3 lightGlow(vec3 light,vec3 tint,float scale,float radius){
   if(light.z<0. || light.z>=1. || light.x<0. || light.x>1. || light.y<0. || light.y>1.)return vec3(0.);
   vec2 delta=(coord-light.xy)*vec2(grainScale.x/grainScale.y,1.);
   float d=length(delta)/radius;
   if(d>9.)return vec3(0.);
   float visible=step(light.z-.000015,texture2D(zTex,light.xy).r);
   return visible*scale*(tint*(exp(-d*.73)*.69+exp(-d*3.5)*1.65)+vec3(1.)*(1.-smoothstep(.04,.36,d)));
 }
 void main(){
   float depth=texture2D(zTex,coord).r;
   vec4 world=invVP*vec4(coord*2.-1.,depth*2.-1.,1.);
   vec3 p=world.xyz/world.w;
   vec3 view=p-eye;
   float dist=length(view);
   vec3 ray=normalize(view);
   vec3 normal=normalize(cross(dFdx(view),dFdy(view)));
   vec3 color;
   if(depth>=.9999999){color=night(ray);}
   else{
     vec4 albedo=texture2D(worldTex,coord);
     float alb=dot(albedo.rgb,vec3(.27,.54,.19));
     float key=max(0.,dot(normal,moon));
     float edge=pow(1.-sat(dot(normal,-ray)),3.);
     vec3 tint=mix(albedo.rgb,vec3(alb),.44);
     float openSky=.56+.44*n(p.xz*.3+.03*p.y);
     color=tint*(vec3(.066,.124,.18)+vec3(.23,.375,.47)*key*openSky);
     color+=vec3(.049,.088,.144)*edge*openSky;
     float sheen=pow(sat(dot(ray,reflect(moon,normal))),10.);
     if(albedo.a<.97)color+=vec3(.32,.59,.73)*sheen*(1.-albedo.a)*1.3;
     vec3 torchVec=p-lamp;
     float dl=length(torchVec);
     float cosA=dot(beam,torchVec)/max(dl,.01);
     if(power>.01 && cosA>.872 && dl<31.){
       float fall=(smoothstep(.938,.986,cosA)+.13*smoothstep(.872,.97,cosA)+.7*smoothstep(.979,.999,cosA));
       float strength=power*fall*(1.-smoothstep(15.,31.,dl))*beamShadow(p);
       float facing=sat(dot(normal,-torchVec/max(.01,dl)));
       color+=mix(tint,vec3(alb),.45)*vec3(.83,1.,1.11)*strength*(.4+.83*facing)*3.15/(1.+dl*dl*.032);
     }
     if(inside>.5){
       vec3 roof=vec3(0.,2.92,0.);
       roof.x=eye.x>1300.?1450.:1200.;
       roof.z=floor((p.z+3.)/6.)*6.;
       color+=vec3(1.,.38,.16)*tint*2.4*exp(-length(p-roof)*.57);
       color+=vec3(.09,.37,.4)*tint*1.9*exp(-length(p-flood)*.38);
     }
     color+=vec3(.87,.40,.16)*tint*2.3*exp(-length(p-station)*.48);
     color+=vec3(.13,.86,.76)*tint*nearSignal*2.*exp(-length(p-signalWorld)*1.1);
     color+=vec3(.85,.008,.014)*pulse*.46*exp(-length(p-towerWorld)*.45);
     if(albedo.a<.12) color=albedo.rgb;
     if(first<.5 && p.y-playerBase.y<.16)color*=1.-.76*exp(-dot(p.xz-playerBase.xz,p.xz-playerBase.xz)*3.);
     // A bank of cold mist collects in low ground. Upper branches stay
     // silhouetted against the clouds as the player moves through the layers.
     vec2 drift=vec2(time*.052,-time*.021);
     float range=min(dist,52.);
     vec3 air=eye+ray*range*.69;
     float bank=fbm(vec2(air.x*.076+air.z*.04,air.z*.048+air.y*.31)+drift);
     float low=exp(-max(0.,air.y-eye.y+1.1)*.177);
     float fog=1.-exp(-dist*(.005+.006*low+bank*low*.017));
     fog=clamp(fog*mist,0.,1.)*(1.-.78*inside);
     float glow=pow(sat(dot(moon,ray)),9.);
     vec3 fogColor=mix(vec3(.133,.285,.41),vec3(.36,.57,.72),glow)*(.66+.42*bank);
     color=mix(color,fogColor,fog);
     color+=vec3(.17,.29,.36)*(1.-inside)*(.11+.89*smoothstep(.39,.78,bank))*low*smoothstep(3.,25.,dist)*(.67+glow);
     color=mix(color,color*vec3(1.5,.37,.23)+vec3(.51,.05,.02)*fog,surge);
     color+=dawn*(tint*vec3(1.2,.83,.51)*(.38+.63*openSky)+fog*vec3(.49,.33,.19));
     if(dist>119.)color=mix(color,night(ray),smoothstep(119.,205.,dist));
   }
   color*=grade;
   color+=vec3(.65,.89,1.)*scatter(ray,dist)*power;
   // Compress bright surfaces at close range without washing out the fog.
   vec3 peak=max(color-.72,vec3(0.));
   if(depth<.9999999) color=min(color,vec3(.72))+.28*(1.-exp(-peak*3.57));
   color+=lightGlow(beacon,vec3(1.,.026,.075),pulse,.022);
   color+=lightGlow(signal,vec3(.15,1.,.78),nearSignal,.012);
   vec2 edgeUV=(coord-.5)*1.55;
   float edge=dot(edgeUV,edgeUV);
   color*=1.-.43*edge;
   color+=vec3(.24,.005,.016)*danger*edge;
   color+=.014*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
   gl_FragColor=vec4(color,1.);
 }`,
  });
  fullScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
  const tmp = new V();
  function project(src, out) {
    tmp.copy(src).project(camera);
    out.copy(tmp).multiplyScalar(0.5).addScalar(0.5);
  }
  function size(scale) {
    const w = innerWidth,
      h = innerHeight;
    camera.aspect = w / h;
    camera.fov = w < h ? 71 : 59;
    camera.updateProjectionMatrix();
    const ratio = Math.min(scale, devicePixelRatio, Math.sqrt(1850000 / (w * h)));
    const dw = Math.round(w * ratio),
      dh = Math.round(h * ratio);
    renderer.setSize(dw, dh, false);
    frame.setSize(dw, dh);
    U.grainScale.value.set(dw, dh);
  }
  function draw(state) {
    const { time, origin, dir, power, first, beacon, station, signal, threat } = state;
    camera.updateMatrixWorld(true);
    U.invVP.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    U.time.value = time;
    U.power.value = power;
    U.danger.value = threat;
    U.surge.value=state.surge||0;
    U.dawn.value=state.dawn||0;
    U.inside.value=state.player.x>800?1:0;
    U.flood.value.copy(signal||station);
    const tints=[[1.12,.9,.99],[.94,1.05,1.02],[.76,1.09,1.04],[1.44,.85,.69],[1,1,1],
       [1.04,.88,1.05],[1.19,.93,.82],[.91,1.03,.88],[1.09,1.14,1.09]];
    const district=U.inside.value?4:HW.zone(state.player.x,state.player.z);
    tmp.fromArray(tints[district]);
    U.grade.value.lerp(tmp,.045);
    U.mist.value+=(([1.3,1,1.28,.8,1,.91,1.12,1.03,1.36][district])-U.mist.value)*.04;
    U.first.value = first ? 1 : 0;
    U.playerBase.value.copy(state.player);
    U.lamp.value.copy(origin);
    U.beam.value.copy(dir);
    U.towerWorld.value.copy(beacon);
    U.station.value.copy(station);
    U.pulse.value = 0.47 + 0.53 * Math.pow(0.5 + 0.5 * Math.cos(time * 2.9), 2);
    project(beacon, U.beacon.value);
    U.nearSignal.value = 0;
    if (signal) {
      U.nearSignal.value =
        (0.54 + 0.46 * Math.sin(time * 4.5) ** 2) *
        Math.min(1, Math.max(0, (34 - camera.position.distanceTo(signal)) * 0.075));
      U.signalWorld.value.copy(signal);
      project(signal, U.signal.value);
    }
    if (power > 0) {
      lampCamera.position.copy(origin);
      lampCamera.lookAt(tmp.copy(origin).add(dir));
      lampCamera.updateMatrixWorld(true);
      U.torchVP.value.multiplyMatrices(lampCamera.projectionMatrix, lampCamera.matrixWorldInverse);
      renderer.setRenderTarget(shadow);
      scene.overrideMaterial = depthMat;
      renderer.render(scene, lampCamera);
      scene.overrideMaterial = null;
    }
    renderer.setRenderTarget(frame);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(fullScene, screen);
  }
  return { draw, size, canvas, renderer };
};
