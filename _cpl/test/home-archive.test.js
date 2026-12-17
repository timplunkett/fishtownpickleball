// The landing page's two boxes (cpl/home.js), the links into the playoffs
// page they carry, and the /cpl/archive/ stub that forwards there.
//
// The landing page is built from cpl/compiled/catalog.js, so the cases worth
// pinning are the ones the old league-per-panel layout could not express: a
// league between seasons, both leagues between seasons, and a season two
// leagues both played. The playoffs page itself, finished seasons included, is
// playoff-overview.test.js's.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const CPL = path.join(__dirname, '../../cpl');

// A DOM stub thin enough to run under node:test and thick enough for two pages
// that only ever create elements, set text, and listen for change.
function makeElement(tag) {
  const element = {
    tagName: String(tag || 'div').toUpperCase(),
    className: '',
    textContent: '',
    innerHTML: '',
    value: '',
    hidden: false,
    title: '',
    children: [],
    attributes: {},
    listeners: {},
    appendChild(child) {
      element.children.push(child);
      return child;
    },
    setAttribute(name, value) { element.attributes[name] = value; },
    getAttribute(name) { return element.attributes[name]; },
    removeAttribute(name) { delete element.attributes[name]; },
    addEventListener(type, fn) {
      (element.listeners[type] = element.listeners[type] || []).push(fn);
    },
    // Lets a test drive a listener the page attached, e.g. a click on the strip.
    fire(type, event = {}) {
      (element.listeners[type] || []).slice().forEach((fn) => fn(event));
    },
    get firstChild() { return element.children[0] || null; },
    // Enough of a box for the archive's season strip to measure itself and
    // decide whether its pills have scrolled off the end of it. Settable, so a
    // test can put a season above or below the sticky ceiling.
    rect: { width: 900, height: 40, top: 500, left: 0, right: 900, bottom: 540 },
    getBoundingClientRect() { return element.rect; },
    scrollLeft: 0,
    scrollWidth: 900,
    clientWidth: 900,
    scrollIntoView() { element.scrolledIntoView = true; },
    // The strip rebuilds its own chips from innerHTML, which is the only query
    // either page runs; anything else legitimately finds nothing here.
    querySelectorAll(selector) {
      if (selector !== 'a[href^="#"]') return [];
      element.chips = element.chips || new Map();
      return [...element.innerHTML.matchAll(/href="#([^"]+)"/g)].map(([, id]) => {
        if (!element.chips.has(id)) {
          const chip = makeElement('a');
          chip.setAttribute('href', `#${id}`);
          element.chips.set(id, chip);
        }
        return element.chips.get(id);
      });
    },
    querySelector: () => null,
    closest: () => null,
    style: {
      props: new Map(),
      setProperty(name, value) { this.props.set(name, String(value)); },
      getPropertyValue(name) { return this.props.get(name) || ''; },
    },
  };
  return element;
}

// Every element the pages ask for by id, created on demand so a page that looks
// for one this test does not care about still runs.
function makeDocument(ids) {
  const elements = new Map();
  for (const id of ids) elements.set(id, makeElement('div'));
  return {
    elements,
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, makeElement('div'));
      return elements.get(id);
    },
    // An element that is given an id becomes findable by it, the way appending
    // it to the document would in a browser. The archive's season strip is built
    // by looking its sections back up by id, so a createElement that dropped
    // them on the floor would have the strip pointing at conjured empties.
    createElement(tag) {
      const element = makeElement(tag);
      let id = '';
      Object.defineProperty(element, 'id', {
        get: () => id,
        set: (value) => { id = String(value); elements.set(id, element); },
      });
      return element;
    },
    addEventListener() {},
    body: makeElement('body'),
    // The archive publishes its strip's measured height here, for the
    // scroll-margin the stylesheet spends on each season.
    documentElement: makeElement('html'),
  };
}

