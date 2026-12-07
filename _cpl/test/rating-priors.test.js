// Where a season's ratings start (_cpl/modules/rating-priors.js), and the
// prior computeRatings now accepts (_cpl/modules/ratings.js).
//
// Synthetic data throughout, apart from one archived dashboard the wording is
// rendered on: Winter 2026 is the season this applies to and it is live, so
// nothing here reads it.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { computeRatings, computeWeeklyRatingHistory, RIDGE_LAMBDA } = require('../modules/ratings');
const RP = require('../modules/rating-priors');
const { archivedDivisions } = require('./helpers/compiled');
const { loadApp } = require('./helpers/app-harness');

// --- Synthetic games ---------------------------------------------------------

// Six players, everyone partnering and facing everyone, with A and B strong.
const IDS = ['A', 'B', 'C', 'D', 'E', 'F'];
const STRENGTH = { A: 3, B: 2, C: 0, D: 0, E: -1, F: -2 };
function roundRobin() {
  const games = [];
  for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++) {
    const rest = IDS.filter((id) => id !== IDS[i] && id !== IDS[j]);
    for (let k = 0; k < rest.length; k++) for (let l = k + 1; l < rest.length; l++) {
      const h = [IDS[i], IDS[j]];
      const a = [rest[k], rest[l]];
      const margin = (STRENGTH[h[0]] + STRENGTH[h[1]]) - (STRENGTH[a[0]] + STRENGTH[a[1]]);
      games.push({ h, a, margin });
    }
  }
  return games;
}

// In the shape the compiler hands computeRatings: matchups plus details.
function asMatchups(games, week = 1) {
  const matchups = games.map((_, i) => ({ matchupId: `m${i}`, weekNumber: week, scheduledTime: `2026-01-0${week}T19:00:00` }));
  const details = new Map(games.map((g, i) => [`m${i}`, {
    lineups: { lineups: { $values: [{
      homePlayerId1: g.h[0], homePlayerId2: g.h[1], awayPlayerId1: g.a[0], awayPlayerId2: g.a[1],
      homeScore: g.margin >= 0 ? 11 + g.margin : 11, awayScore: g.margin >= 0 ? 11 : 11 - g.margin,
    }] } },
  }]));
  return { matchups, details };
}

// --- The prior in computeRatings ---------------------------------------------

test('without a prior, ratings are what they always were', () => {
  const { matchups, details } = asMatchups(roundRobin());
  assert.deepEqual(computeRatings(matchups, details, undefined, { prior: null }), computeRatings(matchups, details));
});

test('a player held hard to a starting point stays near it, whatever the games say', () => {
  const { matchups, details } = asMatchups(roundRobin());
  const free = computeRatings(matchups, details);
  const held = computeRatings(matchups, details, undefined, { prior: { mean: new Map([['F', 5]]), lambda: 1e6 } });
  assert.ok(free.F.rating < 0, 'F should rate below average on its own games');
  assert.equal(held.F.rating, 5);
});

test('a starting point moves a rating toward it, and less evidence moves it further', () => {
  const games = roundRobin();
  const few = asMatchups(games.slice(0, 12));
  const many = asMatchups(games);
  const prior = { mean: new Map([['E', 4]]), lambda: 8 };
  const shift = (set) => computeRatings(set.matchups, set.details, undefined, { prior }).E.rating
    - computeRatings(set.matchups, set.details).E.rating;
  assert.ok(shift(few) > 0 && shift(many) > 0, 'the starting point did not pull E up');
  assert.ok(shift(few) > shift(many), 'more games should leave the starting point less say');
});

// Confidence is the share of the rating resting on games rather than on the
// prior, so a prior held more firmly leaves less of it to the games.
test('confidence is measured against the prior the player was held to', () => {
  const { matchups, details } = asMatchups(roundRobin().slice(0, 20));
  const free = computeRatings(matchups, details);
  const held = computeRatings(matchups, details, undefined, { prior: { mean: new Map([['A', 0]]), lambda: RIDGE_LAMBDA * 2 } });
  assert.ok(held.A.confidence < free.A.confidence);
  assert.ok(held.A.confidence >= 0 && held.A.confidence <= 100);
});

test('a starting point alone is not a rating', () => {
  const { matchups, details } = asMatchups(roundRobin());
  const out = computeRatings(matchups, details, undefined, { prior: { mean: new Map([['Z', 3]]), lambda: 8 } });
  assert.equal(out.Z, undefined);
});

test('the weekly rating history starts from the same prior', () => {
  const week1 = asMatchups(roundRobin().slice(0, 10), 1);
  const prior = { mean: new Map([['A', 6]]), lambda: 8 };
  const plain = computeWeeklyRatingHistory(week1.matchups, week1.details, new Map()).historyByPid.A[0].rating;
  const started = computeWeeklyRatingHistory(week1.matchups, week1.details, new Map(), { prior }).historyByPid.A[0].rating;
  assert.equal(started, computeRatings(week1.matchups, week1.details, undefined, { prior }).A.rating);
  assert.ok(started > plain);
});

