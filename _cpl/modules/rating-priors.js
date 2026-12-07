// Where a travel season's ratings start from, for the seasons that carry one
// over (README "Ratings across seasons").
//
// computeRatings (ratings.js) shrinks every player toward a starting point; on
// its own that is 0, an average player in the division, so every season used
// to start from scratch. From Winter 2026 a travel division's players start
// instead from what is known about them before its first game:
//
//   - their rating from the season just before, if they played it: one fit
//     across all of that season's travel divisions (so a sub who played two
//     divisions links them onto one scale), moved by LEVEL_POINTS for each
//     full level between their main division then and this one, re-centred on
//     this division's own returning players, and scaled by CARRY_SCALE;
//   - their DUPR, re-centred on this division the way the dashboard's DUPR
//     stand-in is (buildDuprRatingIndex in shared.js), from a snapshot frozen
//     as each player first appears (duprSnapshot.json, below);
//   - half of each where both exist, whichever one exists otherwise, and the
//     usual 0 where neither does.
//
// A player with a starting point is held to it with PRIOR_LAMBDA instead of
// the usual RIDGE_LAMBDA, so the season's own games take over by about the
// time a player has played half a season.
//
// Every number here came out of a backtest on the finished travel seasons
// (Fall 2025 → Spring 2026, Spring → Fall 2026): each division refitted week
// by week and scored on the next week's games. Against starting from 0 with
// the DUPR stand-in, the blend predicted the winner of weeks 2–3 games about
// 70% of the time instead of 66%, weeks 4–6 70% instead of 69%, and the
// season 71.7% instead of 70.4%. Partner chemistry was tried the same way and
// made predictions worse, so it is not carried.
//
// Only one season back, and never the local leagues. The previous season's
// part is that season's own games and nothing else — never its ratings, which
// would carry the season before it along too — and it is used only once that
// season is archived, so its results can no longer move.

const fs = require('fs');
const path = require('path');
const { compareSeasons, parseSeasonSlug } = require('./seasons');
const { getLeagueDataConfig } = require('./division-utils');
const { isForfeit, RIDGE_LAMBDA } = require('./ratings');
const { DUPR_POINTS_PER_RATING } = require('./shared');

const CARRYOVER_LEAGUES = Object.freeze(['travel']);
// The first season that starts from anything but 0. Seasons before it were
// played and archived without a carryover, and recompiling them must not
// change what they say.
const FIRST_CARRYOVER_SEASON = '2026-winter';

const CARRY_SCALE = 0.75;
const LEVEL_POINTS = 4;
const DUPR_SHARE = 0.5;
const PRIOR_LAMBDA = 8;

const SNAPSHOT_FILE = 'duprSnapshot.json';

function leagueDataDir(league) {
  return path.join(__dirname, '..', getLeagueDataConfig(league).dataSubdir);
}

// --- Which seasons carry over ----------------------------------------------

// The season a carryover would come from, or null when `season` starts from 0:
// a local league, a season before FIRST_CARRYOVER_SEASON, or a league's first
// season. `seasons` is the league's resolved list (resolveLeagueSeasons). The
// previous season is returned even while it is still current or pinned —
// `usable` says whether it is archived, and only then is it read.
function carryoverScope(league, seasonSlug, seasons) {
  if (!CARRYOVER_LEAGUES.includes(league)) return null;
  const season = parseSeasonSlug(seasonSlug);
  const first = parseSeasonSlug(FIRST_CARRYOVER_SEASON);
  if (!season || compareSeasons(season, first) < 0) return null;
  const older = (seasons || [])
    .filter((entry) => compareSeasons(entry, season) < 0)
    .sort(compareSeasons);
  const previous = older[older.length - 1] || null;
  return {
    previous: previous ? { slug: previous.slug, label: previous.label } : null,
    usable: !!previous && previous.status === 'archived',
  };
}

// --- The previous season, as one fit -----------------------------------------

// Division level from its name: "3.5", "3.75 Mens", "4.0 (50+)" → 3.5, 3.75,
// 4.0. A name with none (a local club bracket) is NaN, which LEVEL_POINTS
// then leaves alone.
function divisionLevel(name) {
  const match = /(\d\.\d+)/.exec(String(name || ''));
  return match ? Number(match[1]) : NaN;
}