function runPage(file, { catalog, ids, playoffs, hash = '', search = '', hidden = [], storage = {} } = {}) {
  const document = makeDocument(ids);
  // Elements the markup ships hidden, so a test can tell "the page showed it"
  // from "nothing touched it".
  hidden.forEach((id) => { document.getElementById(id).hidden = true; });
  const navigated = [];
  const replaced = [];
  const scrolled = [];
  const frames = [];
  const context = {
    document,
    URLSearchParams,
    setTimeout,
    clearTimeout,
    console: { warn() {}, error() {} },
    // The archive's season strip coalesces scrolls to a frame. Queued rather
    // than run on the spot, because the page holds the handle this returns as
    // its "a frame is already pending" flag — running the callback before the
    // assignment lands would leave that flag set for good and swallow every
    // scroll after the first. `fire` drains the queue.
    requestAnimationFrame: (fn) => frames.push(fn),
    history: { replaceState(_state, _title, url) { replaced.push(url); } },
    scrollTo: (options) => scrolled.push(options),
    // Seeded per test: the Favorites box reads cpl.favorites.v1 back from here.
    localStorage: {
      getItem: (key) => (Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null),
      setItem: (key, value) => { storage[key] = String(value); },
    },
  };
  context.window = context;
  context.globalThis = context;
  context.window.addEventListener = (type, fn) => {
    (context.pageListeners[type] = context.pageListeners[type] || []).push(fn);
  };
  context.pageListeners = {};
  context.location = {
    hash,
    search,
    pathname: '/cpl/',
    get href() { return 'http://x/cpl/'; },
    set href(value) { navigated.push(value); },
  };
  context.window.location = context.location;
  if (catalog) context.CPL_CATALOG = catalog;
  if (playoffs) context.CPL_PLAYOFFS = playoffs;

  vm.runInNewContext(fs.readFileSync(path.join(CPL, 'compiled', 'shared.js'), 'utf8'), context);
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  return {
    context,
    document,
    navigated,
    replaced,
    scrolled,
    el: (id) => document.getElementById(id),
    rootStyle: () => document.documentElement.style,
    // Fires what the page attached to window, e.g. the scroll that re-marks the
    // strip's current season, then runs whatever frame that scheduled.
    fire(type, event = {}) {
      (context.pageListeners[type] || []).forEach((fn) => fn(event));
      while (frames.length) frames.shift()();
    },
  };
}

// Descend the element tree collecting whatever `pick` returns for each node.
function collect(root, pick) {
  const out = [];
  const walk = (node) => {
    const value = pick(node);
    if (value !== undefined) out.push(value);
    (node.children || []).forEach(walk);
  };
  walk(root);
  return out;
}

const selectsIn = (root) => collect(root, (node) => (node.tagName === 'SELECT' ? node : undefined));
// Every real option's value, skipping the disabled placeholder.
const optionValues = (select) => [...select.innerHTML.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]);
const textsIn = (root, className) => collect(
  root,
  (node) => (node.className === className ? node.textContent : undefined),
);

// The numeric order the compiler stamps on each season. Derived here from the
// slug so the fixtures stay readable; the real one comes from the season number.
const SEASON_NUMBER = { spring: 1, summer: 2, fall: 3, winter: 4 };
const season = (slug, label, status, divisions) => {
  const [year, name] = slug.split('-');
  return {
    slug,
    label,
    status,
    order: Number(year) * 10 + (SEASON_NUMBER[name] || 0),
    landingSlug: divisions[0] ? divisions[0].slug : '',
    divisions,
  };
};

const TRAVEL_DIVS = [{ slug: 'aaaa1111', divisionName: '3.5' }, { slug: 'bbbb2222', divisionName: '4.5 Mens' }];
const LOCAL_DIVS = [{ slug: 'cccc3333', divisionName: '3.5 - 4.0', clubName: 'Bounce - Philly' }];

// Both leagues live, on different season names — which is the normal state, since
// Cross Club plays spring and fall and the local league ran a summer season.
const BOTH_LIVE = {
  leagues: [
    {
      key: 'travel',
      label: 'Cross Club League',
      current: '2026-fall',
      seasons: [
        season('2026-fall', 'Fall 2026', 'current', TRAVEL_DIVS),
        season('2026-spring', 'Spring 2026', 'archived', [{ slug: 'dddd4444', divisionName: '4.5' }]),
      ],
    },
    {
      key: 'local',
      label: 'Local Leagues',
      current: '2026-summer',
      seasons: [season('2026-summer', 'Summer 2026', 'current', LOCAL_DIVS)],
    },
  ],
};

const HOME_IDS = [
  'now-select-host', 'now-empty', 'now-season', 'archive-panel', 'archive-summary',
  'archive-list', 'data-freshness', 'player-search', 'player-results', 'finder-hint',
  'now-playoffs', 'archive-link',
];

function runHome(catalog) {
  return runPage(path.join(CPL, 'home.js'), { catalog, ids: HOME_IDS, hidden: ['now-empty', 'now-playoffs'] });
}

// --- The landing page's Favorites box --------------------------------------

// The catalog carries each division's match day; BOTH_LIVE's divisions get one
// apiece here so the Favorites box has something to look up.
const WITH_DAYS = JSON.parse(JSON.stringify(BOTH_LIVE));
WITH_DAYS.leagues[0].seasons[0].divisions[0].typicalDay = 'Thursdays';
WITH_DAYS.leagues[0].seasons[0].divisions[1].typicalDay = 'Mondays';
WITH_DAYS.leagues[1].seasons[0].divisions[0].typicalDay = 'Wednesdays';

function runHomeWithFavorites(catalog, favorites) {
  const storage = { 'cpl.favorites.v1': JSON.stringify(favorites) };
  return runPage(path.join(CPL, 'home.js'), {
    catalog,
    ids: [...HOME_IDS, 'favorites-panel', 'favorites-summary', 'favorites-list'],
    hidden: ['now-empty', 'now-playoffs', 'favorites-panel'],
    storage,
  });
}

