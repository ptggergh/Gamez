'use strict';

const byId = (id) => document.getElementById(id);
const gameById = (id) => games.find((g) => g.id === id);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const search = byId('search');
const grid = byId('grid');
const panel = byId('panel');
const panelBody = byId('panelBody');
const hero = byId('feature');
const sort = byId('sortBy');
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const storage = {
  get(key, fallback) {
    try {
      return localStorage.getItem('gamez-' + key) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('gamez-' + key, value);
    } catch {
      /* The arcade still works in memory with browser storage disabled. */
    }
  },
  ids(key) {
    try {
      return [...new Set(JSON.parse(this.get(key, '[]')).filter(gameById))];
    } catch {
      return [];
    }
  },
  choice(key, options) {
    const value = this.get(key);
    return options.includes(value) ? value : options[0];
  },
};

let favorites = storage.ids('favorites');
let recent = storage.ids('recent');
let layout = storage.choice('layout', ['grid', 'list']);
let size = storage.choice('view', ['medium', 'compact', 'large']);
let cursor = storage.choice('cursor', ['pixel', 'bolt', 'scope', 'system']);
const accents = { Theme: null, Lime: '#c3ff32', Ice: '#52eaff', Violet: '#bd96ff', Coral: '#ff7365' };
let tone = storage.choice('tone', Object.keys(accents));
let motion = storage.get('motion', 'on') === 'on';
let trail = storage.get('trail', 'on') === 'on';
let tab = 'discover',
  genre = 'All games',
  matches = [];
let toastTimer;

function applyPreferences() {
  const root = document.documentElement;
  root.dataset.cursor = cursor;
  applyTheme();
  root.dataset.tone = accents[tone] || themes[theme].color;
  root.dataset.motion = motion && !motionQuery.matches ? 'on' : 'off';
  root.dataset.trail = trail ? 'on' : 'off';
  grid.dataset.size = size;
  grid.dataset.layout = layout;
  document.querySelectorAll('button[data-layout]').forEach((el) => {
    el.setAttribute('aria-pressed', el.dataset.layout === layout);
  });
  document.dispatchEvent(new Event('arcade:preferences'));
}
function toast(message) {
  const box = byId('toast');
  box.textContent = message;
  box.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('visible'), 1900);
}
function artwork(game) {
  if (typeof game.cover === 'string') {
    return `<img alt="" draggable="false" src="${game.cover}" decoding="async">`;
  }
  // Keep a narrow inset around each illustration to hide the neighboring tiles.
  const first = game.cover <= 16,
    cols = first ? 4 : 3;
  const index = game.cover - (first ? 1 : 17);
  const col = index % cols,
    row = Math.floor(index / cols);
  const x = cols * 1.027,
    y = first ? 4.11 : 4.37;
  const pos = (n, count, scale) => ((((n + 0.5) * scale) / count - 0.5) / (scale - 1)) * 100 + '%';
  return `<span class="sheet sheet${first ? 1 : 2}" style="background-size:${100 * x}% ${100 * y}%;background-position:${pos(col, cols, x)} ${pos(row, 4, y)}"></span>`;
}
function saveLabel(btn) {
  const game = gameById(btn.dataset.save);
  const on = favorites.includes(game.id);
  btn.setAttribute('aria-pressed', on);
  btn.title = on ? `Remove ${game.name} from favorites` : `Add ${game.name} to favorites`;
  btn.setAttribute('aria-label', btn.title);
}
function toggleSave(btn) {
  const id = btn.dataset.save;
  const add = !favorites.includes(id);
  favorites = add ? [id, ...favorites] : favorites.filter((f) => f !== id);
  storage.set('favorites', JSON.stringify(favorites));
  document.querySelectorAll('[data-save="' + id + '"]').forEach(saveLabel);
  if (tab === 'favorites') {
    const at = matches.findIndex((g) => g.id === id);
    render();
    if (!panel.open)
      (grid.children[at] || grid.lastElementChild || byId('empty'))
        .querySelector('button')
        ?.focus({ preventScroll: true });
  }
  if (!panel.open) toast(gameById(id).name + (add ? ' added to favorites' : ' removed from favorites'));
}
function recordPlay(event) {
  const link = event.target.closest('[data-play]');
  if (!link || event.button > 1) return;
  const id = link.dataset.play;
  recent = [id, ...recent.filter((r) => r !== id)];
  storage.set('recent', JSON.stringify(recent));
}
document.addEventListener('click', recordPlay);
document.addEventListener('auxclick', recordPlay);
document.addEventListener('click', (e) => {
  const save = e.target.closest('[data-save]');
  const info = e.target.closest('[data-info]');
  if (save) toggleSave(save);
  if (info) details(gameById(info.dataset.info));
});

