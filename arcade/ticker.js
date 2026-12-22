'use strict';

(() => {
  const strip = byId('updates');
  const viewport = byId('newsWindow');
  const track = byId('newsTrack');
  const toggle = byId('newsToggle');
  const minor = 'minor bug fixes and additions';
  const authored = gameUpdates.filter((item) => gameById(item.id));
  let releases = [];
  let positions = [];
  let width = 0;
  let offset = 0;
  let padding = 22;
  let last = 0;
  let frame = 0;
  let holdUntil = 0;
  let inView = false;
  let hovering = false;
  let dragging = null;
  let suppressClick = false;
  let paused = storage.get('updates-paused') === 'yes';
  const canAnimate = () => document.documentElement.dataset.motion === 'on';
  const wrap = (value, size) => ((value % size) + size) % size;

  function showNotes(index, focusId) {
    const item = releases[index];
    const game = gameById(item.id);
    const [lead, ...more] = item.lines || [minor];
    const date = item.date && new Date(item.date + 'T12:00:00Z').toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    });
    openPanel(
      `<div class="edition">
        <div class="editionByline">${item.title ? game.name : 'Game updates'}
          ${date ? `<time datetime="${item.date}">${date}</time>` : ''}
        </div>
        <h2 id="panelTitle">${item.title || game.name}</h2>
        <p>${lead}</p>
        ${more.length ? '<ul>' + more.map((line) => '<li>' + line + '</li>').join('') + '</ul>' : ''}
        <div class="editionFoot">
          <a class="primary" data-play="${game.id}" href="${game.url}">${icon('play')}<span>Play ${game.name}</span></a>
          <div class="editionNav" ${releases.length === 1 ? 'hidden' : ''}>
            <button id="olderLeft" aria-label="Previous game update">${icon('prev')}</button>
            <span>${index + 1} / ${releases.length}</span>
            <button id="olderRight" aria-label="Next game update">${icon('next')}</button>
          </div>
        </div>
      </div>`,
      'updates',
    );
    byId('olderLeft').onclick = () => showNotes(wrap(index - 1, releases.length), 'olderLeft');
    byId('olderRight').onclick = () => showNotes(wrap(index + 1, releases.length), 'olderRight');
    if (focusId) byId(focusId).focus({ preventScroll: true });
    schedule();
  }

  function paint(value) {
    if (!width) return;
    offset = wrap(value, width);
    track.style.transform = `translate3d(${padding - width - offset}px,0,0)`;
  }
  function measure() {
    const pass = track.firstElementChild;
    const nextWidth = pass?.getBoundingClientRect().width;
    if (!nextWidth) return;
    const fraction = width ? offset / width : 0;
    width = nextWidth;
    padding = viewport.clientWidth < 600 ? 15 : 22;
    const left = pass.getBoundingClientRect().left;
    positions = Array.from(pass.children, (item) => item.getBoundingClientRect().left - left);
    paint(fraction * width);
  }
  function drawFeed(items) {
    releases = items;
    const pass = document.createElement('div');
    pass.className = 'newsPass';
    // Interleave the stories. A long expansion never keeps other games off the strip for a full lap.
    const maxLines = Math.max(1, ...items.map((item) => item.lines?.length || 1));
    for (let round = 0; round < maxLines; round++) {
      items.forEach((item, index) => {
        const line = (item.lines || [minor])[round];
        if (!line) return;
        const entry = document.createElement('button');
        entry.type = 'button';
        entry.className = 'newsStory';
        entry.dataset.release = index;
        entry.tabIndex = -1;
        entry.innerHTML = `<b>${gameById(item.id).name}</b><span>${line}</span>${icon('spark')}`;
        pass.append(entry);
      });
    }
    strip.hidden = !pass.childElementCount;
    if (strip.hidden) return;
    // A short, single patch must also fill wide screens without a gap.
    track.replaceChildren(pass);
    const unit = pass.getBoundingClientRect().width;
    if (unit && unit < 1600) {
      const template = pass.cloneNode(true);
      for (let i = 1; i < Math.ceil(1600 / unit); i++) pass.append(...template.cloneNode(true).children);
    }
    track.replaceChildren(pass, pass.cloneNode(true), pass.cloneNode(true));
    offset = 0;
    measure();
    holdUntil = performance.now() + 1900;
    schedule();
  }

  function tick(now) {
    if (now > holdUntil && last) paint(offset + Math.min(now - last, 60) * 0.032);
    last = now;
    frame = requestAnimationFrame(tick);
  }
  function schedule() {
    const moving = width && canAnimate() && !paused && inView && !document.hidden &&
      !hovering && !dragging && !strip.matches(':focus-visible, :has(:focus-visible)') &&
      !panel.open && !byId('dynoModal').open;
    if (moving && !frame) frame = requestAnimationFrame(tick);
    if (!moving) {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }
  }
  function settingsChanged() {
    toggle.hidden = !canAnimate();
    toggle.innerHTML = icon(paused ? 'play' : 'pause');
    toggle.title = paused ? 'Resume updates' : 'Pause updates';
    toggle.setAttribute('aria-label', toggle.title);
    schedule();
  }
  function step(direction) {
    if (!positions.length) return;
    const next = direction > 0
      ? positions.find((x) => x > offset + 2)
      : positions.slice().reverse().find((x) => x < offset - 2);
    paint(next ?? (direction > 0 ? 0 : positions.at(-1)));
    holdUntil = performance.now() + 4500;
  }

  byId('newsPrev').onclick = () => step(-1);
  byId('newsNext').onclick = () => step(1);
  byId('readUpdates').onclick = () => showNotes(0);
  toggle.onclick = () => {
    paused = !paused;
    storage.set('updates-paused', paused ? 'yes' : 'no');
    settingsChanged();
  };
  strip.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  // The static Updates button and its dialog expose all notes to keyboard and
  // screen reader users, so the repeated moving copies are silent.
  track.setAttribute('aria-hidden', 'true');
  viewport.addEventListener('click', (event) => {
    const button = event.target.closest('[data-release]');
    if (!suppressClick && button) showNotes(Number(button.dataset.release));
  });
  viewport.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') { hovering = true; schedule(); }
  });
  viewport.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  viewport.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    dragging = {
      id: event.pointerId, x: event.clientX, offset,
      story: event.target.closest('[data-release]'),
    };
    schedule();
  });
  viewport.addEventListener('pointermove', (event) => {
    if (dragging?.id !== event.pointerId) return;
    const delta = dragging.x - event.clientX;
    if (!suppressClick && Math.abs(delta) < 5) return;
    if (!suppressClick) viewport.setPointerCapture(event.pointerId);
    suppressClick = true;
    paint(dragging.offset + delta);
  });
  function release(event) {
    if (dragging?.id !== event.pointerId) return;
    const story = dragging.story;
    dragging = null;
    // Touch browsers can drop the synthesized click immediately after a swipe.
    if (event.type === 'pointerup' && event.pointerType !== 'mouse' && !suppressClick && story) {
      suppressClick = true;
      showNotes(Number(story.dataset.release));
    }
    holdUntil = performance.now() + 4000;
    schedule();
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  viewport.addEventListener('wheel', (event) => {
    const delta = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
    if (!delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
    event.preventDefault();
    paint(offset + delta * (event.deltaMode === 1 ? 16 : 1));
    holdUntil = performance.now() + 4000;
  }, { passive: false });
  strip.addEventListener('focusin', schedule);
  strip.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('arcade:preferences', settingsChanged);
  document.addEventListener('visibilitychange', schedule);
  const dialogs = new MutationObserver(schedule);
  for (const dialog of document.querySelectorAll('dialog')) dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(strip);
  new ResizeObserver(() => { measure(); schedule(); }).observe(viewport);
  drawFeed(authored);
  settingsChanged();
  document.fonts.ready.then(measure);

  // One anonymous, cached tree lookup covers the whole arcade, including games
  // with nested folders. Only paths and revisions are read. The written notes
  // work offline, on restricted networks and when GitHub rate-limits the lookup.
  async function checkPatches() {
    const cacheKey = 'update-revisions-v1';
    const baseline = Object.values(gameRevisions).join(',');
    let latest;
    try { latest = JSON.parse(storage.get(cacheKey, 'null')); } catch {}
    if (latest?.baseline !== baseline) latest = null;
    if (!latest?.versions || Date.now() - latest.checked > 15 * 60000) {
      try {
        const response = await fetch('https://api.github.com/repos/ptggergh/Gamez/git/trees/main?recursive=1', {
          credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) throw new Error('Unavailable');
        const data = await response.json();
        if (data.truncated || !Array.isArray(data.tree)) return;
        const paths = new Map(data.tree.map((file) => [file.path, file.sha]));
        const versions = {};
        for (const game of games) {
          if (game.url.startsWith('https:')) continue;
          const path = game.url.split('?')[0].replace(/\/$/, '');
          const sha = paths.get(path);
          if (sha) versions[game.id] = sha.slice(0, 12);
        }
        latest = { checked: Date.now(), versions, baseline };
        storage.set(cacheKey, JSON.stringify(latest));
      } catch { /* Fall back to the last successful check. */ }
    }
    const patches = games.filter(({id}) => latest?.versions?.[id] && gameRevisions[id] &&
      latest.versions[id] !== gameRevisions[id]).map(({id}) => ({id}));
    if (!patches.length) return;
    function mergeNotes() {
      if (panel.open) return panel.addEventListener('close', mergeNotes, { once: true });
      if (dragging || hovering) {
        setTimeout(mergeNotes, 1500);
        return;
      }
      const keep = authored.filter((item) => item.lines || !patches.some((p) => p.id === item.id));
      drawFeed([...patches, ...keep]);
    }
    mergeNotes();
  }
  checkPatches();
})();