// One <li> per favorite, keyed by label, holding its meta span's two parts.
function favoriteRows(app) {
  return [...app.el('favorites-list').innerHTML.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, row]) => ({
    label: /favorites-list-label">([^<]*)</.exec(row)[1],
    context: (/favorites-list-context">([^<]*)</.exec(row) || [])[1],
    day: (/favorites-list-day">([^<]*)</.exec(row) || [])[1],
    hasMeta: row.includes('favorites-list-meta'),
  }));
}

test('a starred team shows its division and, separately, the day it plays', () => {
  const app = runHomeWithFavorites(WITH_DAYS, {
    team: [{ id: 'team:travel:2026-fall:bbbb2222:bounce-philly', label: 'Bounce Philly', context: 'Cross Club League 4.5 Mens', addedAt: 1 }],
  });
  assert.deepEqual(favoriteRows(app), [
    { label: 'Bounce Philly', context: 'Cross Club League 4.5 Mens', day: 'Mondays', hasMeta: true },
  ]);
});

test('a starred division gets a meta line holding only its day', () => {
  const app = runHomeWithFavorites(WITH_DAYS, {
    division: [{ id: 'division:local:2026-summer:cccc3333', label: 'Bounce - Philly 3.5 - 4.0', addedAt: 1 }],
  });
  assert.deepEqual(favoriteRows(app), [
    { label: 'Bounce - Philly 3.5 - 4.0', context: undefined, day: 'Wednesdays', hasMeta: true },
  ]);
});

// The id is the person, not a roster spot, so there is no one division to ask.
test('a starred player gets no day', () => {
  const app = runHomeWithFavorites(WITH_DAYS, {
    player: [{ id: 'player:12345', label: 'Pat Smith', context: 'Bounce Philly — Cross Club League 3.5', addedAt: 1 }],
  });
  assert.deepEqual(favoriteRows(app), [
    { label: 'Pat Smith', context: 'Bounce Philly — Cross Club League 3.5', day: undefined, hasMeta: true },
  ]);
});

test('a division the catalog has no day for, or no longer lists, shows none', () => {
  const app = runHomeWithFavorites(BOTH_LIVE, {
    division: [
      { id: 'division:travel:2026-fall:aaaa1111', label: 'Cross Club League 3.5', addedAt: 2 },
      { id: 'division:travel:2024-fall:gone0000', label: 'Cross Club League 3.0', addedAt: 1 },
    ],
  });
  assert.deepEqual(favoriteRows(app), [
    { label: 'Cross Club League 3.5', context: undefined, day: undefined, hasMeta: false },
    { label: 'Cross Club League 3.0', context: undefined, day: undefined, hasMeta: false },
  ]);
});

