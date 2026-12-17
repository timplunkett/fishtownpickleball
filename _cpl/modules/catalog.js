// The site catalog: every league, every season of it, and every division of
// each season, in one small generated file (cpl/compiled/catalog.js).
//
// This replaces the pair of per-league bootstrap.js division lists that each
// dashboard used to load. Those worked when a league was one flat list, but a
// season dimension turns "load the other league's list too" into "load the
// other league's list, for this season, plus my own league's other seasons" —
// three files and growing, each of which has to be discovered before it can be
// loaded. One catalog answers all of it and is smaller than the two files it
// replaces, because a division entry here is four fields.
//
// It is built by reading the cache, not by remembering what this run compiled,
// so a single-division or single-league compile still writes a complete catalog.

const fs = require('fs');
const path = require('path');
const { getLandingSlug, getLeagueDataConfig, sortDivisionsForLeague } = require('./division-utils');
const { expandJson } = require('./json-utils');
const { resolveLeagueSeasons } = require('./seasons');

// Travel first: it heads the menus, and it is the league most people arrive for.
const LEAGUES = Object.freeze(['travel', 'local']);

const LEAGUE_LABELS = Object.freeze({
  travel: 'Cross Club League',
  local: 'Local Leagues',
});

function readJsonOr(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function leagueDataDir(league) {
  const { dataSubdir } = getLeagueDataConfig(league);
  return path.join(__dirname, '..', dataSubdir);
}

// A league's seasons, newest first, already classified current/archived by the
// rule in seasons.js and the overrides in seasons.config.json.
function readLeagueSeasons(league) {
  const { seasonsFile } = getLeagueDataConfig(league);
  const raw = readJsonOr(path.join(leagueDataDir(league), seasonsFile), []);
  return resolveLeagueSeasons(league, Array.isArray(raw) ? raw : []);
}

function readSeasonDivisions(league, seasonSlug) {
  const { divisionsFile } = getLeagueDataConfig(league);
  const raw = readJsonOr(path.join(leagueDataDir(league), seasonSlug, divisionsFile), []);
  return Array.isArray(raw) ? raw : [];
}

// Every (league, season, divisions) group the cache holds, for the callers that
// have to walk all of them: the player index, the DUPR shards and the catalog
// itself. A season listed in seasons.json with no divisions.json on disk is
// skipped rather than emitted empty — that is what a season looks like between
// being discovered and being fetched.
function eachLeagueSeason(leagues = LEAGUES) {
  const out = [];
  for (const league of leagues) {
    for (const season of readLeagueSeasons(league)) {
      const divisions = readSeasonDivisions(league, season.slug);
      if (!divisions.length) continue;
      out.push({ league, season, divisions });
    }
  }
  return out;
}

// Where a season's page (index.html) lives, and where its cached input does.
// The page itself stays here — it's a real, bookmarked/shared URL
// (/cpl/<league>/<season>/) — but everything npm run compile writes alongside
// it (bootstrap.js, data-<slug>.js, detail-<slug>.js, the DUPR shards) goes one
// level deeper, in seasonCompiledDir, so a person can tell at a glance which
// files in a season directory are hand-written and which are output.
function seasonOutDir(rootDir, league, seasonSlug) {
  return path.join(rootDir, 'cpl', league, seasonSlug);
}

function seasonCompiledDir(rootDir, league, seasonSlug) {
  return path.join(seasonOutDir(rootDir, league, seasonSlug), 'compiled');
}

function seasonCacheDir(league, seasonSlug) {
  return path.join(leagueDataDir(league), seasonSlug);
}

// The compile stamp for a division this run did not recompile, recovered from
// its data file so the catalog can report a per-division freshness even after a
// single-division or single-league build. writeDataScript emits the value as a
// literal assignment on its own line, so a regex reads it back — parsing a
// multi-megabyte data file to recover one string would not be worth it.
function readCompiledAsOf(outDir, slug) {
  const dataPath = path.join(outDir, `data-${slug}.js`);
  if (!fs.existsSync(dataPath)) return '';
  const match = /^\s*DATA\.meta\.asOf = ("(?:[^"\\]|\\.)*");/m.exec(fs.readFileSync(dataPath, 'utf8'));
  return match ? JSON.parse(match[1]) : '';
}

// Whether the league has posted any of a division's playoff bracket, read off
// its data file the same way: the shard writes each top-level key of DATA at
// the start of its own line, so an empty bracket is the one line
// ` "playoffs": [],` and a posted one opens a list there instead. The landing
// page needs to know this to offer the playoffs page only once a bracket
// exists, and the catalog is the one file it loads.
function readCompiledHasBracket(outDir, slug) {
  const dataPath = path.join(outDir, `data-${slug}.js`);
  if (!fs.existsSync(dataPath)) return false;
  const match = /^ "playoffs": \[(\])?/m.exec(fs.readFileSync(dataPath, 'utf8'));
  return !!match && !match[1];
}