const themes = {
  dusk: { label: 'Twilight', color: '#c4afff', sky: '0deg', base: '#111021' },
  tide: { label: 'Lagoon', color: '#81e4db', sky: '-61deg', base: '#0b1920' },
  petal: { label: 'Blossom', color: '#ffb6ce', sky: '43deg', base: '#1c111f' },
  mist: { label: 'Moonlight', color: '#aaccff', sky: '-20deg', base: '#0e1421' },
};
let theme = storage.choice('theme', Object.keys(themes));
function applyTheme() {
  const t = themes[theme],
    root = document.documentElement;
  root.dataset.theme = theme;
  root.style.setProperty('--sky', t.sky);
  root.style.setProperty('--accent', t.color);
  root.style.setProperty('--bg', t.base);
  document.querySelector('meta[name=theme-color]').content = t.base;
}
function pickTheme() {
  openPanel(
    '<div class="pad"><h2 id="panelTitle">Choose a theme</h2><div class="themes">' +
      Object.entries(themes)
        .map(
          ([key, t]) =>
            '<button data-choice="' +
            key +
            '" aria-pressed="' +
            (key === theme) +
            '" style="--sky:' +
            t.sky +
            ';--chip:' +
            t.color +
            ';--base:' +
            t.base +
            '"><span aria-hidden="true"></span><b>' +
            t.label +
            '</b></button>',
        )
        .join('') +
      '</div><small>Your choice stays in this browser.</small></div>',
    'themes',
  );
  panelBody.querySelectorAll('[data-choice]').forEach(
    (btn) =>
      (btn.onclick = () => {
        panel.close();
        if (theme === btn.dataset.choice) return;
        theme = btn.dataset.choice;
        storage.set('theme', theme);
        const root = document.documentElement;
        if (root.dataset.motion !== 'on' || !document.startViewTransition) return applyPreferences();
        const bounds = byId('themes').getBoundingClientRect();
        root.style.setProperty(
          '--origin',
          bounds.left + bounds.width / 2 + 'px ' + (bounds.top + bounds.height / 2) + 'px',
        );
        document.startViewTransition(applyPreferences);
      }),
  );
}
byId('themes').onclick = pickTheme;
byId('surprise').onclick = () => pick();

const genres = {
  'All games': 'pad',
  Racing: 'wheel',
  Simulation: 'box',
  Action: 'aim',
  Survival: 'peaks',
  Strategy: 'chess',
  Arcade: 'joystick',
};
const picks = [
  'blockhaven',
  'f1-2026',
  'outbreak',
  'deepstrike',
  'streetline',
  'stillwater',
  'yolk-brawl',
  'rigworks',
  'torque',
  'frontline',
  'nightshift',
  'cutline',
];
const curated = [...picks.map(gameById), ...games.filter((g) => !picks.includes(g.id))];
const sections = { discover: 'Game library', favorites: 'Favorites', recent: 'Recently played' };
const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const searchIndex = new Map(
  games.map((g) => [g, normalize([g.name, g.id, g.genre, g.type, g.keywords, g.desc].join(' '))]),
);

function gameCard(g, index) {
  const external = g.url.startsWith('https:');
  return `<article class="card" style="--index:${Math.min(index, 9)}">
    <a data-play="${g.id}" href="${g.url}" ${external ? 'aria-description="Opens the original game on another site"' : ''}>
      <div class="art"><div class="cover">${artwork(g)}</div><span class="go">${icon('play')}</span></div>
      <div class="caption">
        <h3>${g.name} ${external ? icon('external') : ''}</h3>
        <div class="meta">${g.genre}<i></i>${g.type}</div>
        <p>${g.desc}</p>
      </div>
    </a>
    <button class="glass save" data-save="${g.id}">${icon('heart')}</button>
    <button class="details" data-info="${g.id}" title="Game details" aria-label="About ${g.name}">${icon('info')}</button>
  </article>`;
}