// The catalog reads the day back out of each data file with a regex rather than
// executing a multi-megabyte script, so pin it against what the compiler writes —
// including a same-named key further down that must not be mistaken for meta's.
test('the catalog reads a division\'s match day back out of its data file', () => {
  const os = require('node:os');
  const { writeDataScript } = require('../modules/compiler');
  const { readCompiledTypicalDay } = require('../modules/catalog');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpl-typical-day-'));
  try {
    writeDataScript(path.join(dir, 'data-aaaa1111.js'), {
      teams: [{ name: 'Decoy', extra: { typicalDay: 'Fridays' } }],
      meta: { asOf: '2026-01-01T00:00:00Z', divisionSlug: 'aaaa1111', typicalDay: 'Thursdays' },
    });
    writeDataScript(path.join(dir, 'data-bbbb2222.js'), {
      teams: [{ name: 'Decoy', extra: { typicalDay: 'Fridays' } }],
      meta: { divisionSlug: 'bbbb2222', typicalDay: null },
    });
    assert.equal(readCompiledTypicalDay(dir, 'aaaa1111'), 'Thursdays');
    assert.equal(readCompiledTypicalDay(dir, 'bbbb2222'), '');
    assert.equal(readCompiledTypicalDay(dir, 'missing0'), '');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// --- The landing page's Now playing box ------------------------------------

test('one picker holds every live division, across both leagues', () => {
  const app = runHome(BOTH_LIVE);
  const select = selectsIn(app.el('now-select-host'))[0];
  assert.ok(select, 'no picker was built');
  const values = optionValues(select);
  assert.deepEqual(values, [
    'travel/2026-fall/?d=aaaa1111',
    'travel/2026-fall/?d=bbbb2222',
    'local/2026-summer/?d=cccc3333',
  ]);
});

// Season is the grouping, not league. Two leagues live on differently-named
// seasons is the normal state, and it is the case that needs the optgroups.
test('optgroups appear per season when more than one is live', () => {
  const app = runHome(BOTH_LIVE);
  const html = selectsIn(app.el('now-select-host'))[0].innerHTML;
  assert.equal((html.match(/<optgroup/g) || []).length, 2);
  assert.ok(html.includes('label="Fall 2026"'));
  assert.ok(html.includes('label="Summer 2026"'));
});

// A single group heading repeats what the panel head already says — the same
// rule the Division selector on every dashboard follows.
test('a lone live season needs no optgroup', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  const local = catalog.leagues.find((league) => league.key === 'local');
  local.current = null;
  local.seasons[0].status = 'archived';

  const app = runHome(catalog);
  const select = selectsIn(app.el('now-select-host'))[0];
  assert.ok(!select.innerHTML.includes('<optgroup'), 'grouped a single season under a heading');
  assert.equal(app.el('now-season').textContent, 'Fall 2026 · 2 divisions');
  // And the league that is between seasons contributes nothing rather than
  // appearing as a heading over an empty picker.
  assert.deepEqual(optionValues(select), ['travel/2026-fall/?d=aaaa1111', 'travel/2026-fall/?d=bbbb2222']);
});

test('the panel head counts seasons and divisions when several are live', () => {
  const app = runHome(BOTH_LIVE);
  assert.equal(app.el('now-season').textContent, '2 seasons · 3 divisions');
});

test('both leagues between seasons reads as a lull, not a fault', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues.forEach((league) => {
    league.current = null;
    league.seasons.forEach((entry) => { entry.status = 'archived'; });
  });

  const app = runHome(catalog);
  assert.equal(selectsIn(app.el('now-select-host')).length, 0);
  assert.equal(app.el('now-empty').hidden, false);
  assert.equal(app.el('now-season').textContent, '');
  // The playoff overview carries current seasons only, so it would be empty.
  assert.equal(app.el('now-playoffs').hidden, true);
});

// The markup ships it hidden, as it does the empty line. A live season whose
// league has posted no bracket yet would open on a page of pod tables saying
// the draw is not out, so the link waits for one.
test('the playoff overview link waits for a live division to have a bracket', () => {
  const app = runHome(BOTH_LIVE);
  assert.equal(app.el('now-playoffs').hidden, true);
  assert.equal(app.el('now-playoffs').innerHTML, '');
});

// A bracket in an archived season is not one being played.
test('a finished season\'s bracket does not bring the playoff overview link back', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues[0].seasons[1].divisions[0].bracket = true;
  const app = runHome(catalog);
  assert.equal(app.el('now-playoffs').hidden, true);
});

// Opened on the season with the bracket. With two seasons live the page
// would otherwise open on the newer one, which here has none.
test('the playoff overview link shows once a live division has a bracket, opening its season', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues[0].seasons[0].divisions[1].bracket = true;
  const app = runHome(catalog);
  assert.equal(app.el('now-playoffs').hidden, false);
  assert.match(app.el('now-playoffs').innerHTML, /<a href="playoffs\/\?season=2026-fall" class="app-link">Playoff overview →<\/a>/);
});

test('a travel option is a bare bracket and a local one names its club', () => {
  const app = runHome(BOTH_LIVE);
  const html = selectsIn(app.el('now-select-host'))[0].innerHTML;
  assert.match(html, />Mens 4\.5</);
  assert.match(html, /Bounce - Philly — 3\.5 - 4\.0/);
});

test('choosing a division navigates to it', () => {
  const app = runHome(BOTH_LIVE);
  const select = selectsIn(app.el('now-select-host'))[0];
  select.value = 'travel/2026-fall/?d=bbbb2222';
  select.listeners.change.forEach((fn) => fn());
  assert.deepEqual(app.navigated, ['travel/2026-fall/?d=bbbb2222']);
});

// --- The cross-league Player Finder -----------------------------------------
//
// The finder lazy-loads player-index.js and dupr-ratings.js on first focus or
// keystroke (see cpl/home.js). This stub skips the network fetch those two
// script tags stand for and drops the pre-decoded index straight onto
// PLAYER_INDEX (the same plain-array shape CPLShared.getPlayerIndex() already
// falls through to, per the "legacy plain-array index" case in
// shared.test.js), so what is under test is home.js's own grouping — not the
// pack/unpack round trip, which shared.test.js covers separately.
function runFinder(entries, duprRatings) {
  const app = runHome(BOTH_LIVE);
  app.context.PLAYER_INDEX = entries;
  app.context.DUPR_RATINGS = duprRatings || {};
  // Both script tags "load" successfully with nothing further to do — the data
  // they would have defined is already on the context above.
  app.document.body.appendChild = (node) => {
    if (node && node.onload) node.onload();
    return node;
  };
  return app;
}

