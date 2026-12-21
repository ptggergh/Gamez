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
  const gap = (x, z) => Math.abs(x - path(z));
  function ground(x, z) {
    const trail = gap(x, z);
    const scale = Math.min(1, hyp(x, z) * 0.056);
    const side = clamp((trail - 2) * 0.083, 0, 1);
    const rolling =
      1.2 * sin(0.095 * x + z * 0.08) +
      0.8 * sin(0.045 * x - z * 0.118) +
      0.72 * cos(0.132 * x + z * 0.235) +
      0.23 * sin(x * 0.69 + z * 0.32) * sin(z * 0.55);
    const mound = 10 * Math.exp(-(((x - 23) * 0.036) ** 2 + ((z + 76) * 0.044) ** 2));
    const rim = Math.max(0, hyp(x, z) - 111) * 0.16;
    return (
      mound +
      scale * (0.32 + (0.03 * trail) / (1 + trail) + side * 0.73) * rolling +
      0.33 * side +
      rim +
      Math.max(0, 0.8 - Math.abs(z * 0.02)) * 0.046 * sin(x * 2 + z) * sin(z * 1.4)
    );
  }
  const foundation = ground(20, -66);
  function land(x, z) {
    const natural = ground(x, z);
    // Level the site under the cabin and ease its shoulders into the hillside.
    const u = clamp(Math.max(Math.abs(x - 20) - 4.1, Math.abs(z + 66) - 3.35) / 5.6, 0, 1);
    return natural + (foundation - 0.16 - natural) * (1 - u * u * (3 - 2 * u));
  }
  HW.height = land;
  const obstacles = [],
    chunks = [];
  const emit = (x, z, r) => obstacles.push({ x, z, r });
  const mast = { x: 23, z: -76 },
    station = { x: 20, z: -66 };
  const camps = [
    [-35, 24],
    [64, 65],
    [-72, -61],
    [35, -83],
  ];
  const radios = [
    [-45, -27],
    [70, 48],
    [-84, 73],
    [111, -94],
    [-108, -98],
    [29, 110],
  ];
  const clearings = [...camps.map((c) => [...c, 6]), ...radios.map((c) => [...c, 3]), [20, -66, 8], [23, -76, 6]];
  const clear = (x, z) => clearings.some(([a, b, r]) => Math.abs(x - a) < r && hyp(x - a, z - b) < r);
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
    mesh(shadows = false, range = 0) {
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
      if (range) {
        geom.computeBoundingSphere();
        chunks.push({ mesh, range, center: geom.boundingSphere.center });
      }
      this.p = this.i = this.u = this.c = null;
      return mesh;
    }
  }
  // Catchments on either side of the valley roll into a continuous trail.
  // Tile the ground so the camera can cull terrain behind it.
  const tileSize = 48;
  const groundSeed = seed;
  for (let i = -4; i < 4; i++)
    for (let j = -4; j < 4; j++) {
      const terrain = new T.PlaneGeometry(tileSize, tileSize, 60, 60);
      terrain.rotateX(-pi / 2);
      terrain.translate((i + 0.5) * tileSize, 0, (j + 0.5) * tileSize);
      const pts = terrain.attributes.position,
        cl = [];
      for (let i = 0; i < pts.count; i++) {
        const x = pts.getX(i),
          z = pts.getZ(i),
          d = gap(x, z);
        pts.setY(i, land(x, z));
        cl.push(
          clamp((2.41 + 0.37 * cos(z * 1.27) - d) * 0.76, 0, 1),
          rnd(0.76, 1),
          0.63 + 0.34 * sin(z * 1.8 + x * 0.81),
        );
      }
      terrain.setAttribute('color', new T.Float32BufferAttribute(cl, 3));
      const earth = new T.Mesh(terrain, surface('GROUND'));
      scene.add(earth);
      terrain.computeBoundingSphere();
      chunks.push({ mesh: earth, range: 175, center: terrain.boundingSphere.center });
    }
  // Retain the same tree and item placement regardless of terrain tiling.
  seed = groundSeed;
  for (let i = 0; i < 481 * 481; i++) rand();
  const forestCells = new Map();
  const bark = new Batch('BARK'),
    stone = new Batch('ROCK'),
    props = new Batch('PLAIN');
  const treeUV = [
    [7, 222, 380],
    [390, 578, 758],
    [770, 956, 1114],
    [1120, 1335, 1530],
  ];
  const trees = [];
  function tree(x, z, h, type, full) {
    const key = Math.floor(x / 36) + ',' + Math.floor(z / 36);
    if (!forestCells.has(key)) forestCells.set(key, { pineBatch: new Batch('PINE'), bark: new Batch('BARK') });
    const { pineBatch, bark } = forestCells.get(key);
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
    for (let k = 0; k < 2; k++) {
      const angle = a + k * pi * 0.5;
      const ax = new V(cos(angle), 0, sin(angle)).multiplyScalar(scale);
      const foot = base.clone().lerp(top, crownBottom / h);
      const tint = [0.117 * shade, 0.18 * shade, 0.153 * shade];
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
    if (!full) return;
    trees.push({ x, z, r, h });
    emit(x, z, r * 0.91);
    bark.tube(base, base.clone().lerp(top, 0.74), r, 0.36 * r, unit, 7);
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
    for (let i = 0; i < 5; i++) {
      const start = base.clone().lerp(top, rnd(0.13, 0.41));
      const ang = a + i * 2.4;
      const l = rnd(0.36, 1.95);
      const mid = start.clone().add(new V(cos(ang) * l, -rnd(0.1, 0.62), sin(ang) * l));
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
  sentinels.forEach((t) => tree(...t, true));
  for (let i = 0; i < 3250; i++) {
    const x = rnd(-165, 165),
      z = rnd(-165, 165),
      d = hyp(x, z);
    if (clear(x, z) || d < 8 || gap(x, z) < rnd(2.65, 4.8)) continue;
    // Keep a long sightline across the valley towards the transmitter mast.
    const f = x / (4 - z);
    let h = rnd(10.5, 25);
    if (z < 0 && z > -85 && f > -0.23 && f < 0.5) {
      if (z > -27) continue;
      const limit = (4 - z) * (0.258 + 0.048 * sin(0.51 * x)) - land(x, z);
      h = Math.min(h, limit);
      if (h < 5.5 || rand() < 0.4) continue;
    }
    if (z < -85 && Math.abs(f - 0.22) < 0.34) h *= 0.62;
    if (trees.some((t) => Math.abs(x - t.x) < 2 && hyp(x - t.x, z - t.z) < 2.3)) continue;
    tree(x, z, h, Math.floor(rand() * 4), Math.max(Math.abs(x), Math.abs(z)) < 125);
  }
  for (let k = 0; k < 700; k++) {
    const side = k % 4,
      d = rnd(123, 169),
      u = rnd(-150, 150);
    tree(
      side < 2 ? d * (side ? 1 : -1) : u,
      side < 2 ? u : d * (side === 2 ? 1 : -1),
      rnd(10, 23),
      Math.floor(rand() * 4),
      false,
    );
  }
  for (const { pineBatch, bark } of forestCells.values()) {
    // Trunks and roots at extreme distances disappear into the low mist.
    bark.mesh(true, 127);
    pineBatch.mesh(false, 209);
  }
  forestCells.clear();
  const ico = new T.IcosahedronGeometry(1, 0).attributes.position;
  function rock(x, z, s, solid) {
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
  for (let i = 0; i < 520; i++) {
    const x = rnd(-122, 122),
      z = rnd(-122, 122);
    if (clear(x, z) || gap(x, z) < 2 || hyp(x, z) < 7) continue;
    const r = rnd(0.21, 1.67);
    rock(x, z, r, r > 0.7);
    if (i % 3 === 0) rock(x + r, z - 0.15, r * 0.57, false);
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
  function fallen(x, z, len, angle, r) {
    const a = new V(x, land(x, z) + r * 0.7, z);
    const b = new V(x + cos(angle) * len, 0, z + sin(angle) * len);
    b.y = land(b.x, b.z) + r * 0.64;
    bark.tube(a, b, r, r * 0.78, unit, 8);
    for (let j = 0; j < 4; j++) {
      const p = a.clone().lerp(b, rnd(0.1, 0.92));
      const tip = p.clone().add(new V(rnd(-0.55, 0.55), rnd(0.24, 0.84), rnd(-0.6, 0.6)));
      bark.tube(p, tip, r * 0.32, 0.011, unit, 5);
    }
    for (const p of [a, b])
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
  for (let i = 0; i < 105; i++) {
    const x = rnd(-112, 112),
      z = rnd(-112, 112);
    if (clear(x, z) || gap(x, z) < 6 || hyp(x, z) < 10) continue;
    fallen(x, z, rnd(2, 6), rnd(0, 6.28), rnd(0.11, 0.3));
  }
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
  for (let i = -5; i < 5; i++)
    for (let j = -5; j < 5; j++) {
      const tufts = new Batch('HERB');
      for (let k = 0; k < 226; k++) {
        const x = (i + rand()) * 25,
          z = (j + rand()) * 25;
        if (gap(x, z) < 1.75 || clear(x, z)) continue;
        tuft(tufts, x, z, rnd(0.16, 0.6), k % 36 === 0);
      }
      tufts.mesh(false, 54);
    }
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
    for (const { mesh, range, center } of chunks) {
      const limit = range * detail;
      mesh.visible = Math.abs(center.x - player.x) < limit && Math.abs(center.z - player.z) < limit;
    }
    moths.position.set(0.36 * sin(time), 0.26 * sin(time * 1.4), 0.21 * cos(time));
    for (let i = 0; i < birds.length; i++) {
      const a = time * 0.057 + i * 35;
      birds[i].position.set(62 * cos(a) + i * 8 - 30, 23 + i * 3, 55 * sin(a) + i * 9 - 34);
      birds[i].rotation.set(0, -a, 0.15 * sin(i + time * 3.5));
    }
  }
  return { obstacles, station, beacon, porch, radios, animate, trees };
};