function render() {
  const q = search.value.trim();
  const terms = q.split(/\s+/).map(normalize).filter(Boolean);
  const pool =
    tab === 'favorites' ? favorites.map(gameById) : tab === 'recent' ? recent.map(gameById) : curated;
  matches = pool.filter(
    (g) => (genre === 'All games' || g.genre === genre) && terms.every((t) => searchIndex.get(g).includes(t)),
  );
  if (sort.value === 'alpha' || sort.value === 'reverse') {
    matches.sort((a, b) => a.name.localeCompare(b.name) * (sort.value === 'alpha' ? 1 : -1));
  } else if (sort.value === 'newest') {
    matches.sort((a, b) => games.indexOf(a) - games.indexOf(b));
  } else if (sort.value === 'recent') {
    const rank = (g) => (recent.includes(g.id) ? recent.indexOf(g.id) : games.length);
    matches.sort((a, b) => rank(a) - rank(b));
  }
  hero.hidden = tab !== 'discover' || !!q;
  byId('heading').textContent = q && tab === 'discover' ? 'Search results' : sections[tab];
  byId('count').textContent = matches.length;
  byId('orderText').textContent = sort.selectedOptions[0].textContent;
  sort.title = 'Sort by ' + byId('orderText').textContent;
  byId('random').disabled = matches.length === 0;
  byId('surprise').disabled = matches.length === 0;
  byId('random').hidden = !hero.hidden;
  document.querySelectorAll('[data-tab]').forEach((link) => {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document
    .querySelectorAll('[data-genre]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.genre === genre));
  grid.classList.toggle('searching', !!q);
  grid.innerHTML = matches.map(gameCard).join('');
  grid.querySelectorAll('[data-save]').forEach(saveLabel);
  const empty = byId('empty');
  empty.hidden = matches.length > 0;
  if (!matches.length) {
    const filtered = pool.length > 0;
    const [title, hint] = filtered
      ? ['No games found', 'Try another title or genre.']
      : tab === 'favorites'
        ? ['No favorites yet', 'Select the heart on any game to save it here.']
        : ['No recent games', 'Games you open will appear here on this device.'];
    empty.innerHTML = `${icon(filtered ? 'magnify' : tab === 'favorites' ? 'heart' : 'history')}<h3>${title}</h3>
      <p>${hint}</p><button class="primary">${filtered ? 'Clear filters' : 'Browse games'}</button>`;
    empty.querySelector('button').onclick = () => {
      if (!filtered) navigate('discover');
      else {
        genre = 'All games';
        search.value = '';
        render();
        search.focus();
      }
    };
  }
}
function navigate(next, push = true) {
  tab = next;
  if (push)
    history.pushState({}, '', { discover: '#games', favorites: '#favorites', recent: '#recent' }[tab]);
  genre = 'All games';
  search.value = '';
  sort.options[0].textContent = tab === 'favorites' ? 'Last saved' : 'Featured';
  sort.value = tab === 'recent' ? 'recent' : 'featured';

  sort.options[0].hidden = tab === 'recent';
  sort.options[0].disabled = tab === 'recent';
  byId('filters').scrollLeft = 0;
  render();
  window.scrollTo(0, 0);
}
function readTab() {
  return ['#favorites', '#recent'].includes(location.hash) ? location.hash.slice(1) : 'discover';
}
document.querySelectorAll('[data-tab]').forEach(
  (link) =>
    (link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(link.dataset.tab);
    }),
);
byId('filters').innerHTML = Object.entries(genres)
  .map(([name, key]) => `<button data-genre="${name}">${icon(key)}${name}</button>`)
  .join('');
byId('filters').onclick = (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  genre = button.dataset.genre;
  button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  render();
  const top = byId('games').getBoundingClientRect().top;
  if (top < document.querySelector('header').offsetHeight) byId('games').scrollIntoView();
};
sort.onchange = render;
search.addEventListener('input', () => {
  render();
  window.scrollTo(0, 0);
});
document.querySelectorAll('button[data-layout]').forEach(
  (b) =>
    (b.onclick = () => {
      layout = b.dataset.layout;
      storage.set('layout', layout);
      applyPreferences();
    }),
);

function openPanel(content, name) {
  panel.dataset.name = name;
  panelBody.innerHTML = content;
  panelBody.querySelectorAll('[data-save]').forEach(saveLabel);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
function details(game, random = false) {
  const external = game.url.startsWith('https:');
  openPanel(
    `<div class="art"><div class="cover">${artwork(game)}</div></div>
    <div class="pad">
      <div class="eyebrow"><i class="stripes"></i>${game.genre} · ${game.type}</div>
      <h2 id="panelTitle">${game.name}</h2>
      <p>${game.desc}</p>
      <div class="actions">
        <a class="primary" data-play="${game.id}" href="${game.url}">${icon(external ? 'external' : 'play')}${external ? 'Visit game' : 'Play now'}</a>
        <button class="glass save" data-save="${game.id}">${icon('heart')}</button>
        ${random && matches.length > 1 ? `<button id="again" class="glass" title="Pick another game" aria-label="Pick another game">${icon('dice')}</button>` : ''}
      </div>
    </div>`,
    'detail',
  );
  if (byId('again')) byId('again').onclick = () => pick(game.id);
}
function pick(skip) {
  const pool = matches.filter((g) => g.id !== skip);
  if (!pool.length) return;
  details(pool[Math.floor(Math.random() * pool.length)], true);
  if (skip) (byId('again') || panelBody.querySelector('a')).focus();
}
byId('random').onclick = () => pick();
panel.querySelector('.close').onclick = () => panel.close();
panel.onclick = (e) => {
  if (e.target === panel) panel.close();
};
function settings() {
  const choices = (key, active, labels) =>
    Object.entries(labels)
      .map(
        ([value, label]) =>
          `<button data-pref="${key}" value="${value}" aria-pressed="${value === active}">${label}</button>`,
      )
      .join('');
  openPanel(
    `<div class="pad"><h2 id="panelTitle">Arcade settings</h2>
    <fieldset><legend>Cursor</legend><div class="switch">${choices('cursor', cursor, { pixel: 'Pixel', bolt: 'Bolt', scope: 'Crosshair', system: 'System' })}</div></fieldset>
    <div class="check">Cursor color<div class="palette" role="group" aria-label="Cursor color">
      ${Object.entries(accents)
        .map(
          ([name, color]) =>
            '<button data-pref="tone" value="' +
            name +
            '" title="' +
            name +
            '" aria-label="' +
            name +
            '" style="--swatch:' +
            (color || themes[theme].color) +
            '" aria-pressed="' +
            (name === tone) +
            '"></button>',
        )
        .join('')}
    </div></div>
    <label class="check">Cursor trail &amp; sparks<input type="checkbox" id="fx" ${trail ? 'checked' : ''}></label>
    <label class="check">Animations<input type="checkbox" id="anim" ${motion ? 'checked' : ''}></label>
    <small id="systemNote" ${motionQuery.matches ? '' : 'hidden'}>Your device’s reduced motion setting pauses effects.</small>
    <fieldset><legend>Grid card size</legend><div class="switch">${choices('view', size, { compact: 'Small', medium: 'Medium', large: 'Large' })}</div></fieldset>
    <small>Preferences, favorites, and recent games stay in this browser.</small>
  </div>`,
    'settings',
  );
  panelBody.querySelectorAll('[data-pref]').forEach(
    (b) =>
      (b.onclick = () => {
        const pref = b.dataset.pref;
        if (pref === 'cursor') cursor = b.value;
        else if (pref === 'tone') tone = b.value;
        else {
          size = b.value;
          layout = 'grid';
          storage.set('layout', layout);
        }
        storage.set(pref, b.value);
        b.parentNode
          .querySelectorAll('button')
          .forEach((item) => item.setAttribute('aria-pressed', item === b));
        applyPreferences();
      }),
  );
  byId('fx').onchange = (e) => {
    trail = e.target.checked;
    storage.set('trail', trail ? 'on' : 'off');
    applyPreferences();
  };
  byId('anim').onchange = (e) => {
    motion = e.target.checked;
    storage.set('motion', motion ? 'on' : 'off');
    applyPreferences();
  };
}
byId('preferences').onclick = settings;
function about() {
  openPanel(
    `<div class="pad">
    <h2 id="panelTitle">About Gamez</h2>
    <p>Gamez is a collection of ${games.length} free browser games. Select a cover to play or use the info button for a closer look. Games open on their own pages with their own controls.</p>
    <p>Hearts save your picks in this browser. Use Surprise me or the die to pick a random game from your current results.</p>
    <div class="check">Find a game <kbd>/</kbd></div>
    <div class="check">Pick a random game <kbd>R</kbd></div>
    <div class="check">Close or clear search <kbd>Esc</kbd></div>
  </div>`,
    'about',
  );
}
byId('more').onclick = (e) => {
  e.preventDefault();
  about();
};
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || e.altKey || e.isComposing) return;
  const typing = e.target === search;
  if ((!typing && e.key === '/') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault();
    search.focus();
    search.select();
  } else if (typing && e.key === 'Escape') {
    e.preventDefault();
    search.value = '';
    render();
    search.blur();
  } else if (typing && e.key === 'Enter' && matches.length) {
    e.preventDefault();
    if (matches.length === 1) grid.querySelector('a').click();
    else grid.querySelector('a').focus();
  } else if (
    !typing &&
    !e.ctrlKey &&
    !e.metaKey &&
    e.key.toLowerCase() === 'r' &&
    !e.repeat &&
    !e.target.closest('select,input,textarea,[contenteditable]')
  ) {
    pick();
  }
});
function syncLibrary() {
  favorites = storage.ids('favorites');
  recent = storage.ids('recent');
  render();
  document.querySelectorAll('[data-save]').forEach(saveLabel);
}
window.addEventListener('storage', (e) => {
  if (!e.key || ['gamez-favorites', 'gamez-recent'].includes(e.key)) syncLibrary();
});
window.addEventListener('pageshow', (e) => {
  if (e.persisted) syncLibrary();
});
window.addEventListener('popstate', () => {
  if (panel.open) panel.close();
  navigate(readTab(), false);
});
motionQuery.addEventListener('change', () => {
  applyPreferences();
  if (byId('systemNote')) byId('systemNote').hidden = !motionQuery.matches;
});

byId('year').textContent = new Date().getFullYear();
applyPreferences();

navigate(readTab(), false);
if (location.hash === '#about') about();