// setTimeout/clearTimeout come from Node's real timers (see the context built
// in runPage), so the finder's 120ms debounce is real time to wait out, and
// its continuations past that are still real promise microtasks — the same
// two-step wait other-leagues.test.js's nextTick() uses.
async function search(app, query) {
  const input = app.el('player-search');
  input.value = query;
  (input.listeners.input || []).forEach((fn) => fn());
  await new Promise((resolve) => { setTimeout(resolve, 150); });
  await new Promise((resolve) => { setTimeout(resolve, 0); });
  await new Promise((resolve) => { setTimeout(resolve, 0); });
}

const cardNames = (app) => [...app.el('player-results').innerHTML.matchAll(
  /<div class="player-result-name">([^<]*)/g,
)].map((m) => m[1]);

// The bug this fixes: a re-registration or a corrected roster spelling mints a
// new playerId, so the same real person's two roster rows used to group into
// two separate cards. Both rows carry the same DUPR id here, the one thing
// that survived the rename, so they now belong to one card.
test('two playerIds sharing a DUPR id are one result, named for the more recent entry', async () => {
  const entries = [
    {
      name: 'Joshin Reddy', team: 'Aces', division: '3.5', slug: 'aaaa1111', league: 'travel',
      season: '2026-spring', seasonLabel: 'Spring 2026', archived: true, playerId: 'pid-old', dupr: 'DUPR1',
    },
    {
      name: 'Joshin Darreddy', team: 'Bandits', division: '4.0', slug: 'bbbb2222', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-new', dupr: 'DUPR1',
    },
  ];
  const app = runFinder(entries);
  await search(app, 'Joshin');
  assert.deepEqual(cardNames(app), ['Joshin Darreddy'], 'the current-season name should win, as one card');
  const html = app.el('player-results').innerHTML;
  assert.match(html, /Aces/, 'the archived row is still listed under the merged card');
  assert.match(html, /Bandits/);
});

// Two different real people can share a display name (or one can be a name
// substring match of the other's, as here) — nothing should merge them just
// because a query happens to match both.
test('the same name with two different DUPR ids stays two results', async () => {
  const entries = [
    {
      name: 'Will Kayal', team: 'Aces', division: '3.5', slug: 'aaaa1111', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-1', dupr: 'DUPRA',
    },
    {
      name: 'Will Kayal', team: 'Bandits', division: '4.0', slug: 'bbbb2222', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-2', dupr: 'DUPRB',
    },
  ];
  const app = runFinder(entries);
  await search(app, 'Kayal');
  assert.equal(cardNames(app).length, 2, 'distinct DUPR ids are distinct people, not one merged card');
});

// An entry the DUPR refresh has never reached has no `dupr` field at all —
// grouping has to fall back to playerId exactly as it did before this change,
// not treat every DUPR-less entry as unidentified and merge them together.
test('entries with no DUPR id on file still group by playerId', async () => {
  const entries = [
    {
      name: 'Nora North', team: 'Aces', division: '3.5', slug: 'aaaa1111', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-nora',
    },
    {
      name: 'Nora North', team: 'Crushers', division: '3.0', slug: 'cccc3333', league: 'local',
      season: '2026-summer', seasonLabel: 'Summer 2026', archived: false, playerId: 'pid-nora',
    },
    {
      name: 'Otto Osgood', team: 'Bandits', division: '4.0', slug: 'bbbb2222', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-otto',
    },
  ];
  const app = runFinder(entries);
  await search(app, 'N');
  assert.deepEqual(cardNames(app), ['Nora North'], 'the two DUPR-less rows for the same playerId did not merge into one card');
});

test('a person-level DUPR rating shown on the card comes from the most recent entry', async () => {
  const entries = [
    {
      name: 'Ivy Ives', team: 'Aces', division: '3.5', slug: 'aaaa1111', league: 'travel',
      season: '2026-spring', seasonLabel: 'Spring 2026', archived: true, playerId: 'pid-old', dupr: 'DUPR9',
    },
    {
      name: 'Ivy Ives', team: 'Bandits', division: '4.0', slug: 'bbbb2222', league: 'travel',
      season: '2026-fall', seasonLabel: 'Fall 2026', archived: false, playerId: 'pid-new', dupr: 'DUPR9',
    },
  ];
  const app = runFinder(entries, { 'pid-old': { rating: 3.1 }, 'pid-new': { rating: 3.7 } });
  await search(app, 'Ivy');
  const html = app.el('player-results').innerHTML;
  // The literal separator here is a non-breaking space, not U+0020 — \s covers it.
  assert.match(html, /DUPR\s+3\.700/, "the current playerId's rating should be shown");
  assert.ok(!html.includes('3.100'), "the archived playerId's rating was shown instead of the current one's");
});

// --- The archive box on the landing page -----------------------------------

test('the archive box is hidden until a season has finished', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues[0].seasons = catalog.leagues[0].seasons.filter((entry) => entry.status === 'current');
  const app = runHome(catalog);
  // An "Archive" heading over nothing invites someone to wonder what is missing.
  assert.equal(app.el('archive-panel').hidden, true);
});