// --- Which seasons carry over --------------------------------------------------

const season = (slug, status) => {
  const { seasonYear, seasonNumber } = require('../modules/seasons').parseSeasonSlug(slug);
  return { slug, label: slug, status, seasonYear, seasonNumber };
};
const TRAVEL = [season('2027-spring', 'upcoming'), season('2026-winter', 'current'), season('2026-fall', 'archived'), season('2026-spring', 'archived')];

test('Winter 2026 carries over from Fall 2026 once Fall is archived', () => {
  assert.deepEqual(RP.carryoverScope('travel', '2026-winter', TRAVEL), {
    previous: { slug: '2026-fall', label: '2026-fall' }, usable: true,
  });
});

test('a previous season still being played is named but not carried', () => {
  const pinned = TRAVEL.map((s) => (s.slug === '2026-fall' ? { ...s, status: 'current' } : s));
  assert.equal(RP.carryoverScope('travel', '2026-winter', pinned).usable, false);
});

test('only the one season before: Spring 2027 carries Winter, never Fall', () => {
  const later = TRAVEL.map((s) => (s.slug === '2026-winter' ? { ...s, status: 'archived' } : s));
  assert.equal(RP.carryoverScope('travel', '2027-spring', later).previous.slug, '2026-winter');
});

test('seasons before Winter 2026 start from scratch, so archived ones do not change', () => {
  assert.equal(RP.carryoverScope('travel', '2026-fall', TRAVEL), null);
  assert.equal(RP.carryoverScope('travel', '2026-spring', TRAVEL), null);
});

test('the local leagues never carry over', () => {
  const local = [season('2027-winter', 'current'), season('2026-summer', 'archived')];
  assert.equal(RP.carryoverScope('local', '2027-winter', local), null);
});

test('division levels read off the name', () => {
  assert.equal(RP.divisionLevel('3.0 Mens'), 3.0);
  assert.equal(RP.divisionLevel('3.75 Mens'), 3.75);
  assert.equal(RP.divisionLevel('4.0 (50+)'), 4.0);
  assert.ok(Number.isNaN(RP.divisionLevel('Open')));
});

// --- One division's starting points ----------------------------------------------

const PREVIOUS = {
  ratingById: new Map([['stay-hi', 4], ['stay-lo', -2], ['up', 3], ['no-dupr', 1]]),
  levelById: new Map([['stay-hi', 3.5], ['stay-lo', 3.5], ['up', 3.0], ['no-dupr', 3.5]]),
};
const DUPR = new Map([['stay-hi', 4.0], ['stay-lo', 3.4], ['up', 3.8], ['new', 3.6]]);
const ROSTER = ['stay-hi', 'stay-lo', 'up', 'no-dupr', 'new', 'nobody'];
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('last season is moved by level, re-centred on the returning players, and scaled', () => {
  const { prior } = RP.divisionPriors({ roster: ROSTER, divisionName: '3.5 Mens', previous: PREVIOUS, dupr: new Map() });
  // 'up' moved up half a level: 3 - 4 × 0.5 = 1. Raw: 4, -2, 1, 1 → mean 1.
  close(prior.mean.get('stay-hi'), RP.CARRY_SCALE * (4 - 1));
  close(prior.mean.get('stay-lo'), RP.CARRY_SCALE * (-2 - 1));
  close(prior.mean.get('up'), 0);
  assert.equal(prior.lambda, RP.PRIOR_LAMBDA);
  assert.ok(!prior.mean.has('new') && !prior.mean.has('nobody'));
});

test('DUPR is centred on the division and converted the way the DUPR stand-in is', () => {
  const { prior } = RP.divisionPriors({ roster: ROSTER, divisionName: '3.5 Mens', previous: null, dupr: DUPR });
  const centre = (4.0 + 3.4 + 3.8 + 3.6) / 4;
  close(prior.mean.get('new'), (3.6 - centre) * require('../modules/shared').DUPR_POINTS_PER_RATING);
  assert.ok(!prior.mean.has('no-dupr'));
});

test('half each where both exist, whichever exists otherwise, nothing where neither does', () => {
  const both = RP.divisionPriors({ roster: ROSTER, divisionName: '3.5 Mens', previous: PREVIOUS, dupr: DUPR }).prior.mean;
  const carried = RP.divisionPriors({ roster: ROSTER, divisionName: '3.5 Mens', previous: PREVIOUS, dupr: new Map() }).prior.mean;
  const fromDupr = RP.divisionPriors({ roster: ROSTER, divisionName: '3.5 Mens', previous: null, dupr: DUPR }).prior.mean;
  close(both.get('stay-hi'), 0.5 * carried.get('stay-hi') + 0.5 * fromDupr.get('stay-hi'));
  close(both.get('no-dupr'), carried.get('no-dupr'));
  close(both.get('new'), fromDupr.get('new'));
  assert.ok(!both.has('nobody'));
});