// The weekday a division mostly plays on ("Thursdays"), read off its data file
// the same way: writeDataScript indents one space per level, so DATA.meta's
// keys each start a line at two spaces, computeTypicalDay's among them. The landing page's Favorites box shows it beside a starred team
// or division, and the catalog is the one file that page loads. A division with
// nothing scheduled writes null, which this leaves out.
function readCompiledTypicalDay(outDir, slug) {
  const dataPath = path.join(outDir, `data-${slug}.js`);
  if (!fs.existsSync(dataPath)) return '';
  const match = /^ {2}"typicalDay": ("(?:[^"\\]|\\.)*")/m.exec(fs.readFileSync(dataPath, 'utf8'));
  return match ? JSON.parse(match[1]) : '';
}

// The playerId → rating lookup for a division this run did not recompile,
// recovered the same way readCompiledAsOf recovers its timestamp: from the
// data file already on disk rather than by re-deriving it from matchups.json.
// Without this, buildPlayerIndex silently drops the `rating` field from every
// finder entry outside the divisions a `--refresh-mode due` run touched, and
// the next full compile (weekly cron or a manual `npm run compile`) adds it
// back — pure churn in cpl/compiled/player-index.js with no underlying data
// change.
// The data file is executed rather than JSON-parsed because it is a JS
// statement, not JSON: `(function () { const DATA = {...}; window.DATA =
// DATA; ... })();` — the same sandboxing writeDuprShards' caller already uses
// on dupr-ratings.js in buildPlayerIndex.
function readCompiledRatings(outDir, slug) {
  const dataPath = path.join(outDir, `data-${slug}.js`);
  if (!fs.existsSync(dataPath)) return new Map();
  try {
    const scope = {};
    new Function('window', fs.readFileSync(dataPath, 'utf8'))(scope);
    const players = (scope.DATA && scope.DATA.players) || [];
    return new Map(
      players
        .filter((p) => p.playerId && Number.isFinite(p.rating))
        .map((p) => [p.playerId, p.rating]),
    );
  } catch {
    // A malformed or half-written data file just means no recovered ratings —
    // same degrade-gracefully posture as readCompiledAsOf's missing-file case.
    return new Map();
  }
}

function buildCatalog(rootDir, { asOfBySlug = new Map() } = {}) {
  const leagues = LEAGUES.map((league) => {
    const seasons = readLeagueSeasons(league).map((season) => {
      const divisions = sortDivisionsForLeague(league, readSeasonDivisions(league, season.slug));
      const compiledDir = seasonCompiledDir(rootDir, league, season.slug);
      return {
        slug: season.slug,
        label: season.label,
        status: season.status,
        // A sortable stamp for the season itself. The client cannot derive one
        // from the slug: those read <year>-<name>, so sorting them as strings
        // orders fall before spring before summer inside a year. Emitted here,
        // where the season's number is known, rather than duplicating the
        // number-to-name mapping into shared.js.
        order: season.seasonYear * 10 + season.seasonNumber,
        landingSlug: getLandingSlug(league, divisions),
        divisions: divisions.map((div) => ({
          slug: div.slug,
          divisionName: div.divisionName,
          ...(div.clubName ? { clubName: div.clubName } : {}),
          ...(() => {
            const typicalDay = readCompiledTypicalDay(compiledDir, div.slug);
            return typicalDay ? { typicalDay } : {};
          })(),
          ...(() => {
            const asOf = asOfBySlug.get(`${league}/${season.slug}/${div.slug}`)
              || readCompiledAsOf(compiledDir, div.slug);
            return asOf ? { asOf } : {};
          })(),
          ...(readCompiledHasBracket(compiledDir, div.slug) ? { bracket: true } : {}),
        })),
      };
    }).filter((season) => season.divisions.length);

    const current = seasons.find((season) => season.status === 'current');
    return {
      key: league,
      label: LEAGUE_LABELS[league] || league,
      // Null when every season of this league is archived — a league that has
      // wound down. The redirect stub lands on the newest season instead.
      current: current ? current.slug : null,
      seasons,
    };
  }).filter((league) => league.seasons.length);

  return { leagues };
}

function writeCatalog(rootDir, options) {
  const catalog = buildCatalog(rootDir, options);
  const outPath = path.join(rootDir, 'cpl', 'compiled', 'catalog.js');
  // levels=6 is what it takes to reach one division per line: catalog → leagues
  // → league → seasons → season → divisions → entry. A refresh changes one
  // division's asOf, and that should be one changed line rather than a
  // rewritten file.
  fs.writeFileSync(outPath, `window.CPL_CATALOG = ${expandJson(catalog, 6)};\n`);
  const seasonCount = catalog.leagues.reduce((sum, league) => sum + league.seasons.length, 0);
  const divisionCount = catalog.leagues.reduce(
    (sum, league) => sum + league.seasons.reduce((n, season) => n + season.divisions.length, 0),
    0,
  );
  console.log(`✓ catalog.js written (${catalog.leagues.length} leagues, ${seasonCount} seasons, ${divisionCount} divisions).`);
  return catalog;
}

module.exports = {
  LEAGUES,
  LEAGUE_LABELS,
  buildCatalog,
  eachLeagueSeason,
  readCompiledAsOf,
  readCompiledHasBracket,
  readCompiledTypicalDay,
  readCompiledRatings,
  readLeagueSeasons,
  readSeasonDivisions,
  seasonCacheDir,
  seasonCompiledDir,
  seasonOutDir,
  writeCatalog,
};