// The rated games of a season's regular seasons, from the cache: the same
// games computeRatings counts (four players, a score, not a forfeit).
function readSeasonGames(league, seasonSlug, dataDir = leagueDataDir(league)) {
  const { divisionsFile } = getLeagueDataConfig(league);
  const seasonDir = path.join(dataDir, seasonSlug);
  const manifest = path.join(seasonDir, divisionsFile);
  if (!fs.existsSync(manifest)) return [];
  const games = [];
  for (const division of JSON.parse(fs.readFileSync(manifest, 'utf8'))) {
    const file = path.join(seasonDir, division.slug, 'matchupDetails.json');
    if (!fs.existsSync(file)) continue;
    for (const { details } of JSON.parse(fs.readFileSync(file, 'utf8'))) {
      for (const g of (details && details.lineups && details.lineups.lineups && details.lineups.lineups.$values) || []) {
        const players = [g.homePlayerId1, g.homePlayerId2, g.awayPlayerId1, g.awayPlayerId2];
        if (players.some((id) => !id)) continue;
        if (g.homeScore == null || g.awayScore == null || isForfeit(g)) continue;
        games.push({ players, margin: g.homeScore - g.awayScore, divisionName: division.divisionName });
      }
    }
  }
  return games;
}

// Ridge APM over every game at once, toward 0 — computeRatings' own model,
// without the matrix inverse, which a whole season's few thousand players
// would make far too slow. Conjugate gradient on the same normal equations,
// (XᵀX + λI)β = Xᵀy, stopped well past the 0.1 precision ratings are shown to.
function fitPooled(games, lambda = RIDGE_LAMBDA) {
  const index = new Map();
  const at = (id) => {
    if (!index.has(id)) index.set(id, index.size);
    return index.get(id);
  };
  const rows = games.map((game) => ({ ids: game.players.map(at), y: game.margin }));
  const n = index.size;
  const signs = [1, 1, -1, -1];
  const apply = (v) => {
    const out = new Float64Array(n);
    for (const { ids } of rows) {
      const s = v[ids[0]] + v[ids[1]] - v[ids[2]] - v[ids[3]];
      for (let k = 0; k < 4; k++) out[ids[k]] += signs[k] * s;
    }
    for (let i = 0; i < n; i++) out[i] += lambda * v[i];
    return out;
  };
  const b = new Float64Array(n);
  for (const { ids, y } of rows) for (let k = 0; k < 4; k++) b[ids[k]] += signs[k] * y;
  const x = new Float64Array(n);
  const r = Float64Array.from(b);
  const p = Float64Array.from(b);
  let rs = r.reduce((sum, v) => sum + v * v, 0);
  for (let iteration = 0; iteration < 1000 && rs > 1e-12; iteration++) {
    const ap = apply(p);
    let pap = 0;
    for (let i = 0; i < n; i++) pap += p[i] * ap[i];
    const step = rs / pap;
    for (let i = 0; i < n; i++) { x[i] += step * p[i]; r[i] -= step * ap[i]; }
    const next = r.reduce((sum, v) => sum + v * v, 0);
    for (let i = 0; i < n; i++) p[i] = r[i] + (next / rs) * p[i];
    rs = next;
  }
  const out = new Map();
  for (const [id, i] of index) out.set(id, x[i]);
  return out;
}

// Each previous-season player's rating, and the level of the division they
// played most of their games in. Cached per season for the life of the
// process: every division of the new season asks for the same one.
const previousCache = new Map();
function previousSeasonRatings(league, seasonSlug, { dataDir } = {}) {
  const key = `${dataDir || ''}|${league}/${seasonSlug}`;
  if (previousCache.has(key)) return previousCache.get(key);
  const games = readSeasonGames(league, seasonSlug, dataDir);
  const ratingById = fitPooled(games);
  const countByIdLevel = new Map();
  for (const game of games) {
    const level = divisionLevel(game.divisionName);
    for (const id of game.players) {
      const counts = countByIdLevel.get(id) || new Map();
      counts.set(level, (counts.get(level) || 0) + 1);
      countByIdLevel.set(id, counts);
    }
  }
  // Most games, then the higher level: a tie has to land the same way every run.
  const levelById = new Map();
  for (const [id, counts] of countByIdLevel) {
    const [level] = [...counts].sort((a, b) => (b[1] - a[1]) || ((b[0] || 0) - (a[0] || 0)))[0];
    levelById.set(id, level);
  }
  const result = { ratingById, levelById };
  previousCache.set(key, result);
  return result;
}

