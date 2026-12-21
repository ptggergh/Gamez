'use strict';
HW.makeActors = function (world) {
  const { T, V, scene, height } = HW,
    up = new V(0, 1, 0);
  function group(parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function cloth(r, g, b, emit = false) {
    return new T.MeshBasicMaterial({ color: new T.Color().setRGB(r, g, b), opacity: emit ? 0 : 1 });
  }
  const coat = cloth(0.24, 0.29, 0.29),
    hem = cloth(0.16, 0.17, 0.17),
    pack = cloth(0.29, 0.263, 0.212),
    web = cloth(0.098, 0.105, 0.119),
    boots = cloth(0.087, 0.081, 0.074),
    pants = cloth(0.18, 0.18, 0.19),
    buckle = cloth(0.49, 0.46, 0.38),
    metal = cloth(0.275, 0.28, 0.285),
    faceMat = cloth(0.42, 0.31, 0.24),
    lens = cloth(0.82, 0.95, 1, true),
    cyan = cloth(0.27, 1, 0.81, true);
  const sphere = new T.SphereGeometry(1, 14, 11),
    box = new T.BoxGeometry();
  function mesh(parent, geometry, material, x, y, z, a = 1, b = 1, c = 1) {
    const m = new T.Mesh(geometry, material);
    m.scale.set(a, b, c);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const ball = (p, x, y, z, a, b, c, m) => mesh(p, sphere, m, x, y, z, a, b, c);
  const block = (p, x, y, z, a, b, c, m) => mesh(p, box, m, x, y, z, a, b, c);
  function tube(p, from, to, r, R, m) {
    const start = new V(...from),
      end = new V(...to),
      d = end.clone().sub(start),
      mid = end.add(start).multiplyScalar(0.5);
    const o = mesh(p, new T.CylinderGeometry(R, r, d.length(), 12), m, mid.x, mid.y, mid.z);
    o.quaternion.setFromUnitVectors(up, d.normalize());
    return o;
  }
  const explorer = group(scene),
    hips = group(explorer, 0, 0.91),
    body = group(hips);
  ball(body, 0, 0.116, 0, 0.217, 0.25, 0.159, coat);
  ball(body, 0, 0.345, -0.012, 0.247, 0.307, 0.157, coat);
  ball(body, 0, 0.51, -0.014, 0.271, 0.127, 0.158, coat);
  ball(body, 0, 0.013, 0.003, 0.233, 0.089, 0.17, hem);
  ball(body, 0, 0.029, 0.003, 0.235, 0.057, 0.171, coat);
  ball(body, 0, 0.601, -0.018, 0.202, 0.115, 0.159, hem);
  ball(body, 0, 0.618, -0.028, 0.192, 0.11, 0.145, coat);
  const head = group(body, 0, 0.61, -0.069);
  ball(head, 0, 0.119, 0, 0.115, 0.159, 0.123, faceMat);
  ball(head, 0, 0.147, 0.014, 0.125, 0.144, 0.132, web);
  ball(head, 0, 0.218, 0.003, 0.139, 0.101, 0.15, hem);
  ball(head, 0, 0.181, -0.137, 0.12, 0.022, 0.123, hem).rotation.x = -0.1;
  ball(head, 0, 0.184, 0, 0.143, 0.027, 0.145, web);
  // Weathered field pack, webbing, bedroll, canteen, side pouches.
  const bag = group(body, 0, 0.334, 0.181);
  ball(bag, 0, 0.003, 0.004, 0.236, 0.327, 0.153, pack);
  block(bag, 0, -0.028, 0.025, 0.38, 0.408, 0.184, pack);
  ball(bag, 0, 0.171, 0.046, 0.235, 0.108, 0.142, hem);
  ball(bag, 0, 0.181, 0.049, 0.237, 0.092, 0.147, pack);
  ball(bag, 0, -0.067, 0.135, 0.18, 0.144, 0.061, hem);
  block(bag, 0, -0.061, 0.166, 0.288, 0.177, 0.041, pack);
  block(bag, 0, -0.03, 0.19, 0.297, 0.024, 0.013, hem);
  tube(bag, [-0.242, -0.242, 0.029], [0.242, -0.242, 0.029], 0.081, 0.082, hem);
  tube(bag, [-0.177, 0.228, 0.008], [-0.226, 0.542, 0.064], 0.009, 0.005, web);
  for (const s of [-1, 1]) {
    tube(body, [s * 0.19, 0.6, 0.12], [s * 0.187, 0.514, -0.146], 0.031, 0.034, web);
    tube(bag, [s * 0.122, -0.256, 0.097], [s * 0.121, 0.196, 0.188], 0.017, 0.017, web);
    block(bag, s * 0.121, 0.074, 0.169, 0.041, 0.043, 0.021, buckle);
    ball(bag, s * 0.211, -0.025, 0.022, 0.065, 0.139, 0.097, hem);
    block(bag, s * 0.229, -0.017, 0.02, 0.081, 0.04, 0.171, web);
  }
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = group(hips, 0.123 * s, 0, 0.008);
    const knee = group(hip, 0, -0.423, 0);
    tube(hip, [0, 0.012, 0], [s * 0.018, -0.418, 0], 0.119, 0.083, pants);
    ball(hip, 0, -0.399, 0, 0.091, 0.108, 0.097, pants);
    block(hip, s * 0.076, -0.224, 0, 0.08, 0.161, 0.147, hem);
    tube(knee, [s * 0.014, 0.012, 0], [s * 0.024, -0.379, 0], 0.084, 0.059, pants);
    ball(knee, s * 0.019, -0.174, 0.011, 0.083, 0.169, 0.088, pants);
    const ankle = group(knee, s * 0.024, -0.379, 0);
    ball(ankle, 0, 0.019, 0, 0.081, 0.136, 0.088, boots);
    ball(ankle, 0, -0.038, -0.067, 0.083, 0.071, 0.155, boots);
    block(ankle, 0, -0.091, -0.062, 0.151, 0.038, 0.282, web);
    legs.push({ hip, knee, ankle, s });
  }
  const left = group(body, -0.218, 0.493, -0.008);
  for (const [arm, s] of [
    [left, -1],
    [group(body, 0.223, 0.493, -0.022), 1],
  ]) {
    const elbow = [s * 0.099, -0.313, s === 1 ? -0.064 : 0.055];
    const hand = s === 1 ? [0.173, -0.284, -0.346] : [-0.121, -0.601, -0.043];
    ball(arm, 0, 0, 0, 0.105, 0.111, 0.121, coat);
    tube(arm, [0, 0, 0], elbow, 0.104, 0.081, coat);
    ball(arm, ...elbow, 0.087, 0.092, 0.09, coat);
    tube(arm, elbow, hand, 0.091, 0.071, coat);
    ball(arm, ...hand, 0.065, 0.087, 0.074, boots);
  }
  const torch = group(body, 0.396, 0.209, -0.368);
  tube(torch, [0, 0, 0.105], [0, 0, -0.16], 0.034, 0.037, web);
  tube(torch, [0, 0, -0.088], [0, 0, -0.165], 0.044, 0.065, metal);
  tube(torch, [0, 0, -0.165], [0, 0, -0.196], 0.066, 0.066, web);
  const bulb = ball(torch, 0, 0, -0.197, 0.06, 0.06, 0.012, lens);
  const lampQ = new T.Quaternion(),
    forward = new V(0, 0, -1);
  function pose(pos, yaw, pitch, t, gait, walk, duck, on, visible, origin, dir) {
    explorer.visible = visible;
    if (!visible) return;
    explorer.position.copy(pos);
    explorer.rotation.y = yaw;
    const rock = Math.sin(gait),
      breath = Math.sin(t * 1.79);
    hips.position.y = 0.884 - 0.39 * duck + 0.032 * walk * Math.abs(rock) + 0.006 * breath;
    body.rotation.set(
      -0.08 - duck * 0.37 - 0.07 * walk + 0.009 * breath,
      0.04 - 0.09 * walk * rock,
      0.027 * walk * rock,
    );
    head.rotation.set(pitch * 0.54 + 0.06 + duck * 0.19, -0.17 + 0.054 * Math.sin(t * 0.71), 0.018 * breath);
    left.rotation.x = rock * walk * 0.48 + 0.06;
    for (const { hip, knee, ankle, s } of legs) {
      const swing = s * rock * walk;
      hip.rotation.x = 0.072 + s * 0.115 + 0.84 * duck + swing * 0.58;
      knee.rotation.x = -0.144 - 1.57 * duck - 0.57 * walk * Math.max(0, s * Math.cos(gait));
      ankle.rotation.x = -(hip.rotation.x + knee.rotation.x) * 0.86;
    }
    torch.quaternion.setFromUnitVectors(forward, dir).premultiply(body.getWorldQuaternion(lampQ).invert());
    bulb.visible = on;
    bulb.getWorldPosition(origin);
  }
  const radios = world.radios.map(([x, z]) => {
    const root = group(scene, x, height(x, z), z),
      radio = group(root, 0, 1.04, 0);
    block(root, 0, 0.41, 0, 0.118, 1.08, 0.112, pack);
    block(root, 0, 0.862, 0, 0.42, 0.059, 0.297, hem);
    block(radio, 0, 0, 0, 0.35, 0.319, 0.19, metal);
    for (const s of [-1, 1]) {
      block(radio, 0, 0, s * 0.104, 0.31, 0.278, 0.025, web);
      block(radio, 0.055, 0.053, s * 0.128, 0.124, 0.068, 0.022, cyan);
      for (let i = 0; i < 5; i++) block(radio, 0, -0.02 - i * 0.018, s * 0.126, 0.257, 0.008, 0.014, metal);
    }
    tube(radio, [-0.12, 0.15, 0], [-0.158, 0.78, 0], 0.014, 0.006, metal);
    tube(radio, [0.11, 0.14, 0], [0.11, 0.191, 0], 0.033, 0.03, web);
    const signal = new V(x, height(x, z) + 1.21, z);
    return { x, z, group: radio, signal, found: false };
  });

  const watcher = new THREE.Group(),
    watchMat = new THREE.MeshBasicMaterial({ color: 0x020303 });
  const watchBody = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 2.8, 6), watchMat);
  watchBody.position.y = 1.6;
  watcher.add(watchBody);
  const watchHead = new THREE.Mesh(new THREE.SphereGeometry(0.27, 7, 6), watchMat);
  watchHead.position.y = 3.2;
  watcher.add(watchHead);
  const watchEyes = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.04), cloth(0.65, 0.58, 0.49, true));
  watchEyes.position.set(0, 3.22, 0.26);
  watcher.add(watchEyes);
  watcher.visible = false;
  scene.add(watcher);

  const monster = new THREE.Group();
  const skin = cloth(0.053, 0.068, 0.059),
    bone = cloth(0.41, 0.4, 0.32),
    voidMat = cloth(0.007, 0.005, 0.003),
    eyeMat = cloth(1, 0.8, 0.53, true);
  function limb(a, b, r1, r2, mat = skin) {
    const v1 = new THREE.Vector3(...a),
      v2 = new THREE.Vector3(...b),
      d = v2.clone().sub(v1);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, d.length(), 7), mat);
    m.position.copy(v1).add(v2).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    monster.add(m);
    return m;
  }
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.48, 9, 8), skin);
  chest.position.y = 3.8;
  chest.scale.set(0.85, 1.6, 0.55);
  monster.add(chest);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 2.4, 7), skin);
  spine.position.y = 2.45;
  monster.add(spine);
  for (const side of [-1, 1]) {
    limb([side * 0.2, 1.65, 0], [side * 0.26, 0.8, side * 0.08], 0.13, 0.1);
    limb([side * 0.26, 0.8, side * 0.08], [side * 0.37, 0.08, side * 0.16], 0.1, 0.065);
    limb([side * 0.38, 4.05, 0], [side * 0.74, 2.55, 0.1], 0.14, 0.095);
    limb([side * 0.74, 2.55, 0.1], [side * 0.86, 0.9, 0.35], 0.095, 0.045);
    for (let finger = 0; finger < 3; finger++)
      limb([side * 0.86, 0.95, 0.35], [side * (0.74 + finger * 0.12), 0.35, 0.42 + finger * 0.08], 0.035, 0.014);
    limb([side * 0.24, 5.63, 0], [side * 0.62, 6.75, 0], 0.1, 0.045, bone);
    limb([side * 0.62, 6.75, 0], [side * 0.9, 7.5, 0], 0.06, 0.015, bone);
    limb([side * 0.49, 6.38, 0], [side * 1.05, 6.8, 0], 0.055, 0.014, bone);
  }
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), bone);
  skull.position.set(0, 5.48, 0.15);
  skull.scale.set(0.77, 1.2, 0.85);
  monster.add(skull);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), voidMat);
  face.position.set(0, 5.45, 0.42);
  face.scale.set(0.8, 1.15, 0.3);
  monster.add(face);
  const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.85, 7), bone);
  jaw.position.set(0, 4.89, 0.39);
  jaw.rotation.x = Math.PI;
  monster.add(jaw);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 7, 6), eyeMat);
    eye.position.set(side * 0.16, 5.57, 0.525);
    monster.add(eye);
  }
  monster.position.set(-80, 0, -80);
  monster.traverse((o) => {
    if (o.isMesh) o.layers.enable(1);
  });
  scene.add(monster);

  return { pose, radios, monster, watcher };
};
