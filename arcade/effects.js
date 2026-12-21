'use strict';

// The browser draws the actual pointer, so the tip stays accurate even at low frame rates.
(() => {
  const root = document.documentElement;
  const fine = matchMedia('(any-pointer:fine)');
  const canvas = document.querySelector('#trail');
  const ctx = canvas.getContext('2d');
  const hero = document.querySelector('.hero');
  const sky = document.querySelector('.skyFx');
  const backdrop = document.querySelector('#backdrop');
  let moving,
    enabled,
    overCard,
    frame = 0,
    points = [],
    pulses = [];
  let width, height;
  const arrow = 'M2 2 26 17 15.6 18.5 10 28Z';
  const bolt = (
    accent,
  ) => `<path fill="${accent}" stroke="#090d15" stroke-linejoin="round" stroke-width="2.8" d="${arrow}"/>
    <path fill="none" stroke="#fff" stroke-width="1.1" stroke-linejoin="round" d="${arrow}"/>
    <path fill="${root.dataset.tone}" stroke="#15171c" stroke-width="1.8" d="M6 7 20.5 16.3 14 16.8 10.7 22Z"/>
    <path fill="${accent}" d="m12 11 4 2-1.2 3.5-3.9 3Z"/>
    <path d="m19 20 4 5m-7-4 2.5 4" stroke="#0c121c" stroke-linecap="round" stroke-width="3.6"/>
    <path d="m19 20 4 5m-7-4 2.5 4" stroke="${accent}" stroke-linecap="round" stroke-width="1.7"/>`;
  const scope = (active) => {
    const arms = 'M16 1v7m0 16v7M1 16h7m16 0h7';
    return `<g fill="none" stroke-linecap="round"><g stroke="#070a14" stroke-width="3.7"><circle cx="16" cy="16" r="${active ? 8 : 10}"/><path d="${arms}"/></g>
      <g stroke="${active ? '#fff' : color}" stroke-width="1.6"><circle cx="16" cy="16" r="${active ? 8 : 10}"/><path d="${arms}"/></g></g>
      <circle cx="16" cy="16" r="2.25" fill="${color}" stroke="#0b0c0f"/>`;
  };
  function pointer(shape, x, defaultCursor) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">${shape}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${x}, ${defaultCursor}`;
  }
  const pixel = (hot) => `<path fill="#201934" d="M1 1h5v3h3v3h3v3h3v3h3v3h3v5h-7v3h3v6h-6v-3H8v-5H6v2H1Z"/>
<path fill="${hot ? color : '#fff'}" d="M3 4h2v2h3v3h3v3h3v3h3v3h-6v3h2v4h2v3h-3v-3H10v-4H8v-3H6v2H3Z"/>
<path fill="${hot ? '#fff' : color}" d="M5 9h2v3h3v3H7v2H5Z M22 1h3v4h4v3h-4v4h-3V8h-4V5h4Z"/>
<path fill="#fff" d="M22 5h3v3h-3Z"/>`;
  let color;
  function tint() {
    if (color === root.dataset.tone) return;
    color = root.dataset.tone;
    root.style.setProperty('--pixel', pointer(pixel(false), 2, 'default'));
    root.style.setProperty('--pixel-hot', pointer(pixel(true), 2, 'pointer'));
    root.style.setProperty('--bolt', pointer(bolt(color), 2, 'default'));
    root.style.setProperty('--bolt-hot', pointer(bolt('#fff'), 2, 'pointer'));
    root.style.setProperty('--scope', pointer(scope(false), 16, 'crosshair'));
    root.style.setProperty('--scope-hot', pointer(scope(true), 16, 'pointer'));
  }

  // Fixed positions keep the brighter stars clear of the lettering.
  const stars = [
    [30, 22, 11],
    [36, 63, 15],
    [42, 13, 10],
    [55, 19, 6],
    [66, 27, 12],
    [63, 68, 10],
    [56, 85, 5],
    [24, 35, 7],
    [70, 11, 6],
    [36, 31, 6],
    [46, 79, 6],
    [7, 62, 6],
  ];
  for (let i = 0; i < 30; i++) {
    const [x, y, size] = stars[i] || [19 + ((i * 27.287) % 60), 3 + ((i * 41.1) % 73), 2 + (i % 4)];
    const el = document.createElement('i');
    el.className = 'sparkle';
    el.style.cssText =
      'left:' +
      x +
      '%;top:' +
      y +
      '%;--s:' +
      size +
      'px;--speed:' +
      (2.5 + (i % 4) * 0.8) +
      's;--delay:-' +
      i * 0.69 +
      's;--starlight:' +
      (i % 2 ? '#fff8de' : '#cacbff');
    el.append(document.createElement('b'));
    sky.append(el);
  }
  for (const variant of ['comet', 'comet alt']) {
    const streak = document.createElement('i');
    streak.className = variant;
    sky.append(streak);
  }
  new IntersectionObserver(([entry]) => hero.toggleAttribute('data-still', !entry.isIntersecting)).observe(
    hero,
  );

  function resize() {
    const scale = Math.min(1.5, devicePixelRatio);
    width = innerWidth;
    height = innerHeight;
    canvas.width = enabled ? Math.ceil(width * scale) : 1;
    canvas.height = enabled ? Math.ceil(height * scale) : 1;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function resetCard() {
    if (!overCard) return;
    overCard.style.removeProperty('--rx');
    overCard.style.removeProperty('--ry');
    overCard = null;
  }
  function reset() {
    resetCard();
    backdrop.removeAttribute('style');
    cancelAnimationFrame(frame);
    frame = 0;
    points.length = pulses.length = 0;
    ctx.clearRect(0, 0, width, height);
  }
  function update() {
    tint();
    moving = fine.matches && root.dataset.motion === 'on';
    enabled = moving && root.dataset.cursor !== 'system' && root.dataset.trail === 'on';
    reset();
    canvas.hidden = !enabled;
    resize();
  }
  function paint(time) {
    ctx.clearRect(0, 0, width, height);
    points = points.filter((p) => time - p.t < 145);
    pulses = pulses.filter((p) => time - p.t < 380);
    ctx.lineCap = 'round';

    // Two strokes give the tail a colored edge and a narrow bright center.
    for (let i = 1; i < points.length; i++) {
      const p = points[i],
        prev = points[i - 1];
      const life = Math.min(1, 1 - (time - p.t) / 145);
      const tip = (life * i) / points.length;
      if (root.dataset.cursor === 'pixel') {
        const length = Math.hypot(p.x - prev.x, p.y - prev.y);
        if (length < 1.5) continue;
        const x = Math.round(p.x),
          y = Math.round(p.y),
          sz = Math.ceil(3 * tip);
        ctx.globalAlpha = 0.72 * tip;
        ctx.fillStyle = i % 3 === 0 ? 'white' : color;
        ctx.fillRect(x - sz, y - sz, sz * 2, sz * 2);
        if (i % 3 === 0) {
          ctx.fillRect(x - 2 * sz, y - sz / 2, 4 * sz, sz);
          ctx.fillRect(x - sz / 2, y - 2 * sz, sz, 4 * sz);
        }
        continue;
      }
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.2 * tip;
      ctx.lineWidth = 10 * tip;
      ctx.stroke();
      ctx.lineWidth = 3.6 * tip;
      ctx.globalAlpha = 0.92 * tip;
      ctx.stroke();
      ctx.lineWidth = 1.55 * tip;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
    }
    for (const p of pulses) {
      const age = Math.max(0, (time - p.t) / 380);
      const r = 1 - (1 - age) ** 3;
      ctx.save();
      ctx.translate(p.x, p.y);
      if (root.dataset.cursor === 'pixel') {
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4 + p.t;
          const d = 9 + (26 + ((i * 7) % 18)) * r;
          const x = Math.round(d * Math.cos(angle)),
            y = Math.round(d * Math.sin(angle)),
            s = Math.ceil(3 * (1 - age));
          ctx.globalAlpha = 1 - age;
          ctx.fillStyle = i % 2 ? color : '#fff4dc';
          ctx.fillRect(x - 2 * s, y - s / 2, s * 4, s);
          ctx.fillRect(x - s / 2, y - 2 * s, s, s * 4);
        }
        ctx.restore();
        continue;
      }
      ctx.rotate(p.t);
      ctx.globalAlpha = (1 - age) ** 2;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 4 + 25 * r, 0, 2 * Math.PI);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        ctx.rotate((Math.PI * 2) / 9);
        ctx.strokeStyle = i % 3 ? color : '#fff';
        ctx.lineWidth = 2;
        const dist = 7 + (24 + ((i * 7) % 21)) * r;
        ctx.beginPath();
        ctx.moveTo(0, dist);
        ctx.lineTo(0, dist + 8 * (1 - r));
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    // Stop drawing once the last spark fades.
    frame = points.length || pulses.length ? requestAnimationFrame(paint) : 0;
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  document.addEventListener(
    'pointermove',
    (e) => {
      if (!moving || e.pointerType !== 'mouse') return;
      const x = e.clientX,
        y = e.clientY;
      const card = e.target.closest('.card');
      if (card !== overCard) resetCard();
      if (card && card.parentNode.dataset.layout === 'grid') {
        overCard = card;
        const b = card.getBoundingClientRect();
        const u = (x - b.left) / b.width,
          v = (y - b.top) / b.height;
        card.style.setProperty('--rx', (0.5 - v) * 5 + 'deg');
        card.style.setProperty('--ry', (u - 0.5) * 6 + 'deg');
        card.style.setProperty('--x', u * 100 + '%');
        card.style.setProperty('--y', v * 100 + '%');
      }
      if (hero.contains(e.target)) {
        const b = hero.getBoundingClientRect();
        backdrop.style.setProperty('--mx', ((x - b.left) / b.width - 0.5) * -13 + 'px');
        backdrop.style.setProperty('--my', ((y - b.top) / b.height - 0.5) * -8 + 'px');
      } else if (backdrop.hasAttribute('style')) backdrop.removeAttribute('style');
      if (!enabled || e.target.closest('input, dialog')) {
        points.length = 0;
        return;
      }
      const last = points.at(-1);
      if (last && Math.hypot(x - last.x, y - last.y) > 180) points.length = 0;
      points.push({ x, y, t: performance.now() });
      if (points.length > 30) points.shift();
      queue();
    },
    { passive: true },
  );
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!enabled || e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('input, dialog'))
        return;
      pulses.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      queue();
    },
    { passive: true },
  );
  hero.addEventListener('pointerleave', () => backdrop.removeAttribute('style'));
  document.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', resetCard, { passive: true });
  document.addEventListener('visibilitychange', reset);
  document.addEventListener('arcade:preferences', update);
  fine.addEventListener('change', update);
  update();
})();