// --- DUPR, frozen as each player first appears ---------------------------------
//
// DUPR moves every week, and a starting point that moved with it would rewrite
// every rating in the season on every DUPR refresh — and keep rewriting an
// archived season, which has to stay byte-stable. So the starting point reads a
// per-season snapshot instead: a player's DUPR the first time the pipeline saw
// them on the season's roster, never updated after. Written by run-pipeline.js
// just before it compiles, so a commit always carries the snapshot its compiled
// output was built from.

function snapshotPath(league, seasonSlug, dataDir = leagueDataDir(league)) {
  return path.join(dataDir, seasonSlug, SNAPSHOT_FILE);
}

function readDuprSnapshot(league, seasonSlug, { dataDir } = {}) {
  const file = snapshotPath(league, seasonSlug, dataDir);
  if (!fs.existsSync(file)) return new Map();
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    return new Map(Object.entries((parsed && parsed.ratings) || {}).filter(([, v]) => Number.isFinite(v)));
  } catch {
    return new Map();
  }
}

// Add every rostered player the snapshot does not hold yet and who has a DUPR
// rating now. Never changes or drops an entry: a player is frozen at the DUPR
// they had when they first appeared. Returns how many were added.
function extendDuprSnapshot(league, seasonSlug, rosterIds, duprRatings, { dataDir, now = new Date() } = {}) {
  const file = snapshotPath(league, seasonSlug, dataDir);
  const existing = readDuprSnapshot(league, seasonSlug, { dataDir });
  let added = 0;
  for (const id of rosterIds) {
    if (existing.has(id)) continue;
    const rating = Number(duprRatings && duprRatings[id] && duprRatings[id].rating);
    if (!Number.isFinite(rating)) continue;
    existing.set(id, rating);
    added += 1;
  }
  if (!added && fs.existsSync(file)) return 0;
  const ratings = Object.fromEntries([...existing].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  const body = {
    $comment: 'Each player\'s DUPR the first time they appeared on this season\'s roster, frozen: the starting point for their rating (_cpl/modules/rating-priors.js). Entries are added, never changed.',
    firstTaken: (fs.existsSync(file) && JSON.parse(fs.readFileSync(file, 'utf8')).firstTaken) || now.toISOString().slice(0, 10),
    ratings,
  };
  // One player per line, so a newcomer is the one line they add.
  const lines = Object.entries(ratings).map(([id, v]) => `  ${JSON.stringify(id)}: ${JSON.stringify(v)}`);
  fs.writeFileSync(file, `{\n "$comment": ${JSON.stringify(body.$comment)},\n "firstTaken": ${JSON.stringify(body.firstTaken)},\n "ratings": {\n${lines.join(',\n')}\n }\n}\n`);
  return added;
}

// Extend the snapshot of every carryover season of `league` still being
// played (current or upcoming) — an archived season's is frozen with the rest
// of it — from `duprRatings`, the DUPR table the dashboards read. Returns
// [{ season, added }] for the seasons that gained anyone.
function recordDuprSnapshots(league, seasons, duprRatings, { dataDir } = {}) {
  const out = [];
  for (const season of seasons) {
    if (season.status === 'archived' || !carryoverScope(league, season.slug, seasons)) continue;
    const roster = seasonRosterIds(league, season.slug, { dataDir });
    if (!roster.length) continue;
    const added = extendDuprSnapshot(league, season.slug, roster, duprRatings, { dataDir });
    if (added) out.push({ season: season.slug, added });
  }
  return out;
}

// The roster of every division of a season, from the cache.
function seasonRosterIds(league, seasonSlug, { dataDir = leagueDataDir(league) } = {}) {
  const { divisionsFile } = getLeagueDataConfig(league);
  const seasonDir = path.join(dataDir, seasonSlug);
  const manifest = path.join(seasonDir, divisionsFile);
  if (!fs.existsSync(manifest)) return [];
  const ids = new Set();
  for (const division of JSON.parse(fs.readFileSync(manifest, 'utf8'))) {
    const file = path.join(seasonDir, division.slug, 'players.json');
    if (!fs.existsSync(file)) continue;
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    const rows = Array.isArray(raw) ? raw : (raw.$values || Object.values(raw).find(Array.isArray) || []);
    for (const row of rows) if (row && row.playerId) ids.add(row.playerId);
  }
  return [...ids];
}

// What a season's starting points are read from, hashed, for the incremental
// compile: a division has to recompile when last season's games or the DUPR
// snapshot move, not only when its own cache does. Empty for a season that
// starts from 0.
function seasonStartFingerprint(league, seasonSlug, seasons, { dataDir = leagueDataDir(league) } = {}) {
  const scope = carryoverScope(league, seasonSlug, seasons);
  if (!scope) return '';
  const hash = require('crypto').createHash('sha1');
  const add = (file) => {
    hash.update(file);
    hash.update(fs.existsSync(file) ? fs.readFileSync(file) : '__missing__');
  };
  add(snapshotPath(league, seasonSlug, dataDir));
  hash.update(scope.usable ? `carry:${scope.previous.slug}` : 'no-carry');
  if (scope.usable) {
    const { divisionsFile } = getLeagueDataConfig(league);
    const seasonDir = path.join(dataDir, scope.previous.slug);
    const manifest = path.join(seasonDir, divisionsFile);
    add(manifest);
    if (fs.existsSync(manifest)) {
      for (const division of JSON.parse(fs.readFileSync(manifest, 'utf8'))) {
        add(path.join(seasonDir, division.slug, 'matchupDetails.json'));
      }
    }
  }
  return hash.digest('hex');
}

// --- One division's starting points ------------------------------------------

const mean = (values) => (values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : 0);

// { prior: { mean: Map(id → starting point), lambda }, summary } for one
// division, or null when it starts from 0. `roster` is every player id in the
// division; `previous` is previousSeasonRatings' result (or null); `dupr` the
// season's snapshot.
function divisionPriors({ roster, divisionName, previous = null, dupr = new Map() }) {
  const level = divisionLevel(divisionName);
  const carried = new Map();
  if (previous) {
    const raw = new Map();
    for (const id of roster) {
      if (!previous.ratingById.has(id)) continue;
      const moved = level - previous.levelById.get(id);
      raw.set(id, previous.ratingById.get(id) - (Number.isFinite(moved) ? LEVEL_POINTS * moved : 0));
    }
    const centre = mean([...raw.values()]);
    for (const [id, value] of raw) carried.set(id, CARRY_SCALE * (value - centre));
  }
  const fromDupr = new Map();
  const withDupr = roster.filter((id) => dupr.has(id));
  const duprCentre = mean(withDupr.map((id) => dupr.get(id)));
  for (const id of withDupr) fromDupr.set(id, (dupr.get(id) - duprCentre) * DUPR_POINTS_PER_RATING);

  const start = new Map();
  for (const id of roster) {
    const a = carried.get(id);
    const b = fromDupr.get(id);
    if (a != null && b != null) start.set(id, (1 - DUPR_SHARE) * a + DUPR_SHARE * b);
    else if (a != null) start.set(id, a);
    else if (b != null) start.set(id, b);
  }
  if (!start.size) return null;
  return {
    prior: { mean: start, lambda: PRIOR_LAMBDA },
    summary: { carried: carried.size, dupr: fromDupr.size, players: roster.length },
  };
}

module.exports = {
  CARRYOVER_LEAGUES,
  FIRST_CARRYOVER_SEASON,
  CARRY_SCALE,
  LEVEL_POINTS,
  DUPR_SHARE,
  PRIOR_LAMBDA,
  SNAPSHOT_FILE,
  carryoverScope,
  divisionLevel,
  readSeasonGames,
  fitPooled,
  previousSeasonRatings,
  readDuprSnapshot,
  extendDuprSnapshot,
  recordDuprSnapshots,
  seasonRosterIds,
  snapshotPath,
  seasonStartFingerprint,
  divisionPriors,
};