test('a division with nothing to start from starts from 0, as before', () => {
  assert.equal(RP.divisionPriors({ roster: ['x', 'y'], divisionName: '3.5', previous: null, dupr: new Map() }), null);
});

// --- Last season, as one fit -----------------------------------------------------

test('the whole-season fit is computeRatings\' own model', () => {
  const games = roundRobin();
  const { matchups, details } = asMatchups(games);
  const expected = computeRatings(matchups, details);
  const pooled = RP.fitPooled(games.map((g) => ({ players: [...g.h, ...g.a], margin: g.margin })));
  for (const id of IDS) assert.equal(Math.round(pooled.get(id) * 10) / 10, expected[id].rating, id);
});

// A cache laid out the way _cpl/data-travel/ is, in a temporary directory.
function fixtureCache(divisions) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpl-rating-priors-'));
  const seasonDir = path.join(dir, '2026-fall');
  fs.mkdirSync(seasonDir, { recursive: true });
  fs.writeFileSync(path.join(seasonDir, 'divisions.json'), JSON.stringify(divisions.map(({ slug, divisionName }) => ({ slug, divisionName }))));
  for (const { slug, games } of divisions) {
    fs.mkdirSync(path.join(seasonDir, slug));
    fs.writeFileSync(path.join(seasonDir, slug, 'matchupDetails.json'), JSON.stringify([{ matchupId: slug, details: { lineups: { lineups: { $values: games.map((g) => ({
      homePlayerId1: g.h[0], homePlayerId2: g.h[1], awayPlayerId1: g.a[0], awayPlayerId2: g.a[1], homeScore: 11 + Math.max(g.margin, 0), awayScore: 11 + Math.max(-g.margin, 0),
    })) } } } }]));
  }
  return dir;
}

test('a player\'s level last season is the division they played most of their games in', () => {
  const games = roundRobin();
  const dir = fixtureCache([
    { slug: 'aaaa0001', divisionName: '3.5', games: games.slice(0, 30) },
    { slug: 'bbbb0002', divisionName: '4.0', games: games.slice(30, 34) },
  ]);
  const { levelById, ratingById } = RP.previousSeasonRatings('travel', '2026-fall', { dataDir: dir });
  assert.equal(levelById.get('A'), 3.5);
  assert.equal(ratingById.size, IDS.length);
  // Forfeits are left out, as computeRatings leaves them out.
  const forfeit = fixtureCache([{ slug: 'cccc0003', divisionName: '3.5', games: [{ h: ['P', 'Q'], a: ['R', 'S'], margin: 0 }] }]);
  const file = path.join(forfeit, '2026-fall', 'cccc0003', 'matchupDetails.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  Object.assign(raw[0].details.lineups.lineups.$values[0], { homeScore: 1, awayScore: 0 });
  fs.writeFileSync(file, JSON.stringify(raw));
  assert.equal(RP.readSeasonGames('travel', '2026-fall', forfeit).length, 0);
});

// --- The DUPR snapshot -------------------------------------------------------------

test('the DUPR snapshot adds newcomers and never changes anyone already in it', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpl-dupr-snapshot-'));
  fs.mkdirSync(path.join(dir, '2026-winter'));
  const opts = { dataDir: dir, now: new Date('2026-12-07T00:00:00Z') };
  assert.equal(RP.extendDuprSnapshot('travel', '2026-winter', ['a', 'b', 'c'], { a: { rating: 3.5 }, b: { rating: 'NR' } }, opts), 1);
  // A week later a's DUPR has moved and b and c have one: a stays as first seen.
  assert.equal(RP.extendDuprSnapshot('travel', '2026-winter', ['a', 'b', 'c'], { a: { rating: 4.1 }, b: { rating: 3.2 }, c: { rating: 3.9 } }, opts), 2);
  assert.deepEqual([...RP.readDuprSnapshot('travel', '2026-winter', { dataDir: dir })], [['a', 3.5], ['b', 3.2], ['c', 3.9]]);
  // Nothing new: the file is left exactly as it was.
  const before = fs.readFileSync(RP.snapshotPath('travel', '2026-winter', dir), 'utf8');
  assert.equal(RP.extendDuprSnapshot('travel', '2026-winter', ['a', 'b', 'c'], { a: { rating: 5 } }, opts), 0);
  assert.equal(fs.readFileSync(RP.snapshotPath('travel', '2026-winter', dir), 'utf8'), before);
  assert.equal(JSON.parse(before).firstTaken, '2026-12-07');
});