test('the archive box counts what is behind the link and names the seasons', () => {
  const app = runHome(BOTH_LIVE);
  // Each season is a link to it on the playoffs page, and so is the box's own
  // link, to the newest one: the archive page opened on it, at the top.
  const seasons = collect(app.el('archive-list'), (node) => (node.className === 'archive-list-season' ? node : undefined));
  assert.deepEqual(seasons.map((node) => node.tagName), ['A']);
  assert.equal(seasons[0].getAttribute('href'), 'playoffs/?season=2026-spring');
  assert.equal(app.el('archive-link').getAttribute('href'), 'playoffs/?season=2026-spring');
  assert.equal(app.el('archive-panel').hidden, false);
  assert.equal(app.el('archive-summary').textContent, '1 finished season · 1 division');
  assert.deepEqual(
    textsIn(app.el('archive-list'), 'archive-list-season'),
    ['Spring 2026'],
  );
  assert.deepEqual(
    textsIn(app.el('archive-list'), 'archive-list-meta'),
    ['Cross Club League'],
  );
});

// Next season's shell, while this one is pinned current (see seasons.js).
const withUpcoming = (divisions) => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues[0].seasons.unshift(season('2026-winter', 'Winter 2026', 'upcoming', divisions));
  return catalog;
};

test('an upcoming season is not listed among the finished ones', () => {
  const app = runHome(withUpcoming([{ slug: 'eeee5555', divisionName: '3.5 Mens', asOf: '2026-10-30T00:00:00Z' }]));
  assert.deepEqual(textsIn(app.el('archive-list'), 'archive-list-season'), ['Spring 2026']);
});

test('an upcoming season follows the live ones under its own heading, uncounted', () => {
  const app = runHome(withUpcoming([
    { slug: 'eeee5555', divisionName: '3.5 Mens', asOf: '2026-10-30T00:00:00Z' },
    // Listed upstream but never compiled: opening it would show nothing.
    { slug: 'ffff7777', divisionName: '4.0 Mens' },
  ]));
  const select = selectsIn(app.el('now-select-host'))[0];
  assert.deepEqual(optionValues(select).slice(-1), ['travel/2026-winter/?d=eeee5555']);
  assert.ok(select.innerHTML.includes('label="Winter 2026 (upcoming)"'));
  assert.equal(app.el('now-season').textContent, '2 seasons · 3 divisions');
});

test('a lone live season keeps its options ungrouped only when nothing is upcoming', () => {
  const catalog = withUpcoming([{ slug: 'eeee5555', divisionName: '3.5 Mens', asOf: '2026-10-30T00:00:00Z' }]);
  catalog.leagues.splice(1, 1);
  const app = runHome(catalog);
  const html = selectsIn(app.el('now-select-host'))[0].innerHTML;
  assert.equal((html.match(/<optgroup/g) || []).length, 2);
  assert.equal(app.el('now-season').textContent, 'Fall 2026 · 2 divisions');
});

test('an upcoming season with nothing compiled yet is left out of the picker', () => {
  const app = runHome(withUpcoming([{ slug: 'eeee5555', divisionName: '3.5 Mens' }]));
  const select = selectsIn(app.el('now-select-host'))[0];
  assert.ok(!optionValues(select).some((value) => value.includes('2026-winter')));
});

test('a season both leagues played is listed once, naming both', () => {
  const catalog = JSON.parse(JSON.stringify(BOTH_LIVE));
  catalog.leagues[1].seasons.push(
    season('2026-spring', 'Spring 2026', 'archived', [{ slug: 'ffff6666', divisionName: '3.0', clubName: 'Flemington' }]),
  );
  const app = runHome(catalog);
  assert.deepEqual(textsIn(app.el('archive-list'), 'archive-list-season'), ['Spring 2026']);
  assert.deepEqual(
    textsIn(app.el('archive-list'), 'archive-list-meta'),
    ['Cross Club League, Local Leagues'],
  );
  assert.equal(app.el('archive-summary').textContent, '1 finished season · 2 divisions');
});

// --- Link styling ----------------------------------------------------------
//
// The archive's division links once carried a class that set body colour, no
// underline and no hover state, so a whole column of them read as plain text.
// The roles are defined in cpl/styles.css; these check that every link the site
// emits actually claims one of them, and that the claim resolves to a rule.

