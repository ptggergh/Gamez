'use strict';
(async () => {
  const $ = (id) => document.getElementById(id),
    panel = $('panel'),
    hud = $('hud'),
    play = $('play'),
    quality = $('quality');
  const touch = matchMedia('(pointer:coarse)').matches;
  $('help').onclick = () => $('instructions').showModal();
  const clamp = (v, l, h) => Math.min(h, Math.max(l, v)),
    { sin, cos, hypot, PI } = Math;
  const { V, camera } = HW;
  const render = await HW.makeRenderer(),
    world = HW.buildForest(),
    { height } = HW;
  const { radios, pose, monster, watcher } = HW.makeActors(world),
    sound = HW.makeAudio();
  const canvas = render.canvas,
    keys = new Set(),
    pos = new V(0, height(0, 0), 0);
  const ahead = new V(),
    right = new V(),
    origin = new V(),
    dir = new V(),
    pivot = new V(),
    offset = new V();
  let active = false,
    ended = false,
    started = false,
    first = false,
    lightOn = true,
    soundOn = true;
  let yaw = 0,
    pitch = 0.015,
    clock = 0,
    time = 0,
    stamina = 100,
    exhausted = false,
    duck = 0,
    gait = 0,
    walk = 0;
  let collected = 0,
    threat = 0,
    alert = 0,
    watchAt = 23,
    hideAt = 0,
    warpAt = 14,
    tipUntil = 0;
  let drag = null,
    stickID = null,
    stickX = 0,
    stickZ = 0,
    runID = null,
    touchDuck = false;
  let scale = 0.94,
    average = 0,
    frames = 0,
    last = 0,
    menuAngle = 0.175;
  let nearest = null,
    range = Infinity,
    pan = 0;
  try {
    soundOn = localStorage.getItem('hw.sound') !== 'off';
    const saved = localStorage.getItem('hw.quality');
    if (['auto', 'low', 'medium', 'high'].includes(saved)) quality.value = saved;
  } catch {}
  function prefs() {
    $('sound').textContent = soundOn ? 'Sound on' : 'Sound off';
    scale = { auto: touch ? 0.74 : 0.94, low: 0.5, medium: 0.75, high: 1.3 }[quality.value];
    render.size(scale);
    average = frames = 0;
    try {
      localStorage.setItem('hw.quality', quality.value);
      localStorage.setItem('hw.sound', soundOn ? 'on' : 'off');
    } catch {}
  }
  prefs();
  $('sound').onclick = () => {
    soundOn = !soundOn;
    prefs();
  };
  quality.onchange = prefs;
  window.addEventListener('resize', () => render.size(scale));
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    pause();
    play.disabled = true;
    $('notice').textContent = 'Graphics paused. Waiting for WebGL to recover…';
  });
  canvas.addEventListener('webglcontextrestored', () => {
    play.disabled = false;
    $('notice').textContent = '';
  });
  const bars = Array.from({ length: 9 }, (_, i) => {
    const b = document.createElement('b');
    b.style.height = 4 + i * 1.6 + 'px';
    $('ticks').append(b);
    return b;
  });
  function notify(message, seconds = 1.85) {
    $('event').textContent = message;
    $('event').style.opacity = 1;
    tipUntil = clock + seconds;
  }
  function toggleLight() {
    lightOn = !lightOn;
    sound.click();
    notify(lightOn ? 'Light on' : 'Light off', 1.1);
    $('light').setAttribute('aria-pressed', lightOn);
  }
  function toggleCamera() {
    first = !first;
    notify(first ? 'First person' : 'Over the shoulder', 1.2);
  }
  function release() {
    keys.clear();
    drag = stickID = runID = null;
    stickX = stickZ = 0;
    touchDuck = false;
    $('duck').setAttribute('aria-pressed', 'false');
    $('stick').firstChild.style.transform = '';
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }
  function pause() {
    if (!active) return;
    active = false;
    release();
    sound.set(false);
    panel.hidden = false;
    hud.hidden = true;
    play.textContent = 'Resume';
    document.querySelector('.radioTag').textContent = 'PAUSED   /   ' + $('clock').textContent;
    $('story').textContent =
      collected < 6
        ? collected + ' of 6 transmitters recovered. Follow the receiver pulses.'
        : 'Follow the red beacon back to the ranger station.';
  }
  function finish(win, dawn = false) {
    pause();
    ended = true;
    document.querySelector('.radioTag').textContent = win ? 'SIGNAL RESTORED' : 'SIGNAL LOST';
    document.querySelector('h1').textContent = win ? 'You escaped' : dawn ? 'Daybreak' : 'Taken';
    $('story').textContent = win
      ? 'All six transmitters are back at the station. The forest falls silent.'
      : dawn
        ? 'The last transmission faded at dawn.'
        : 'You recovered ' + collected + ' of 6 transmitters. Next time, go quiet when you hear the heartbeat.';
    play.textContent = 'Play again';
  }
  let mouseReadyAt = 0;
  function lock() {
    if (!canvas.requestPointerLock || document.pointerLockElement) return;
    mouseReadyAt = Infinity;
    try {
      canvas.requestPointerLock()?.catch(() => {});
    } catch {}
  }
  play.onclick = () => {
    if (ended) {
      ended = false;
      lightOn = true;
      exhausted = false;
      pos.set(0, height(0, 0), 0);
      yaw = 0;
      pitch = 0.015;
      stamina = 100;
      time = clock = duck = gait = walk = collected = threat = alert = hideAt = tipUntil = 0;
      menuAngle = 0;
      watchAt = 23;
      warpAt = 14;
      watcher.visible = false;
      monster.position.set(-80, height(-80, -80), -80);
      for (const r of radios) {
        r.found = false;
        r.group.visible = true;
      }
      document.querySelector('h1').textContent = 'Hollowwood';
      $('objective').textContent = '0 / 6  TRANSMITTERS';
      $('take').textContent = 'Take';
      $('light').setAttribute('aria-pressed', 'true');
      $('event').textContent = '';
      sound.reset();
      scan();
    }
    if (active) return;
    panel.hidden = true;
    hud.hidden = false;
    active = true;
    started = true;
    last = performance.now();
    sound.set(soundOn);
    if (!touch) lock();
  };
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement) pause();
    else if (!active) document.exitPointerLock();
    else mouseReadyAt = performance.now() + 75;
  });
  document.addEventListener('pointerlockerror', () => {
    if (active) notify('Drag to look around');
  });
  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  function look(dx, dy, sens) {
    yaw -= dx * sens;
    pitch = clamp(pitch - dy * sens, -1.27, 1.21);
  }
  document.addEventListener('mousemove', (e) => {
    // A browser may send its cursor recentering as a large movement on lock.
    if (!active || document.pointerLockElement !== canvas || performance.now() < mouseReadyAt) return;
    if (
      Math.abs(e.movementX) > Math.max(250, innerWidth * 0.65) ||
      Math.abs(e.movementY) > Math.max(200, innerHeight * 0.6)
    )
      return;
    look(e.movementX, e.movementY, 0.00224);
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (!active || document.pointerLockElement) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== drag?.id || document.pointerLockElement) return;
    look(e.clientX - drag.x, e.clientY - drag.y, e.pointerType === 'touch' ? 0.005 : 0.003);
    drag.x = e.clientX;
    drag.y = e.clientY;
  });
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  const stick = $('stick');
  function moveStick(e) {
    if (stickID !== e.pointerId) return;
    const rect = stick.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2,
      z = e.clientY - rect.top - rect.height / 2;
    const m = Math.max(37, hypot(x, z));
    stickX = x / m;
    stickZ = z / m;
    stick.firstChild.style.transform = 'translate(' + stickX * 33 + 'px,' + stickZ * 33 + 'px)';
  }
  stick.onpointerdown = (e) => {
    stickID = e.pointerId;
    stick.setPointerCapture(stickID);
    moveStick(e);
  };
  stick.onpointermove = moveStick;
  stick.onlostpointercapture = (e) => {
    if (e.pointerId === stickID) {
      stickX = stickZ = 0;
      stickID = null;
      stick.firstChild.style.transform = '';
    }
  };
  $('run').onpointerdown = (e) => {
    runID = e.pointerId;
    e.currentTarget.setPointerCapture(runID);
  };
  $('run').onlostpointercapture = () => {
    runID = null;
  };
  // Browsers can suppress synthesized clicks during a multi-touch gesture.
  // Handle each finger independently so the player can act while walking.
  function touchAction(id, action) {
    const button = $(id);
    button.onpointerup = (e) => {
      if (active && e.button === 0) action();
    };
    button.onclick = (e) => {
      if (active && e.detail === 0) action();
    };
  }
  touchAction('duck', () => {
    touchDuck = !touchDuck;
    $('duck').setAttribute('aria-pressed', touchDuck);
  });
  touchAction('pause', pause);
  touchAction('light', toggleLight);
  touchAction('take', interact);
  touchAction('cam', toggleCamera);
  $('light').setAttribute('aria-pressed', 'true');
  window.addEventListener('keydown', (e) => {
    if (!active || e.target.matches?.('input,textarea,select')) return;
    if (e.code === 'Escape') {
      pause();
      return;
    }
    if (/^(Key[WASDFECX]|Arrow|Control|Shift)/.test(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.repeat) return;
    if (e.code === 'KeyF') toggleLight();
    if (e.code === 'KeyC') toggleCamera();
    if (e.code === 'KeyE') interact();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  function distance(p) {
    return hypot(p.x - pos.x, p.z - pos.z);
  }
  function scan() {
    nearest = null;
    range = Infinity;
    for (const r of radios)
      if (!r.found) {
        const d = distance(r);
        if (d < range) {
          nearest = r;
          range = d;
        }
      }
    const target = nearest || world.station;
    if (!nearest) range = distance(target);
    const dx = target.x - pos.x,
      dz = target.z - pos.z;
    const angle = Math.atan2(dx * cos(yaw) - dz * sin(yaw), -dx * sin(yaw) - dz * cos(yaw));
    pan = sin(angle);
    const arrow = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'][(Math.round((4 * angle) / PI) + 8) % 8];
    $('range').textContent = arrow + '  ' + Math.round(range) + ' m';
    const strength = Math.max(1, 9 - Math.floor(range / 9));
    const pulse = 0.7 + 0.29 * cos(clock * (2 + strength));
    bars.forEach((b, i) => {
      b.style.opacity = i < strength ? pulse : 0.21;
    });
    const action = touch ? 'Tap ' : '[ E ] ';
    $('prompt').textContent = nearest
      ? range < 3
        ? action + 'Take transmitter'
        : ''
      : range < 6.6
        ? action + 'Enter ranger station'
        : '';
  }
  function interact() {
    if (!active) return;
    scan();
    if (!nearest) {
      if (range < 6.6) finish(true);
      else notify('Head to the red beacon');
      return;
    }
    if (range >= 3) {
      notify('Move closer to the signal');
      return;
    }
    nearest.found = true;
    nearest.group.visible = false;
    collected++;
    $('objective').textContent = collected === 6 ? 'RETURN TO THE STATION' : collected + ' / 6  TRANSMITTERS';
    $('take').textContent = collected === 6 ? 'Enter' : 'Take';
    notify(collected === 6 ? 'Follow the red beacon' : 'Transmitter recovered', 2.1);
    alert = 8;
    sound.found();
    scan();
  }
  function blocked(x, z) {
    if (Math.abs(x - 20) < 4.34 && Math.abs(z + 66) < 3.43) return true;
    for (const t of world.obstacles) {
      const a = x - t.x;
      if (Math.abs(a) > 2) continue;
      const b = z - t.z,
        r = t.r + 0.31;
      if (a * a + b * b < r * r) return true;
    }
    return false;
  }
  function move(dt) {
    const held = (a, b) => keys.has(a) || keys.has(b);
    const low = touchDuck || keys.has('KeyX') || held('ControlLeft', 'ControlRight');
    if (stamina <= 0) exhausted = true;
    if (stamina >= 38) exhausted = false;
    const mx = Number(held('KeyD', 'ArrowRight')) - Number(held('KeyA', 'ArrowLeft')) + stickX;
    const mz = Number(held('KeyS', 'ArrowDown')) - Number(held('KeyW', 'ArrowUp')) + stickZ;
    const mag = hypot(mx, mz);
    const run = (runID !== null || held('ShiftLeft', 'ShiftRight')) && !low && !exhausted && mag > 0.05;
    const distancePerFrame = ((run ? 8.8 : low ? 2 : 4.1) * dt) / Math.max(1, mag);
    const x = clamp(pos.x + (mx * cos(yaw) + mz * sin(yaw)) * distancePerFrame, -119, 119);
    const z = clamp(pos.z + (mz * cos(yaw) - mx * sin(yaw)) * distancePerFrame, -119, 119);
    const ox = pos.x,
      oz = pos.z;
    if (!blocked(x, oz)) pos.x = x;
    if (!blocked(pos.x, z)) pos.z = z;
    pos.y = height(pos.x, pos.z);
    const step = hypot(pos.x - ox, pos.z - oz);
    gait += step * (run ? 1.89 : low ? 3.85 : 2.66);
    walk += (Math.min(1, step / Math.max(0.001, dt * 2)) - walk) * (1 - Math.exp(-dt * 11));
    duck += (Number(low) - duck) * (1 - Math.exp(-dt * 11));
    stamina = clamp(stamina + dt * (run ? -37 : 9), 0, 100);
    $('bar').style.width = stamina + '%';
    $('bar').style.backgroundColor = exhausted ? '#cb8f75' : '';
    return run;
  }
  function haunt(dt, run) {
    if (clock > watchAt) {
      watchAt = clock + 19 + 29 * Math.random();
      hideAt = clock + 1.5 + Math.random() * 1.8;
      const a = yaw + (Math.random() - 0.5) * 1.7,
        d = 18 + Math.random() * 15;
      const x = clamp(pos.x - sin(a) * d, -113, 113),
        z = clamp(pos.z - cos(a) * d, -113, 113);
      watcher.position.set(x, height(x, z), z);
      watcher.rotation.y = a;
      watcher.visible = true;
    }
    if (clock > hideAt || distance(watcher.position) < 7) watcher.visible = false;
    const p = monster.position,
      d = distance(p);
    const angle = Math.atan2(pos.x - p.x, pos.z - p.z);
    alert = Math.max(0, alert - dt);
    const seen = lightOn && cos(angle - yaw) > 0.74 && Math.abs(pitch) < 0.85;
    const chase = (d < 23 && (run || seen || alert > 0)) || d < 11;
    const speed = chase ? 5.7 + collected * 0.3 : 1.1;
    p.x += sin(angle) * speed * dt;
    p.z += cos(angle) * speed * dt;
    monster.rotation.y = angle;
    monster.rotation.z = 0.024 * sin(clock * speed * 1.4);
    if (clock >= warpAt) {
      warpAt += 14;
      if (d > 100) {
        p.x = pos.x + cos(clock) * 45;
        p.z = pos.z + sin(clock) * 45;
      }
    }
    p.y = height(p.x, p.z) + sin(clock * 1.6) * 0.045;
    threat = Math.max(0, 1 - d / 23);
    if (d < 2.1) {
      finish(false);
      return;
    }
    sound.tick(clock, gait, run, duck > 0.45, range, pan, d, sin(yaw - angle));
  }
  function update(dt) {
    clock += dt;
    const seconds = 2 * 3600 + 13 * 60 + Math.floor(clock / 60);
    $('clock').textContent =
      [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60]
        .map((n) => String(n).padStart(2, '0'))
        .join(':') + ' AM';
    if (seconds >= 6 * 3600) {
      finish(false, true);
      return;
    }
    const running = move(dt);
    scan();
    haunt(dt, running);
    if (clock > tipUntil) $('event').style.opacity = '0';
  }

  // Pull the shoulder camera forward before the near plane crosses a trunk.
  function cameraClearance() {
    const a = offset.x * offset.x + offset.z * offset.z;
    if (a < 0.001) return 1;
    let fraction = 1;
    for (const o of world.obstacles) {
      const dx = o.x - pos.x,
        dz = o.z - pos.z;
      if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
      const b = dx * offset.x + dz * offset.z;
      if (b <= 0) continue;
      const q = b * b - a * (dx * dx + dz * dz - (o.r + 0.24) ** 2);
      if (q > 0) fraction = Math.min(fraction, Math.max(0, (b - Math.sqrt(q)) / a));
    }
    for (let i = 1; i <= 14; i++) {
      const f = i / 14,
        x = pos.x + f * offset.x,
        z = pos.z + f * offset.z;
      if (Math.abs(x - 20) < 4.32 && Math.abs(z + 66) < 3.35) {
        fraction = Math.min(fraction, (i - 1) / 14);
        break;
      }
    }
    return fraction;
  }
  function draw(dt) {
    const aspect = camera.aspect,
      portrait = aspect < 1;
    ahead.set(-sin(yaw), 0, -cos(yaw));
    right.set(cos(yaw), 0, -sin(yaw));
    if (started) menuAngle *= Math.exp(-dt * 4.8);
    else menuAngle = portrait ? -0.062 : aspect < 1.2 ? 0 : 0.175;
    const breath = 0.007 * sin(time * 1.79),
      bob = walk * 0.023 * sin(gait * 2);
    pivot.copy(pos);
    pivot.y += 1.51 + breath + bob - 0.48 * duck;
    const length = portrait ? 3.73 : 3.62;
    offset
      .copy(ahead)
      .multiplyScalar(-length * cos(pitch))
      .addScaledVector(right, Math.min(1.04, aspect * 1.01));
    offset.y = -length * sin(pitch);
    const clearance = first ? 0 : cameraClearance();
    const close = first || clearance < 0.29;
    if (close) {
      camera.position.copy(pos);
      camera.position.y += 1.69 - 0.62 * duck + breath + bob;
      origin.copy(camera.position).addScaledVector(right, 0.17).addScaledVector(ahead, 0.17);
      origin.y -= 0.225;
    } else {
      camera.position.copy(pivot).addScaledVector(offset, clearance);
      const cp = camera.position;
      cp.y = Math.max(cp.y, height(cp.x, cp.z) + 0.27);
    }
    camera.rotation.set(pitch + breath * 0.24, yaw + menuAngle, 0);

    const elevation = pitch - (close ? 0.109 : 0.208 - 0.045 * walk) + breath + walk * 0.022 * sin(gait);
    const side = close ? 0.012 : (0.455 - walk * 0.185) * Math.min(1, 0.56 + aspect * 0.44);
    dir.copy(ahead).addScaledVector(right, side).normalize().multiplyScalar(cos(elevation));
    dir.y = sin(elevation);
    pose(pos, yaw, pitch, time, gait, walk, duck, lightOn, !close, origin, dir);
    world.animate(time, pos, scale <= 0.56 ? 0.72 : scale <= 0.76 ? 0.88 : 1);
    render.draw({
      time,
      player: pos,
      origin,
      dir,
      power: lightOn ? 1 : 0,
      first: close,
      beacon: world.beacon,
      station: world.porch,
      signal: nearest?.signal,
      threat,
    });
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const elapsed = (now - last) / 1000;
    if (!active && elapsed < (started ? 0.17 : 0.055)) return;
    last = now;
    const dt = clamp(elapsed, 0, active ? 0.099 : 0.125);
    if (active || !started) time += dt;
    if (active) {
      update(dt);
      if (quality.value === 'auto' && elapsed > 0 && elapsed < 1) {
        average += elapsed;
        frames++;
        if (frames >= 48) {
          const mean = average / frames;
          const next = clamp(scale + (mean > 0.034 ? -0.12 : mean < 0.018 ? 0.045 : 0), 0.5, 1);
          if (Math.abs(next - scale) > 0.005) {
            scale = next;
            render.size(scale);
          }
          frames = average = 0;
        }
      }
    }
    draw(dt);
  }
  draw(0);
  play.disabled = false;
  play.textContent = 'Enter the forest';
  last = performance.now();
  requestAnimationFrame(frame);
})().catch((e) => {
  console.error(e);
  document.getElementById('notice').textContent =
    'The forest couldn’t load. Check your connection and enable WebGL, then reload.';
  document.getElementById('play').textContent = 'Reload';
  document.getElementById('play').disabled = false;
  document.getElementById('play').onclick = () => location.reload();
});
