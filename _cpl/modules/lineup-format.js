// A division's match format — how many games a match is, and which are mixed,
// women's or men's — for the Lineup Lab, before the league has posted a single
// lineup in it.
//
// The lab lays a matchup out from the games of a posted lineup, its own or any
// other in the division (lineupGamesFromMatchup in cpl/app.js). Before the
// first one is posted it had nothing to copy, and showed an empty table: every
// travel division of Winter 2026 opened its season that way, rosters and DUPR
// in hand and no games to put anyone in.
//
// The league plays one format per kind of division, and keeps it from season
// to season: every women's-only division of Fall 2026 played 32 women's games,
// every men's-only division 32 men's, and every mixed division the same 32 in
// the same order. So the format comes from the season before — the newest
// archived one — and the divisions of it with the same kind: its most common
// game list. Travel only: the local leagues run a format per club, which says
// nothing about another club's.
//
// Read from the cache (each matchup's lineup carries matchType in game order),
// not from the compiled shards, so it does not depend on which season compiled
// first.

const fs = require('fs');
const path = require('path');
const { compareSeasons, parseSeasonSlug } = require('./seasons');
const { getLeagueDataConfig } = require('./division-utils');
const { isGenderApiBase, travelDivisionGender } = require('./shared');

const FORMAT_LEAGUES = Object.freeze(['travel']);

// The kind of a cached division, the way compileSeason works it out: 'Female'
// or 'Male' for a single-gender division, null for a mixed one.
function divisionKind(division) {
  return isGenderApiBase(division.apiBase) ? travelDivisionGender(division.divisionName) || null : null;
}

// { from: { slug, label }, games: ['female', …] } for a division of `kind` in
// `seasonSlug`, from the newest archived season before it that played that
// kind; null when there is none, or for a league without one format.
function previousLineupFormat(league, seasonSlug, kind, seasons, { dataDir } = {}) {
  if (!FORMAT_LEAGUES.includes(league)) return null;
  const current = parseSeasonSlug(seasonSlug);
  if (!current) return null;
  const { dataSubdir, divisionsFile } = getLeagueDataConfig(league);
  const root = dataDir || path.join(__dirname, '..', dataSubdir);
  const older = (seasons || [])
    .filter((season) => season.status === 'archived' && compareSeasons(season, current) < 0)
    .sort((a, b) => compareSeasons(b, a));
  for (const season of older) {
    const manifest = path.join(root, season.slug, divisionsFile);
    if (!fs.existsSync(manifest)) continue;
    const counts = new Map();
    for (const division of JSON.parse(fs.readFileSync(manifest, 'utf8'))) {
      if (divisionKind(division) !== (kind || null)) continue;
      const file = path.join(root, season.slug, division.slug, 'matchupDetails.json');
      if (!fs.existsSync(file)) continue;
      for (const { details } of JSON.parse(fs.readFileSync(file, 'utf8'))) {
        const games = ((details && details.lineups && details.lineups.lineups && details.lineups.lineups.$values) || [])
          .map((game) => game.matchType);
        if (!games.length || games.some((type) => !type)) continue;
        const key = games.join(',');
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    if (!counts.size) continue;
    // Most matches, then the longer list, then the list itself: a tie has to
    // land the same way on every run.
    const [best] = [...counts].sort((a, b) => (
      (b[1] - a[1]) || (b[0].split(',').length - a[0].split(',').length) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)
    ))[0];
    return { from: { slug: season.slug, label: season.label }, games: best.split(',') };
  }
  return null;
}

module.exports = { FORMAT_LEAGUES, divisionKind, previousLineupFormat };
