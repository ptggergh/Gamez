'use strict';
HW.buildForest = function () {
  const { T, V, scene, surface } = HW;
  let seed = 231067;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const rnd = (a, b) => a + (b - a) * rand(),
    sin = Math.sin,
    cos = Math.cos,
    hyp = Math.hypot,
    pi = Math.PI;
  const clamp = (v, l, h) => Math.min(h, Math.max(l, v));
  const path = (z) => -z * 0.29 - 2.4 * sin(z * 0.13) + 1.2 * sin(z * 0.28);
  const { sites, roads, zone, posts } = HW;
  const key = (x,z) => Math.floor(x/48)*1000+Math.floor(z/48);
  const roadIndex = new Map();
  for (const [a,b] of roads) {
    const dx=b.x-a.x, dz=b.z-a.z, inv=1/(dx*dx+dz*dz);
    for(let i=Math.floor((Math.min(a.x,b.x)-8)/48);i<=Math.floor((Math.max(a.x,b.x)+8)/48);i++)
      for(let j=Math.floor((Math.min(a.z,b.z)-8)/48);j<=Math.floor((Math.max(a.z,b.z)+8)/48);j++) {
        const k=i*1000+j;
        if(!roadIndex.has(k)) roadIndex.set(k,[]);
        roadIndex.get(k).push({a,dx,dz,inv});
      }
  }
  const gap=(x,z)=>{
    let d=z>-80&&z<14?Math.abs(x-path(z)):100;
    const edges=roadIndex.get(key(x,z));
    if(edges)for(const {a,dx,dz,inv} of edges){
      const u=x-a.x,v=z-a.z,f=clamp((u*dx+v*dz)*inv,0,1);
      d=Math.min(d,Math.sqrt((u-f*dx)**2+(v-f*dz)**2));
    }
    return d;
  };
  function ground(x, z) {
    const outer=clamp((x*x+z*z-7000)/35000,0,1);
    const swell = 8*sin(.022*x+.008*z)+6*cos(.028*z)+5*sin(.032*x-.037*z);
    const ridge=16*Math.exp(-(((x+285)/110)**2+(z/112)**2));
    const pit=Math.hypot(x+310,z-308);
    const quarry=pit<150 ? -17*(1-clamp(pit/150,0,1))+1.1*sin(pit*.29) : 0;
    const rolling = 1.2*sin(.095*x+z*.08)+.8*sin(.045*x-z*.118)+.72*cos(.132*x+z*.235)
      +.19*sin(x*.69+z*.32)*sin(z*.55);
    const mound = 10*Math.exp(-(((x-23)*.036)**2+((z+76)*.044)**2));
    const rim = Math.max(0,Math.max(Math.abs(x),Math.abs(z))-448)*.45;
    const trail = clamp((Math.abs(x-path(z))-2)*.083,0,1);
    return mound+rim+outer*(swell+ridge+quarry)+(.32+trail*.73)*rolling*clamp((x*x+z*z)/240,0,1)+.33*trail;
  }
  const mast = { x:23,z:-76 }, station = { x:20,z:-66 };
  const camps = [[-35,24],[64,65],[-72,-61],[35,-83],[-11,315],[10,321],[-6,331],[7,336],
     [-221,144],[198,235],[-112,-362],[404,-82],[-389,-188],[327,401]];
  const radios = sites.slice(0,6).map(s=>[s.x,s.z]);
  const clearings = [...camps.map(c=>[...c,6]), ...sites.slice(0,8).map(p=>[p.x,p.z,p.r]),
    [20,-66,7],[23,-76,5],...posts.map(p=>[p.x,p.z,4])];
  const cells=new Map();
  for(const [x,z,r] of clearings) {
    for(let i=Math.floor((x-r-14)/48); i<=Math.floor((x+r+14)/48);i++)
      for(let j=Math.floor((z-r-14)/48); j<=Math.floor((z+r+14)/48);j++){
        const k=i*1000+j;
        if(!cells.has(k)) cells.set(k,[]);
        cells.get(k).push({x,z,r,y:ground(x,z)});
      }
  }
  const empty=[];
  function land(x,z) {
    if(x>800) return 0;
    let y=ground(x,z);
    for(const p of cells.get(key(x,z))||empty){
      const d=Math.sqrt((p.x-x)**2+(p.z-z)**2);
      if(d>p.r+12)continue;
      const u=clamp((d-p.r)/12,0,1);
      y+= (p.y-y)*(1-u*u*(3-2*u));
    }
    return y;
  }
  const clear=(x,z)=>(cells.get(key(x,z))||empty).some(p=>(x-p.x)**2+(z-p.z)**2<p.r*p.r);
  HW.height=land;
  const obstacles=[], walls=[];
  let owner=null;
  const emit=(x,z,r)=>(owner?owner.solids:obstacles).push({x,z,r});
  const unit = [1, 1, 1],
    yAxis = new V(0, 1, 0);
  class Batch {
    constructor(kind) {
      this.kind = kind;
      this.p = [];
      this.c = [];
      this.u = [];
      this.i = [];
    }
    pt(v, c, u, t) {
      this.p.push(v.x, v.y, v.z);
      this.c.push(c[0], c[1], c[2]);
      this.u.push(u, t);
    }
    quad(a, b, c, d, tint = unit, u0 = 0, v0 = 0, u1 = 1, v1 = 1) {
      const i = this.p.length / 3;
      this.pt(a, tint, u0, v0);
      this.pt(b, tint, u1, v0);
      this.pt(c, tint, u1, v1);
      this.pt(d, tint, u0, v1);
      this.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
    }
    tube(a, b, r, R, c = unit, N = 6) {
      const d = b.clone().sub(a),
        len = d.length();
      const across = new V().crossVectors(d, Math.abs(d.y) > len * 0.93 ? new V(1, 0, 0) : yAxis).normalize();
      const up = new V().crossVectors(d, across).normalize();
      let v0, v1;
      for (let j = 0; j <= N; j++) {
        const ang = (j / N) * 2 * pi;
        const dir = across.clone().multiplyScalar(cos(ang)).addScaledVector(up, sin(ang));
        const v2 = a.clone().addScaledVector(dir, r),
          v3 = b.clone().addScaledVector(dir, R);
        if (j) this.quad(v0, v2, v3, v1, c, ((j - 1) / N) * 3 * r, 0, (j / N) * 3 * r, len * 0.51);
        v0 = v2;
        v1 = v3;
      }
    }
    cube(x, y, z, w, h, d, c) {
      const pts = Array.from(
        { length: 8 },
        (_, i) => new V(x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2),
      );
      for (const side of [
        [0, 1, 3, 2],
        [1, 5, 7, 3],
        [4, 0, 2, 6],
        [5, 4, 6, 7],
        [6, 2, 3, 7],
        [0, 4, 5, 1],
      ])
        this.quad(...side.map((i) => pts[i]), c, 0, 0, Math.max(d, w) * 0.5, h * 0.5);
    }
    mesh(shadows = false) {
      if (!this.i.length) return;
      const geom = new T.BufferGeometry();
      for (const [k, v, n] of [
        ['position', this.p, 3],
        ['color', this.c, 3],
        ['uv', this.u, 2],
      ])
        geom.setAttribute(k, new T.Float32BufferAttribute(v, n));
      geom.setIndex(this.i);
      if (this.kind === 'ROCK') geom.computeVertexNormals();
      const mesh = new T.Mesh(geom, surface(this.kind));
      if (shadows) mesh.layers.enable(1);
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
      if(owner) owner.meshes.push(mesh);

      this.p = this.i = this.u = this.c = null;
      return mesh;
    }
  }
  const bark = new Batch('BARK'), stone=new Batch('ROCK'), props=new Batch('PLAIN');
  const treeUV = [
    [7, 222, 380],
    [390, 578, 758],
    [770, 956, 1114],
    [1120, 1335, 1530],
  ];
  function tree(x,z,h,type,full) {
    const { pineBatch, bark } = owner;
    const y = land(x, z) - 0.3,
      r = h * rnd(0.014, 0.022);
    const a = rnd(0, pi),
      lean = rnd(-0.055, 0.055) * h;
    const crownBottom = type === 3 || type === 1 ? Math.min(0.2 * h, 3.1) : rnd(0.05, 0.18) * h;
    const [left, center, right] = treeUV[type];
    const scale = ((h - crownBottom) / 1002) * rnd(0.84, 1.19);
    const base = new V(x, y, z);
    const top = new V(x + lean, y + h, z + lean * 0.42);
    const shade = rnd(0.75, 1.27);
    const kind=zone(x,z), burnt=kind===3 || kind===6 && rand()<.55;
    for (let k = 0; k < (burnt?0:2); k++) {
      const angle = a + k * pi * 0.5;
      const ax = new V(cos(angle), 0, sin(angle)).multiplyScalar(scale);
      const foot = base.clone().lerp(top, crownBottom / h);
      const tint = kind===8?[.31*shade,.4*shade,.36*shade]:[.117*shade,.18*shade,.153*shade];
      pineBatch.quad(
        foot.clone().addScaledVector(ax, left - center),
        foot.clone().addScaledVector(ax, right - center),
        top.clone().addScaledVector(ax, right - center),
        top.clone().addScaledVector(ax, left - center),
        tint,
        left / 1536,
        0.012,
        right / 1536,
        0.992,
      );
    }
    emit(x,z,r*.91);
    const tint=burnt?[.26,.22,.19]:kind===8?[2.1,2.05,2.15]:unit;
    bark.tube(base,base.clone().lerp(top,burnt?.96:.74),r,(burnt?.13:.36)*r,tint,6);
    if(!full && !burnt)return;
    for (let i = 0; i < 3; i++) {
      const ang = a + i * 2.09;
      bark.tube(
        new V(x, y + rnd(0.55, 1.06), z),
        new V(x + cos(ang) * r * 2.8, y + 0.2, z + sin(ang) * r * 2.8),
        r * 0.65,
        0.025,
        unit,
        4,
      );
    }
    for (let i = 0; i < (burnt?7:4); i++) {
      const start = base.clone().lerp(top, burnt?rnd(.32,.9):rnd(.13,.41));
      const ang = a + i * 2.4;
      const l = rnd(0.36, 1.95);
      const mid = start.clone().add(new V(cos(ang) * l, burnt?rnd(.15,1.4):-rnd(.1,.62), sin(ang) * l));
      bark.tube(start, mid, r * 0.21, 0.021, unit, 4);
      if (i % 2 === 0)
        bark.tube(
          mid,
          mid.clone().add(new V(cos(ang + 0.45) * 0.56, 0.06, sin(ang + 0.45) * 0.56)),
          0.029,
          0.004,
          unit,
          3,
        );
    }
  }
  // Two receding rows of old trunks frame the trail on arrival.
  const sentinels = [
    [-3.2, -1.1, 21, 2],
    [5.6, -2.1, 18, 2],
    [-3.5, -5, 21, 0],
    [7.8, -5.4, 25, 0],
    [-4.4, -10, 17, 0],
    [9.9, -12, 21, 2],
    [-7, -18, 26, 1],
    [13, -19, 21, 3],
    [-8, -25, 15, 0],
    [16, -27, 21, 1],
    [-4, 5, 18, 3],
    [6, 6, 21, 1],
  ];
  const baseStone=stone;
  const ico = new T.IcosahedronGeometry(1, 0).attributes.position;
  function rock(x, z, s, solid) {
    const stone = owner?.stone || baseStone;
    const y = land(x, z),
      h = s * rnd(0.48, 0.94),
      t = rnd(0.4, 1);
    const idx = stone.p.length / 3;
    const tilt = rnd(-0.33, 0.33);
    if (!s) return;
    for (let i = 0; i < ico.count; i++) {
      const a = ico.getX(i),
        b = ico.getY(i),
        c = ico.getZ(i);
      stone.pt(new V(x + s * (a + tilt * b), y + (b + tilt * a) * h, z + c * s * 0.87), [t, t, t], 0, 0);
      stone.i.push(idx + i);
    }
    if (solid) emit(x, z, 0.8 * s);
  }
  for (const r of [
    [-2.25, 1.27, 0.67],
    [3.43, 1.26, 0.85],
    [3.1, 1.51, 0.32],
    [-2.43, -2.6, 0.46],
    [5, -7.1, 1.31],
    [-1.75, -6.25, 0.32],
    [3.8, -11.5, 0.51],
  ])
    rock(...r, true);
  for (let i = 0; i < 440; i++) {
    const z = rnd(-89, 88),
      x = path(z) + rnd(-2.9, 2.9);
    rock(x, z, rnd(0.02, 0.1) * (hyp(x, z) < 0.69 ? 0 : 1), false);
  }
  const baseBark=bark;
  function fallen(x, z, len, angle, r) {
    const bark=owner?.bark||baseBark;
    const a = new V(x, land(x, z) + r * 0.7, z);
    const b = new V(x + cos(angle) * len, 0, z + sin(angle) * len);
    b.y = land(b.x, b.z) + r * 0.64;
    bark.tube(a, b, r, r * 0.78, unit, 8);
    for (let j = 0; j < 4; j++) {
      const p = a.clone().lerp(b, rnd(0.1, 0.92));
      const tip = p.clone().add(new V(rnd(-0.55, 0.55), rnd(0.24, 0.84), rnd(-0.6, 0.6)));
      bark.tube(p, tip, r * 0.32, 0.011, unit, 5);
    }
    if(!owner)for (const p of [a, b])
      props.tube(
        p,
        p.clone().addScaledVector(b.clone().sub(a).normalize(), p === a ? -0.05 : 0.05),
        r * (p === a ? 0.97 : 0.74),
        0.001,
        [0.36, 0.27, 0.19],
        9,
      );
  }
  fallen(-4.1, -0.5, 3.05, -0.38, 0.25);
  fallen(4.45, -2.22, 3.45, 0.97, 0.19);
  // Broken up by cell, so distant understory can be culled as one batch.
  function tuft(batch, x, z, s, fern) {
    const y = land(x, z) - 0.045;
    const base = new V(x, y, z);
    const bright = rnd(0.54, 1.32);
    const col = [0.17 * bright, 0.31 * bright, 0.19 * bright];
    for (let k = 0; k < (fern ? 8 : 5); k++) {
      const a = k * 2.4 + x + z;
      const d = new V(cos(a), 0, sin(a)),
        across = new V(-d.z, 0, d.x);
      const start = base.clone().addScaledVector(d, rnd(0.01, 0.14));
      const h = s * rnd(0.58, 1.32),
        w = h * (fern ? 0.059 : 0.066);
      const mid = start.clone().addScaledVector(d, h * (fern ? 0.45 : 0.17));
      mid.y += h * 0.66;
      const tip = start.clone().addScaledVector(d, h * (fern ? 1.07 : 0.38));
      tip.y += h * (fern ? 0.75 : 1);
      batch.quad(
        start.clone().addScaledVector(across, -w),
        start.clone().addScaledVector(across, w),
        tip,
        mid.clone().addScaledVector(across, -w * 0.67),
        col,
      );
      if (!fern) continue;
      for (let l = 1; l < 5; l++) {
        const q = mid.clone().lerp(tip, (l - 1) * 0.21);
        q.y -= 0.012 * h;
        for (let side of [-1, 1]) {
          const leaf = q
            .clone()
            .addScaledVector(across, side * h * (0.28 - l * 0.04))
            .addScaledVector(d, 0.146 * h);
          leaf.y += h * rnd(-0.026, 0.06);
          batch.quad(
            q,
            q.clone().addScaledVector(d, 0.09 * h),
            leaf,
            leaf.clone().addScaledVector(d, -0.02 * h),
            col,
          );
        }
      }
    }
  }
  // Build the nearest tiles first. Each owns its geometry and collision data.
  const tiles=new Map();
  function generate(i,j){
    const k=i*1000+j;
    seed=(Math.imul(i,73856093)^Math.imul(j,19349663)^140559)>>>0;
    const tile=owner={i,j,meshes:[],solids:[],pineBatch:new Batch('PINE'),bark:new Batch('BARK'),stone:new Batch('ROCK')};
    tiles.set(k,tile);
    const terrain=new T.PlaneGeometry(48,48,40,40);
    terrain.rotateX(-pi/2);
    terrain.translate((i+.5)*48,0,(j+.5)*48);
    const pts=terrain.attributes.position, cl=[];
    for(let n=0;n<pts.count;n++){
      const x=pts.getX(n), z=pts.getZ(n), d=gap(x,z);
      pts.setY(n,land(x,z));
      cl.push(clamp((2.55+.33*cos(z*1.27)-d)*.8,0,1),rnd(.76,1),.63+.34*sin(z*1.8+x*.81));
    }
    terrain.setAttribute('color',new T.Float32BufferAttribute(cl,3));
    const earth=new T.Mesh(terrain,surface('GROUND'));
    scene.add(earth); tile.meshes.push(earth);
    for(const t of sentinels)if(key(t[0],t[1])===k)tree(...t,true);
    const area=zone(i*48+24,j*48+24);
    const density=[62,42,49,53,70,51,36,72,89][area];
    for(let n=0;n<density;n++){
      const x=(i+rand())*48,z=(j+rand())*48;
      if(clear(x,z)||x*x+z*z<64||gap(x,z)<rnd(2.65,4.6))continue;
      let h=rnd(10.5,26);
      if(area===3)h*=.75;
      if(area===8)h*=1.24;
      if(z<0&&z>-86&&x/(4-z)>-.23&&x/(4-z)<.51){
        h=Math.min(h,(4-z)*(.25+.042*sin(.51*x))-land(x,z));
        if(z>-28||h<5.5||rand()<.44)continue;
      }
      if(tile.solids.some(t=>(t.x-x)**2+(t.z-z)**2<5.4))continue;
      tree(x,z,h,Math.floor(rand()*4),rand()<.34);
    }
    for(let n=0;n<(area===6?55:17);n++){
      const x=(i+rand())*48,z=(j+rand())*48;
      if(clear(x,z)||gap(x,z)<3||x*x+z*z<80)continue;
      const r=rnd(.19,area===6?2.6:1.58);
      rock(x,z,r,r>.63);
      if(n<3&&gap(x,z)>6)fallen(x,z,rnd(2,5),rnd(0,6.28),rnd(.11,.3));
    }
    tile.trunks=tile.bark.mesh(true); tile.pineBatch.mesh(); tile.rocks=tile.stone.mesh(true);
    owner=null;
  }
  function undergrowth(tile){
    const {i,j}=tile;
    seed=(Math.imul(i,57121)^Math.imul(j,241167)^8965)>>>0;
    owner=tile;
    const grass=new Batch('HERB');
    for(let n=0;n<670;n++){
      const x=(i+rand())*48,z=(j+rand())*48;
      if(gap(x,z)<1.65||clear(x,z))continue;
      tuft(grass,x,z,rnd(.15,.63),n%35===0);
    }
    tile.grass=grass.mesh()||true;
    owner=null;
  }
  function stream(pos,detail,instant=false){
    if(pos.x>800)return;
    const a=Math.floor(pos.x/48), b=Math.floor(pos.z/48);
    const radius=detail<.8?3:4;
    for(const [k,tile] of tiles){
      const d=Math.max(Math.abs(tile.i-a),Math.abs(tile.j-b));
      if(d>radius){
        for(const m of tile.meshes){scene.remove(m);m.geometry.dispose()}
        tiles.delete(k);
      }else {
        if(tile.grass?.isMesh)tile.grass.visible=d<=1;
        if(tile.trunks)tile.trunks.visible=d<=(detail<.8?2:3);
        if(tile.rocks)tile.rocks.visible=d<=2;
      }
    }
    let budget=instant?100:1;
    for(let d=0;d<=radius;d++)for(let i=a-d;i<=a+d;i++)for(let j=b-d;j<=b+d;j++){
      if(Math.max(Math.abs(i-a),Math.abs(j-b))!==d)continue;
      const k=i*1000+j;
      if(!tiles.has(k)){
        if(budget<=0&&d>1)return;
        generate(i,j);
        budget--;
      }
      const tile=tiles.get(k);
      if(d<=1&&!tile.grass)undergrowth(tile);
    }
  }
  function blocked(x,z,r=.31){
    for(const b of walls)if(Math.abs(x-b.x)<b.w+r&&Math.abs(z-b.z)<b.d+r)return true;
    for(const t of obstacles)if((x-t.x)**2+(z-t.z)**2<(r+t.r)**2)return true;
    for(let i=Math.floor((x-3)/48);i<=Math.floor((x+3)/48);i++)
      for(let j=Math.floor((z-3)/48);j<=Math.floor((z+3)/48);j++){
        const tile=tiles.get(i*1000+j);
        if(tile)for(const t of tile.solids)if((x-t.x)**2+(z-t.z)**2<(r+t.r)**2)return true;
      }
    return false;
  }
  stream({x:0,z:0},1,true);
  const verge = new Batch('HERB');
  for (let i = 0; i < 1820; i++) {
    const z = rnd(-91, 49);
    const x = path(z) + (i % 2 ? 1 : -1) * rnd(1.14, 4.95);
    if (!clear(x, z)) tuft(verge, x, z, rnd(0.13, 0.55), i % 26 === 0);
  }
  for (const p of [
    [-1.42, 0.83, 0.71],
    [3.12, 0.45, 0.6],
    [-1, -3.2, 0.6],
    [2.7, -1.5, 0.52],
  ])
    tuft(verge, ...p, true);
  verge.mesh();

  const red = [0.49, 0.16, 0.135],
    steel = [0.22, 0.235, 0.26],
    dark = [0.09, 0.086, 0.08];
  const towerBase = land(mast.x, mast.z),
    towerTop = towerBase + 21.7;
  const beacon = new V(mast.x, towerTop, mast.z);
  function leg(i, h) {
    const r = 3.15 - 0.122 * h;
    return new V(mast.x + r * (i === 0 || i === 3 ? -1 : 1), towerBase + h, mast.z + r * (i < 2 ? -1 : 1));
  }
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 4; i++) {
      const a = leg(i, j * 3),
        b = leg((i + 1) % 4, j * 3),
        c = leg((i + 1) % 4, (j + 1) * 3),
        d = leg(i, (j + 1) * 3);
      props.tube(a, d, 0.139, 0.122, j % 2 ? steel : red);
      props.tube(a, b, 0.081, 0.081, steel);
      props.tube(a, c, 0.064, 0.06, steel, 4);
      props.tube(b, d, 0.064, 0.06, steel, 4);
      if (!j) {
        props.cube(a.x, a.y, a.z, 1.1, 2.4, 1.1, steel);
        emit(a.x, a.z, 0.65);
      }
    }
  }
  props.cube(23, towerTop - 0.88, -76, 2, 0.22, 2, steel);
  props.cube(23, towerTop - 0.39, -76, 0.4, 0.87, 0.4, red);
  for (const h of [16, 19]) {
    props.cube(23, towerBase + h, -76, 4.2, 0.13, 0.12, steel);
    for (const x of [21, 25]) props.cube(x, towerBase + h, -76, 0.12, 2, 0.15, steel);
  }
  const foot = land(station.x, station.z) + 0.16;
  const p = (x, y, z) => new V(station.x + x, foot + y, station.z + z);
  const wall = [0.64, 0.6, 0.54],
    glass = [0.06, 0.082, 0.093];
  bark.cube(20, foot + 0.89, -66, 8, 4.64, 6, wall);
  for (let i = 0; i < 13; i++) bark.cube(20, foot + 0.18 + i * 0.24, -62.977, 8, 0.213, 0.135, wall);
  props.cube(20, foot + 1.25, -62.84, 1.31, 2.5, 0.12, dark);
  for (let d of [-1, 1]) {
    const x = 20 + d * 2.4;
    props.cube(x, foot + 1.65, -62.826, 1.62, 1.37, 0.1, glass);
    for (let i of [-1, 0, 1]) {
      props.cube(x + i * 0.78, foot + 1.65, -62.748, 0.072, 1.47, 0.09, steel);
      props.cube(x, foot + 1.65 + i * 0.67, -62.746, 1.65, 0.072, 0.09, steel);
    }
    props.quad(p(0, 4.9, -3.8), p(4.6 * d, 3, -3.8), p(4.6 * d, 3, 4.3), p(0, 4.9, 4.3), steel);
    props.quad(p(0, 4.88, 3), p(4.4 * d, 3, 3), p(0, 3, 3), p(0, 3, 3), [0.24, 0.19, 0.15]);
    bark.cube(20 + 3.61 * d, foot + 1.2, -62, 0.19, 4.2, 0.19);
  }
  // Cabin threshold, lamp housing, battered shutters and wooden porch.
  for (let i = 0; i < 5; i++)
    bark.cube(20, foot - 0.068, -62.93 + i * 0.266, 7.62, 0.13, 0.25, [0.73, 0.62, 0.53]);
  bark.cube(20, foot - 0.28, -61.76, 7.69, 0.44, 0.13, wall);
  bark.cube(20, foot - 0.37, -61.49, 2.77, 0.16, 0.42, wall);
  for (let d of [-1, 1]) {
    bark.cube(20 + 0.73 * d, foot + 1.32, -62.76, 0.114, 2.64, 0.14, wall);
    for (let k = 0; k < 2; k++)
      bark.cube(20 + d * (1.35 + 2.1 * k), foot + 1.62, -62.77, 0.327, 1.55, 0.078, wall);
    for (let k = 0; k < 8; k++)
      bark.cube(20 + d * (1.5 + 0.29 * k), foot + 0.47, -61.91, 0.059, 0.94, 0.058, wall);
    bark.cube(20 + d * 2.55, foot + 0.98, -61.91, 2.31, 0.108, 0.141, wall);
  }
  props.cube(20.46, foot + 1.15, -62.728, 0.097, 0.16, 0.08, [0.58, 0.49, 0.3]);
  props.cube(20, foot + 3.02, -62.64, 0.68, 0.135, 0.6, dark);
  const porch = p(0, 2.79, 3.37);
  props.cube(porch.x, porch.y, porch.z, 0.36, 0.28, 0.32, [0.96, 0.82, 0.37]);
  for (const [x, z] of camps) {
    walls.push({x:x-2,z,w:1.52,d:1.84});
    const y = land(x, z),
      point = (a, b, c) => new V(x + a, y + b, z + c);
    for (const d of [-1, 1]) {
      const a = point(-2 + d * 1.8, -0.4, 2),
        b = point(-2, 2.4, 2),
        c = point(-2, 2.4, -2),
        e = point(-2 + d * 1.8, -0.4, -2);
      props.quad(a, b, c, e, [0.42, 0.38, 0.21]);
      props.quad(a, b, point(-2 + d * 0.64, -0.4, 2), a, [0.35, 0.33, 0.19]);
      props.quad(e, c, point(-2, -0.4, -2), e, [0.38, 0.35, 0.21]);
      props.tube(b, point(-2 + d * 2.6, 0, 3.26), 0.018, 0.018, steel, 4);
    }
    for (let i = 0; i < 10; i++) rock(x + 2 + 0.85 * cos(i * 0.628), z + 0.85 * sin(i * 0.628), 0.24, false);
    for (let i = 0; i < 3; i++) props.cube(x + rnd(-1.3, 0.6), y + 0.15, z + 2.4 + i * 0.6, 0.7, 0.46, 0.5, dark);
    bark.cube(x + 4, y + 0.68, z - 2, 0.12, 2.1, 0.12);
    bark.cube(x + 4, y + 1.53, z - 2, 1.52, 0.54, 0.11);
    fallen(x + 3, z + 2, 3, pi * 0.82, 0.205);
  }
  walls.push({x:20,z:-66,w:4,d:3.1});
  const effects=HW.buildSites({Batch,land,walls,rock});
  bark.mesh(true);
  stone.mesh(true);
  props.mesh(true);
  const flies = new T.BufferGeometry(),
    fire = [];
  for (const [x, z] of camps)
    for (let i = 0; i < 23; i++) fire.push(x + rnd(-5, 5), land(x, z) + rnd(0.4, 2.6), z + rnd(-5, 5));
  flies.setAttribute('position', new T.Float32BufferAttribute(fire, 3));
  const moths = new T.Points(flies, new T.PointsMaterial({ size: 0.052, color: 0xffefad }));
  scene.add(moths);
  const birds = [];
  for (let i = 0; i < 9; i++) {
    const wing = new T.BufferGeometry();
    wing.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [-1, 0, 0.25, -0.35, 0.14, 0.02, 0, 0, 0, 0.35, 0.14, 0.02, 1, 0, 0.25, 0, 0, 0.36],
        3,
      ),
    );
    wing.setIndex([0, 1, 5, 1, 2, 5, 2, 3, 5, 3, 4, 5]);
    const bird = new T.Mesh(wing, new T.MeshBasicMaterial({ color: 0x17191a, side: T.DoubleSide }));
    bird.scale.setScalar(i ? 0.48 : 1.04);
    scene.add(bird);
    birds.push(bird);
  }
  function animate(time, player, detail) {
    stream(player,detail);
    effects(time,player,detail);
    moths.position.set(0.36 * sin(time), 0.26 * sin(time * 1.4), 0.21 * cos(time));
    for (let i = 0; i < birds.length; i++) {
      const a = time * 0.057 + i * 35;
      birds[i].position.set(62 * cos(a) + i * 8 - 30, 23 + i * 3, 55 * sin(a) + i * 9 - 34);
      birds[i].rotation.set(0, -a, 0.15 * sin(i + time * 3.5));
    }
  }
  return { blocked, station, beacon, porch, radios, animate, stream };
};