test('every link class the pages emit is defined in a stylesheet', () => {
  const css = ['styles.css', 'home.css']
    .map((file) => fs.readFileSync(path.join(CPL, file), 'utf8'))
    .join('\n');

  const sources = [
    'index.html', 'home.js', 'archive/index.html',
    'dupr-audit/index.html', 'playoffs/index.html', 'playoffs/playoffs.js',
  ].map((file) => fs.readFileSync(path.join(CPL, file), 'utf8')).join('\n');

  // Anchors carry their class either as markup or as a generated string.
  const classes = new Set();
  for (const [, value] of sources.matchAll(/<a class="([a-z- ]+)"/g)) {
    value.split(/\s+/).filter(Boolean).forEach((name) => classes.add(name));
  }
  for (const [, value] of sources.matchAll(/'<a class="([a-z- ]+)"/g)) {
    value.split(/\s+/).filter(Boolean).forEach((name) => classes.add(name));
  }

  assert.ok(classes.size >= 3, `only found ${[...classes]} — the scan stopped matching`);
  const undefinedClasses = [...classes].filter((name) => !css.includes(`.${name}`));
  assert.deepEqual(undefinedClasses, [], 'link classes with no rule behind them');
});

test('every link class shares one rule, and that rule underlines', () => {
  const css = fs.readFileSync(path.join(CPL, 'styles.css'), 'utf8');
  // One rule covering all of them is the point: the drift this replaced came
  // from each page deciding for itself what a link looked like.
  const block = /\n((?:[.a-z-]+,\n)*[.a-z-]+) \{\n([^}]*text-decoration: underline;[^}]*)\}/.exec(css);
  assert.ok(block, 'no rule sets a link underline');
  const selectors = block[1].split(',\n').map((line) => line.trim());
  ['a', '.app-link', '.pname', '.audit-link'].forEach((selector) => {
    assert.ok(selectors.includes(selector), `${selector} is not in the shared link rule`);
  });
  // Underline says "link"; colour is left to say where it goes. An accent at
  // rest would put both signals on every link and turn the dashboard's team and
  // player columns into walls of blue.
  assert.match(block[2], /color: inherit/, 'the base link rule colours links');
  assert.ok(!/var\(--accent\)/.test(block[2]), 'the base link rule is accenting every link');

  // Hover is where the accent belongs for an internal link.
  const hover = /\n((?:[.a-z-]+:hover,\n)*[.a-z-]+:hover) \{\n([^}]*)\}/.exec(css);
  assert.ok(hover, 'links have no hover state');
  ['a:hover', '.app-link:hover', '.pname:hover', '.audit-link:hover'].forEach((selector) => {
    assert.ok(hover[1].includes(selector), `${selector} has no hover state`);
  });
  assert.match(hover[2], /color: var\(--accent\)/, 'hovering a link does not turn it accent');
});

// Blue is reserved for links that leave the site, so it means something. The
// rule is an attribute selector because internal hrefs here are all relative —
// it cannot be forgotten on a new link, and the one external anchor is emitted
// by shared.js, which is generated.
test('only links that leave the site are accented', () => {
  const css = fs.readFileSync(path.join(CPL, 'styles.css'), 'utf8');
  const external = /a\[href\^="http"\] \{([^}]*)\}/.exec(css);
  assert.ok(external, 'nothing distinguishes an external link');
  assert.match(external[1], /color: var\(--accent\)/);

  // And the site's own links are still relative, or the rule above catches them
  // by mistake.
  const pages = ['index.html', 'archive/index.html', 'home.js', 'playoffs/index.html', 'playoffs/playoffs.js']
    .map((file) => fs.readFileSync(path.join(CPL, file), 'utf8')).join('\n');
  assert.ok(
    !/<a[^>]*href="https:\/\/fishtownpickleball/.test(pages),
    'an internal link is written as an absolute URL and will read as external',
  );
});

// The two things that opt out are not text links: chrome, and a whole-row
// anchor whose affordance is its hover background.
test('the opt-outs are the two documented ones and they carry their own affordance', () => {
  const css = fs.readFileSync(path.join(CPL, 'styles.css'), 'utf8')
    + fs.readFileSync(path.join(CPL, 'home.css'), 'utf8');
  assert.match(css, /\.back-link:hover/, 'back-link has no hover state');
  assert.match(css, /\.player-result-entry:hover/, 'the finder rows have no hover state');
});

// --- Season ordering -------------------------------------------------------
//
// The Archive box on the landing page and the season pills on the playoffs
// page list the same finished seasons, and the archive page once sorted them
// differently from the box: it took the order the compiler emits, which walks
// league by league, so a local season landed after every travel one however
// recently it was played. They share one comparator, and these hold them to it.

const PLAYOFFS_IDS = ['playoffs-host', 'playoffs-empty', 'playoffs-toc', 'playoffs-seasons', 'playoffs-freshness'];

function runPlayoffs(divisions, options = {}) {
  return runPage(path.join(CPL, 'playoffs', 'playoffs.js'), { ids: PLAYOFFS_IDS, playoffs: { divisions }, ...options });
}

// A finished division with nothing more than the page needs to list it.
const finishedRow = (seasonSlug, label, order, league, slug, extra = {}) => ({
  season: seasonSlug,
  seasonLabel: label,
  order,
  status: 'archived',
  league,
  slug,
  division: '3.5',
  teams: 6,
  stage: 'final',
  decidedBy: 'standings',
  podium: ['A', 'B', 'C'],
  regular: { played: 30, total: 30 },
  ...extra,
});