// What run-pipeline.js runs before every compile.
test('the pipeline snapshots a live carryover season, and leaves archived ones and the rest alone', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpl-dupr-record-'));
  for (const slug of ['2026-winter', '2026-fall']) {
    fs.mkdirSync(path.join(dir, slug, 'aaaa0001'), { recursive: true });
    fs.writeFileSync(path.join(dir, slug, 'divisions.json'), JSON.stringify([{ slug: 'aaaa0001', divisionName: '3.5' }]));
    fs.writeFileSync(path.join(dir, slug, 'aaaa0001', 'players.json'), JSON.stringify({ $values: [{ playerId: `${slug}-p` }] }));
  }
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived')];
  const dupr = { '2026-winter-p': { rating: 3.6 }, '2026-fall-p': { rating: 3.1 } };
  assert.deepEqual(RP.recordDuprSnapshots('travel', seasons, dupr, { dataDir: dir }), [{ season: '2026-winter', added: 1 }]);
  assert.ok(!fs.existsSync(RP.snapshotPath('travel', '2026-fall', dir)), 'an archived season was snapshotted');
  // Winter 2026 had no carryover if it were a local season.
  assert.deepEqual(RP.recordDuprSnapshots('local', seasons, dupr, { dataDir: dir }), []);
  // And a second run with nobody new adds nobody.
  assert.deepEqual(RP.recordDuprSnapshots('travel', seasons, dupr, { dataDir: dir }), []);
});

// --- The incremental compile ----------------------------------------------------------

test('a carryover season recompiles when last season or its DUPR snapshot moves', () => {
  const dir = fixtureCache([{ slug: 'aaaa0001', divisionName: '3.5', games: roundRobin().slice(0, 5) }]);
  fs.mkdirSync(path.join(dir, '2026-winter'));
  const seasons = [season('2026-winter', 'current'), season('2026-fall', 'archived')];
  const print = () => RP.seasonStartFingerprint('travel', '2026-winter', seasons, { dataDir: dir });
  const first = print();
  RP.extendDuprSnapshot('travel', '2026-winter', ['A'], { A: { rating: 3.5 } }, { dataDir: dir });
  const second = print();
  fs.writeFileSync(path.join(dir, '2026-fall', 'aaaa0001', 'matchupDetails.json'), '[]');
  const third = print();
  assert.equal(new Set([first, second, third]).size, 3);
  assert.equal(RP.seasonStartFingerprint('travel', '2026-fall', seasons, { dataDir: dir }), '');
});

// --- The dashboard ----------------------------------------------------------------------

function travelDashboard(mutate) {
  const division = archivedDivisions().find((d) => d.league === 'travel');
  assert.ok(division, 'no archived travel division to render');
  return loadApp(division.file, { mutate });
}

test('a season that starts from scratch says nothing about where ratings started', () => {
  const { document } = travelDashboard();
  assert.equal(document.getElementById('rating-start-note').hidden, true);
  const footer = document.getElementById('foot').textContent;
  assert.match(footer, /Rating is a ridge-regularized/, 'not the footer');
  assert.ok(!footer.includes('started from'));
});

test('a carryover season says what its ratings started from', () => {
  const { document, context } = travelDashboard((data) => {
    data.meta.ratingStart = { from: { slug: '2026-fall', label: 'Fall 2026' }, dupr: true };
    const rated = data.players.find((p) => p.rating != null);
    rated.ratingStart = 1.5;
  });
  const note = document.getElementById('rating-start-note');
  assert.equal(note.hidden, false);
  assert.match(note.textContent, /Fall 2026 ratings and DUPR, half each, or whichever one they have, with last season adjusted for a move up or down a level\./);
  assert.match(document.getElementById('foot').textContent, /Ratings this season started from Fall 2026 ratings and DUPR rather than from average\./);
  const player = context.DATA.players.find((p) => p.ratingStart != null);
  assert.match(context.renderRatingCell(player), /games · started the season at \+1\.5"/);
  assert.match(context.renderConfidenceCell(player), /vs\. where it started \(Fall 2026 ratings and DUPR: \+1\.5\)/);
  const plain = context.DATA.players.find((p) => p.rating != null && p.ratingStart == null);
  assert.match(context.renderConfidenceCell(plain), /vs\. the average-player prior/);
});

test('a season that started from DUPR alone says so', () => {
  const { document } = travelDashboard((data) => { data.meta.ratingStart = { from: null, dupr: true }; });
  const text = document.getElementById('rating-start-note').textContent;
  assert.match(text, /starts from what was already known about them: DUPR\. /);
  assert.ok(!text.includes('half each') && !text.includes('level'));
});
