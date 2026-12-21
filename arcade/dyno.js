// Rare discovery plus manual backslash-key preview.
(() => {
  const btn = document.getElementById('secretDyno'),
    badge = document.getElementById('dynoNotice'),
    tip = document.getElementById('secretTease');
  if (!btn || !badge || !tip) return;
  const discoveredKey = 'gamez-dyno-discovered-v1',
    seenKey = 'gamez-dyno-tease-seen-v1';
  let discovered = false,
    seen = false,
    hideTimer = 0,
    showTimer = 0;
  try {
    discovered = localStorage.getItem(discoveredKey) === '1';
    seen = localStorage.getItem(seenKey) === '1';
  } catch {}
  const clear = () => {
    tip.classList.remove('show');
    tip.setAttribute('aria-hidden', 'true');
  };
  const reveal = () => {
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    badge.hidden = true;
    tip.setAttribute('aria-hidden', 'false');
    tip.classList.add('show');
    hideTimer = setTimeout(() => {
      clear();
      badge.hidden = false;
    }, 6200);
  };
  btn.addEventListener('click', () => {
    clearTimeout(hideTimer);
    clear();
    badge.hidden = true;
    try {
      localStorage.setItem(discoveredKey, '1');
    } catch {}
  });
  document.addEventListener('keydown', (e) => {
    if (
      document.querySelector('dialog[open]') ||
      e.code !== 'Backslash' ||
      e.repeat ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest('input,textarea,[contenteditable="true"]')
    )
      return;
    e.preventDefault();
    reveal();
  });
  if (!discovered && !seen && Math.random() < 1 / 125) {
    try {
      localStorage.setItem(seenKey, '1');
    } catch {}
    showTimer = setTimeout(() => {
      if (!document.hidden && document.body.contains(btn)) reveal();
    }, 12000);
  }
})();

// Hidden, self-contained dyno skill game. No external assets or libraries.
(() => {
  const modal = document.getElementById('dynoModal'),
    cv = document.getElementById('dynoCanvas'),
    c = cv.getContext('2d');
  let rpm = 1000,
    score = 0,
    best = 0,
    running = false,
    held = false,
    remaining = 30,
    last = 0,
    raf = 0;
  try {
    best = Number(localStorage.getItem('gamez-dyno-best')) || 0;
  } catch {}
  const $ = (id) => document.getElementById(id);
  $('dynoBest').textContent = best;
  function draw() {
    c.clearRect(0, 0, 600, 260);
    const g = c.createLinearGradient(0, 0, 0, 260);
    g.addColorStop(0, '#182542');
    g.addColorStop(1, '#080e1b');
    c.fillStyle = g;
    c.fillRect(0, 0, 600, 260);
    const cx = 300,
      cy = 225,
      R = 165;
    for (let i = 0; i <= 100; i++) {
      let a = Math.PI + (Math.PI * i) / 100,
        val = i / 100;
      c.strokeStyle = val > 0.86 ? '#ff5676' : val > 0.59 && val < 0.75 ? '#83f7bd' : '#71819b';
      c.lineWidth = val > 0.59 && val < 0.75 ? 12 : 5;
      c.beginPath();
      c.arc(cx, cy, R, a, a + 0.025);
      c.stroke();
    }
    const angle = Math.PI + (Math.PI * (rpm - 1000)) / 7000;
    c.save();
    c.translate(cx, cy);
    c.rotate(angle);
    c.strokeStyle = '#fff';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(155, 0);
    c.stroke();
    c.restore();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(cx, cy, 11, 0, 7);
    c.fill();
    c.textAlign = 'center';
    c.font = 'bold 36px system-ui';
    c.fillText(Math.round(rpm) + ' RPM', cx, 95);
    c.font = '15px system-ui';
    c.fillStyle = '#aab9d2';
    c.fillText(running ? 'TIME LEFT: ' + Math.ceil(remaining) + 's' : 'Press START RUN', cx, 125);
    $('dynoHp').textContent = Math.round(rpm * 0.115);
    $('dynoScore').textContent = score;
  }
  function loop(t) {
    if (!running) return;
    const dt = Math.min((t - (last || t)) / 1000, 0.06);
    last = t;
    remaining -= dt;
    rpm += dt * (held ? 2850 : -2050);
    rpm = Math.max(1000, Math.min(8000, rpm));
    if (rpm >= 7900) {
      rpm = 2400;
      score = Math.max(0, score - 15);
    }
    if (rpm >= 5100 && rpm <= 6250) score += Math.round(dt * 85);
    if (remaining <= 0) {
      running = false;
      held = false;
      best = Math.max(best, score);
      $('dynoBest').textContent = best;
      try {
        localStorage.setItem('gamez-dyno-best', best);
      } catch {}
      $('dynoStart').textContent = 'Play again';
    }
    draw();
    if (running) raf = requestAnimationFrame(loop);
  }
  window.addEventListener('blur', () => {
    held = false;
  });
  function start() {
    cancelAnimationFrame(raf);
    rpm = 1000;
    score = 0;
    remaining = 30;
    last = 0;
    held = false;
    running = true;
    $('dynoStart').textContent = 'Restart';
    raf = requestAnimationFrame(loop);
  }
  $('secretDyno').onclick = () => {
    modal.showModal();
    draw();
  };
  $('dynoClose').onclick = () => {
    modal.close();
  };
  modal.onclose = () => {
    running = false;
    held = false;
    cancelAnimationFrame(raf);
  };
  $('dynoStart').onclick = start;
  $('dynoThrottle').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    held = true;
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((k) =>
    $('dynoThrottle').addEventListener(k, () => (held = false)),
  );
  document.addEventListener('keydown', (e) => {
    if (modal.open && e.code === 'Space' && running) {
      e.preventDefault();
      held = true;
    }
  });
  document.addEventListener('keyup', (e) => {
    if (e.code === 'Space') held = false;
  });
  draw();
})();