const seasonPills = (app) => [...app.el('playoffs-seasons').innerHTML.matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map((m) => m[1]);

test('the playoffs page orders seasons newest first, not league by league', () => {
  // Rows arrive travel-first, which is the order the compiler emits them in.
  // Summer 2026 is local and the most recent, so it has to climb to the top.
  const app = runPlayoffs([
    finishedRow('2026-spring', 'Spring 2026', 20261, 'travel', 'a0'),
    finishedRow('2025-fall', 'Fall 2025', 20253, 'travel', 'a1'),
    finishedRow('2026-summer', 'Summer 2026', 20262, 'local', 'b1', { clubName: 'Flemington' }),
  ]);
  assert.deepEqual(seasonPills(app), ['Summer 2026', 'Spring 2026', 'Fall 2025']);
});

test('the two pages order the same seasons the same way', () => {
  const seasons = [
    { slug: '2025-fall', label: 'Fall 2025', order: 20253 },
    { slug: '2026-summer', label: 'Summer 2026', order: 20262 },
    { slug: '2026-spring', label: 'Spring 2026', order: 20261 },
  ];

  // The landing page's Archive box, via the catalog.
  const catalog = {
    leagues: [
      {
        key: 'travel',
        label: 'Cross Club League',
        current: null,
        seasons: [
          season('2026-spring', 'Spring 2026', 'archived', [{ slug: 'x1', divisionName: '3.5' }]),
          season('2025-fall', 'Fall 2025', 'archived', [{ slug: 'x2', divisionName: '3.5' }]),
        ],
      },
      {
        key: 'local',
        label: 'Local Leagues',
        current: null,
        seasons: [season('2026-summer', 'Summer 2026', 'archived', [{ slug: 'x3', divisionName: '3.0', clubName: 'Flemington' }])],
      },
    ],
  };
  const box = runHome(catalog);
  const boxOrder = textsIn(box.el('archive-list'), 'archive-list-season');

  // The playoffs page, via its own rows — deliberately shuffled, since the
  // point is that neither page depends on the order it is handed.
  const page = runPlayoffs(seasons.map((entry, i) => finishedRow(entry.slug, entry.label, entry.order, 'travel', `s${i}`)));

  assert.deepEqual(seasonPills(page), boxOrder, 'the playoffs page and the Archive box disagree');
  assert.deepEqual(boxOrder, ['Summer 2026', 'Spring 2026', 'Fall 2025']);
});

// Slugs read <year>-<name>, so sorting them as strings puts Summer above Fall
// within a year. The numeric stamp is what prevents that, and it is the trap
// both pages fell into independently.
test('seasons of one year order chronologically, not alphabetically', () => {
  const app = runPlayoffs([
    finishedRow('2026-spring', 'Spring 2026', 20261, 'travel', 'p1'),
    finishedRow('2026-summer', 'Summer 2026', 20262, 'travel', 's1'),
    finishedRow('2026-fall', 'Fall 2026', 20263, 'travel', 'f1'),
  ]);
  assert.deepEqual(seasonPills(app), ['Fall 2026', 'Summer 2026', 'Spring 2026']);
});

// --- The /cpl/archive/ stub ------------------------------------------------
//
// Links to the archive were shared before it moved onto the playoffs page, and
// its links to one season carried #season-<slug>. The stub forwards both.

function runArchiveStub(hash) {
  const html = fs.readFileSync(path.join(CPL, 'archive', 'index.html'), 'utf8');
  const script = /<script>([^]*?)<\/script>/.exec(html);
  assert.ok(script, 'the archive stub has no inline forwarding script');
  const replaced = [];
  const context = { location: { hash, replace: (url) => replaced.push(url) } };
  context.window = context;
  vm.runInNewContext(script[1], context);
  return replaced;
}

test('the archive URL forwards to the playoffs page', () => {
  assert.deepEqual(runArchiveStub(''), ['../playoffs/']);
});

test('an archive link to one season forwards to that season', () => {
  assert.deepEqual(runArchiveStub('#season-2026-spring'), ['../playoffs/?season=2026-spring']);
});

test('a fragment that is not a season is not carried across', () => {
  assert.deepEqual(runArchiveStub('#season-"><script>'), ['../playoffs/']);
  assert.deepEqual(runArchiveStub('#division-aaaa1111'), ['../playoffs/']);
});

test('without scripts the archive URL still gets to the playoffs page', () => {
  const html = fs.readFileSync(path.join(CPL, 'archive', 'index.html'), 'utf8');
  assert.match(html, /<noscript><meta http-equiv="refresh" content="0; url=\.\.\/playoffs\/"><\/noscript>/);
  assert.match(html, /<a href="\.\.\/playoffs\/">/);
});
