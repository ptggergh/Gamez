'use strict';
HW.makeAudio = function () {
  let ctx,
    out,
    noise,
    wind,
    playing = false;
  let nextCall = 6,
    nextBird = 1,
    beat = 0,
    nextTick = 0,
    lastStep = 0,
    branch = 13;
  function setup() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    ctx = new Context();
    out = ctx.createGain();
    out.gain.value = 0;
    out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
    const ch = noise.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    const bed = ctx.createBufferSource();
    bed.buffer = noise;
    bed.loop = true;
    wind = ctx.createBiquadFilter();
    wind.type = 'lowpass';
    wind.frequency.value = 300;
    const air = ctx.createGain();
    air.gain.value = 0.23;
    bed.connect(wind).connect(air).connect(out);
    bed.start();
    const rumble = ctx.createOscillator(),
      floor = ctx.createGain();
    rumble.frequency.value = 41;
    floor.gain.value = 0.018;
    rumble.connect(floor).connect(out);
    rumble.start();
  }
  function set(on) {
    try {
      if (on && !ctx) setup();
      if (!ctx) return;
      if (on) ctx.resume().catch(() => {});
      playing = on;
      out.gain.setTargetAtTime(on ? 0.68 : 0, ctx.currentTime, 0.055);
    } catch (e) {
      playing = false;
    }
  }
  function note(f, to, duration, amount, delay = 0, pan = 0, air = false) {
    if (!playing) return;
    const t = ctx.currentTime + delay;
    const voice = air ? ctx.createBufferSource() : ctx.createOscillator();
    const volume = ctx.createGain();
    const part = air ? ctx.createBiquadFilter() : voice;
    if (air) {
      voice.buffer = noise;
      part.type = 'bandpass';
      part.Q.value = 0.76;
      voice.connect(part);
    }
    part.frequency.setValueAtTime(f, t);
    part.frequency.exponentialRampToValueAtTime(to, t + duration);
    volume.gain.setValueAtTime(0.00002, t);
    volume.gain.linearRampToValueAtTime(amount, t + Math.min(0.08, duration * 0.18));
    volume.gain.exponentialRampToValueAtTime(0.00002, t + duration);
    part.connect(volume);
    if (ctx.createStereoPanner && pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      volume.connect(p).connect(out);
    } else volume.connect(out);
    if (air) voice.start(t, Math.random() * 3);
    else voice.start(t);
    voice.stop(t + duration + 0.02);
  }
  function click() {
    note(1750, 312, 0.074, 0.11, 0, 0.3, true);
    note(211, 65, 0.09, 0.039, 0.03);
  }
  function found() {
    note(1210, 161, 0.34, 0.11, 0, 0, true);
    note(554, 552, 0.37, 0.07);
    note(830, 824, 0.55, 0.106, 0.13);
  }
  function tick(t, gait, run, duck, range, pan, dist, bearing) {
    if (!playing) return;
    wind.frequency.setTargetAtTime(
      325 + 123 * Math.sin(t * 0.52) + 75 * Math.sin(t * 0.87) + Math.max(0, 20 - dist) * 12,
      ctx.currentTime,
      0.21,
    );
    const step = Math.floor(gait / Math.PI + 0.5);
    if (step !== lastStep) {
      const side = step % 2 ? 0.3 : -0.3,
        v = duck ? 0.44 : run ? 1.48 : 1;
      note(110, 52, 0.19, 0.09 * v, 0, side);
      note(490, 110, 0.26, 0.32 * v, 0.01, side, true);
      note(3560, 810, 0.14, 0.09 * v, 0.037, side, true);
      lastStep = step;
    }
    if (t > nextTick) {
      nextTick = t + 0.28 + Math.min(4.6, range * 0.061);
      note(1590, 420, 0.13, 0.051, 0, pan, true);
      note(842, 830, 0.132, 0.025 + Math.max(0, 40 - range) * 0.001, 0.025, pan);
    }
    if (t > nextCall) {
      nextCall = t + 18 + Math.random() * 28;
      const side = Math.random() * 2 - 1;
      note(354, 305, 0.89, 0.044, 0, side);
      note(299, 249, 1.24, 0.037, 0.54, side);
      note(296, 253, 0.81, 0.024, 1.22, side);
    }
    if (t > nextBird) {
      nextBird = t + 1.9 + Math.random() * 5;
      const side = Math.random() * 2 - 1;
      for (let j = 0; j < 4; j++) note(3250, 3860, 0.09, 0.009, j * 0.124, side);
    }
    if (t > branch) {
      branch = t + 7 + Math.random() * 18;
      const side = Math.random() < 0.5 ? -0.88 : 0.88;
      note(1985, 540, 0.31, 0.087, 0, side, true);
      note(650, 105, 0.41, 0.125, 0.08, side, true);
    }
    if (dist < 27 && t > beat) {
      beat = t + 0.39 + dist * 0.027;
      note(83, 43, 0.29, 0.14);
      note(60, 45, 0.2, 0.102, 0.16);
      note(247, 57, 0.9, 0.26, 0, bearing, true);
    }
  }
  function reset() {
    nextCall = 6;
    nextBird = 1;
    beat = nextTick = lastStep = 0;
    branch = 13;
  }
  function echo(side=1,type=0){
    if(type===0){
      for(let j=0;j<3;j++){
        note(149-j*14,48,.39,.108,.33*j,side);
        note(1480,97,.48,.22,.33*j,side,true);
      }
      note(1270,380,1.84,.16,.82,-side,true);
    }else if(type===1){
      note(88,27,3,.17);
      note(164,40,3.7,.09,.02,side);
      note(2600,160,2.7,.21,.14,-side,true);
    }else{
      note(510,517,.68,.053);
      note(611,605,.62,.049);
      note(510,517,.66,.048,.85);
      note(611,605,.66,.054,.85);
    }
  }
  function bell(i){
    for(const [ratio,gain] of [[1,.14],[2,.04],[2.48,.035],[3,.03]]){
      const f=[261.63,329.63,392][i]*ratio;
      note(f,f*.995,2.4,gain,0,(i-1)*.4);
    }
  }
  return { set, tick, click, found, reset, echo, bell };
};
