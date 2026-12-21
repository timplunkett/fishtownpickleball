const fs = require('fs');
const path = require('path');
const {
  filterDivisions, formatDivisionLabel, getLandingSlug, getLeagueDataConfig, sortDivisionsForLeague,
} = require('./division-utils');
const {
  LEAGUE_LABELS,
  eachLeagueSeason,
  readCompiledAsOf,
  readCompiledRatings,
  readLeagueSeasons,
  seasonCacheDir,
  seasonCompiledDir,
  seasonOutDir,
  writeCatalog,
} = require('./catalog');
const { isUnratedDuprValue } = require('./dupr-rating-values');
const {
  normalizeName: norm,
  isGenderApiBase,
  travelDivisionGender,
  displayPodGroups,
  derivePlayerGames,
  playoffsAsMatches,
} = require('./shared');
const { getDivisionBracket } = require('./brackets');
const { assignPods } = require('./pods');
const { writeDuprShards } = require('./dupr-outputs');
const { writePlayoffData } = require('./playoff-outputs');
const { expandJson } = require('./json-utils');
const { previousLineupFormat } = require('./lineup-format');

// Last season's match format for a division no lineup has been posted in yet
// (lineup-format.js), for the Lineup Lab to lay a matchup out with. Spread
// into DATA.meta; empty when there is no such format. Cached per kind of
// division, since every division of a season asks for the same few.
const lineupFormatCache = new Map();
function lineupFormatMeta(divisionMeta, matches) {
  if (!divisionMeta || matches.some((m) => m.games && m.games.length)) return {};
  const { leagueType, seasonSlug, singleGender } = divisionMeta;
  const key = `${leagueType}/${seasonSlug}/${singleGender || 'mixed'}`;
  if (!lineupFormatCache.has(key)) {
    lineupFormatCache.set(key, previousLineupFormat(leagueType, seasonSlug, singleGender, readLeagueSeasons(leagueType)));
  }
  const format = lineupFormatCache.get(key);
  return format ? { lineupFormat: format } : {};
}
const {
  carryoverScope, divisionPriors, previousSeasonRatings, readDuprSnapshot,
} = require('./rating-priors');
const {
  isForfeit,
  isPlayed,
  isTiebreakIndex,
  regularMatchLength,
  applyProvisionalOutcomes,
  computeRatings,
  computeWeeklyRatingHistory,
  computePairSynergy,
} = require('./ratings');
const {
  buildBootstrapSource,
  buildBootstrapRuntimeSource,
  buildLeagueRedirectHtml,
  buildLeagueRedirectSource,
} = require('./bootstrap-gen');

const round1 = n => Math.round(n * 10) / 10;
const ratio = (wins, losses) => {
  const total = wins + losses;
  return total ? wins / total : 0;
};

function firstValues(obj) {
  if (!obj || typeof obj !== "object") return null;
  if (Array.isArray(obj.$values)) return obj.$values;
  for (const k of Object.keys(obj)) {
    const r = firstValues(obj[k]);
    if (r) return r;
  }
  return null;
}

// Posted-but-unplayed lineups for a scheduled matchup, as the UI's `games`
// shape. In the days before a match one team often submits before the other,
// and a slot can sit empty inside an otherwise-filled pair, so any row with at
// least one named player is carried through with "" standing in for the slots
// still to come — the dashboard renders those as TBD and skips the projection.
// A row with nobody in it yet stays too, as long as any row has someone: a
// game's place in the list is its court and round (the Lineup Lab reads rounds
// of four off it), so dropping a blank game from the middle would move every
// game after it, and dropping blank ones from the end would cut the lineup
// short. Only a lineup with nobody in it at all comes back empty — nothing
// posted yet. Shared by the pre-season and in-season match builders so
// upcoming schedules show lineups in both.
//
// homeName/awayName + homeTeamByPid let a lineup slot say whether the player
// in it is subbing — the same test completed matchups use to flag `subPids`
// (a rostered player's home team, per the roster, disagrees with the team
// they're posted with here). Nothing else has a per-matchup isSub to read yet
// (the league hasn't published matchupPlayerStats for an unscored match), so
// this is the only signal available pre-score. hSub/aSub are omitted entirely
// when nobody in that game is subbing, matching the sparse withSub/vsSub
// convention below — the overwhelming majority of games have no sub in them,
// and this recompiles every game, in every division, every season.
//
// `tiebreakFrom` (playoffs only — see isTiebreakIndex in ratings.js) flags each
// game of the tiebreak round `tb`.
function buildPendingGames(detail, nameById, homeName, awayName, homeTeamByPid = {}, { tiebreakFrom = null } = {}) {
  const lineups = (detail && detail.lineups && detail.lineups.lineups && detail.lineups.lineups.$values) || [];
  const name = (playerId) => (playerId && nameById[playerId]) || "";
  const isSub = (playerId, teamName) => !!playerId && homeTeamByPid[playerId] !== teamName;
  const games = lineups
    .map((g, index) => {
      const hIds = [g.homePlayerId1, g.homePlayerId2];
      const aIds = [g.awayPlayerId1, g.awayPlayerId2];
      const hSub = hIds.map((pid) => (isSub(pid, homeName) ? 1 : 0));
      const aSub = aIds.map((pid) => (isSub(pid, awayName) ? 1 : 0));
      return {
        t: g.matchType,
        h: hIds.map(name),
        a: aIds.map(name),
        ...(hSub.some(Boolean) ? { hSub } : {}),
        ...(aSub.some(Boolean) ? { aSub } : {}),
        ...(isTiebreakIndex(index, tiebreakFrom) ? { tb: 1 } : {}),
      };
    });
  return games.some((g) => [...g.h, ...g.a].some(Boolean)) ? games : [];
}

// Every rostered player already ships a name and a playerId inside
// DATA.players, so emitting the whole name→id map again would duplicate the
// roster for nothing — on a large travel division that repetition cost more
// than the entire match schedule. Only the names with no player row survive:
// subs, who never get one but do appear in posted lineups. The dashboard
// rebuilds the full map by laying these over the players array.
function selectExtraPlayerIds(playerArr, playerIdsByName) {
  const named = new Set(playerArr.map((player) => player.name));
  const extra = {};
  for (const [name, playerId] of Object.entries(playerIdsByName)) {
    if (!named.has(name)) extra[name] = playerId;
  }
  return extra;
}

// When this division's cache was last fetched from upstream, which is what the
// dashboard means by "as of". Deliberately not the compile time: `npm run
// compile` re-emits from cached JSON, and stamping that moment would both
// overstate the freshness and make compilation non-idempotent, so CI's
// drift check would fail on every run for no reason.
//
// Falls back to the previously compiled stamp, then to the cache's own date, so
// a division fetched before fetchedAt.json existed keeps a truthful (if coarse)
// value instead of jumping to today.
function readFetchedAt(divDataDir, cplDir, slug) {
  const stampPath = path.join(divDataDir, 'fetchedAt.json');
  if (fs.existsSync(stampPath)) {
    try {
      const { fetchedAt } = JSON.parse(fs.readFileSync(stampPath, 'utf8'));
      if (fetchedAt) return fetchedAt;
    } catch {
      // A corrupt stamp is not worth failing a build over; fall through.
    }
  }
  const previous = readCompiledAsOf(cplDir, slug);
  if (previous) return previous;
  const matchupsPath = path.join(divDataDir, 'matchups.json');
  if (fs.existsSync(matchupsPath)) return fs.statSync(matchupsPath).mtime.toISOString();
  return new Date().toISOString();
}

function writeDataScript(outPath, data) {
  const asOf = data && data.meta ? data.meta.asOf : undefined;
  const divisionSlug = data && data.meta ? data.meta.divisionSlug : undefined;
  const scriptData = {
    ...data,
    meta: { ...((data && data.meta) || {}) },
  };
  delete scriptData.meta.asOf;
  // Indented JSON so a week's update touches a few lines instead of rewriting
  // one giant line — git stores far smaller deltas for the 6-hourly bot
  // commits. gzip flattens the extra whitespace on the wire.
  const lines = [
    '(function () {',
    `  const DATA = ${JSON.stringify(scriptData, null, 1)};`,
  ];
  if (asOf != null) lines.push(`  DATA.meta.asOf = ${JSON.stringify(asOf)};`);
  lines.push('  window.DATA = DATA;');
  lines.push('  window.CPL_DATASETS = window.CPL_DATASETS || {};');
  if (divisionSlug != null && divisionSlug !== '') {
    lines.push(`  window.CPL_DATASETS[${JSON.stringify(divisionSlug)}] = DATA;`);
  }
  lines.push('})();');
  fs.writeFileSync(outPath, `${lines.join('\n')}\n`);
}

// Per-player detail (match log, game log, rating history, partner chemistry)
// is only needed when a player modal opens, so it ships as a separate script
// the dashboard lazy-loads. Keyed by playerId under the division slug.
//
// `games` is the odd one out: the browser can rebuild almost every player's
// game log itself, from DATA.matches, via CPLShared.derivePlayerGames — see
// the fallback this feeds in compileDivision. By the time splitPlayerDetails
// runs, a player whose derived games matched has already had `games` deleted
// off it, so this only ever ships the array for the handful it couldn't
// rebuild, and never ships an empty one.
//
// `playoffLog` / `playoffGames` are the same two logs for the player's playoff
// matches, and `playoffGames` ships only as a fallback in the same way.
const PLAYER_DETAIL_KEYS = ['log', 'games', 'playoffLog', 'playoffGames', 'ratingHistory', 'partners'];
const FALLBACK_DETAIL_KEYS = new Set(['games', 'playoffGames']);

function splitPlayerDetails(playerArr) {
  const detailByPid = {};
  for (const player of playerArr) {
    const detail = {};
    let hasContent = false;
    for (const key of PLAYER_DETAIL_KEYS) {
      if (FALLBACK_DETAIL_KEYS.has(key)) {
        // Only ever present here for the fallback players compileDivision
        // kept the log on; everyone else had it deleted already.
        if (Array.isArray(player[key]) && player[key].length) {
          detail[key] = player[key];
          hasContent = true;
        }
        delete player[key];
        continue;
      }
      if (key === 'playoffLog') {
        // Most players never play a playoff match: no empty array for them.
        if (Array.isArray(player.playoffLog) && player.playoffLog.length) {
          detail.playoffLog = player.playoffLog;
          hasContent = true;
        }
        delete player.playoffLog;
        continue;
      }
      detail[key] = player[key] || [];
      if (detail[key].length) hasContent = true;
      delete player[key];
    }
    // Rostered players who haven't played yet have nothing to record; the
    // dashboard treats a missing entry as empty.
    if (player.playerId && hasContent) detailByPid[player.playerId] = detail;
  }
  return detailByPid;
}

function writeDetailScript(outPath, divisionSlug, detailByPid) {
  const lines = [
    '(function () {',
    `  const DETAILS = ${JSON.stringify(detailByPid, null, 1)};`,
    '  window.CPL_DETAILS = window.CPL_DETAILS || {};',
    `  window.CPL_DETAILS[${JSON.stringify(divisionSlug)}] = DETAILS;`,
    '})();',
  ];
  fs.writeFileSync(outPath, `${lines.join('\n')}\n`);
}

function normalizeDuprCode(value) {
  return String(value || '').trim().toUpperCase();
}

function getDivisionFitDistance(player, duprByPid, divisionBracket) {
  if (!divisionBracket) return null;
  const rating = Number(duprByPid[player.playerId]?.rating);
  if (!Number.isFinite(rating)) return null;

  const upperInclusive = Number.isFinite(divisionBracket.max) ? divisionBracket.max - 0.001 : Infinity;
  if (rating < divisionBracket.min) return divisionBracket.min - rating;
  if (rating > upperInclusive) return rating - upperInclusive;
  return 0;
}

function shouldPreferRosterPlayer(candidate, current, duprByPid, divisionBracket) {
  if (!!candidate.isSub !== !!current.isSub) return !candidate.isSub;

  const candidateGames = Number(candidate.gamesPlayed) || 0;
  const currentGames = Number(current.gamesPlayed) || 0;
  if (candidateGames !== currentGames) return candidateGames > currentGames;

  const candidateGlobalDupr = normalizeDuprCode(duprByPid[candidate.playerId]?.dupr);
  const currentGlobalDupr = normalizeDuprCode(duprByPid[current.playerId]?.dupr);
  const candidateMatchesGlobal = candidateGlobalDupr && normalizeDuprCode(candidate.dupr) === candidateGlobalDupr;
  const currentMatchesGlobal = currentGlobalDupr && normalizeDuprCode(current.dupr) === currentGlobalDupr;
  if (candidateMatchesGlobal !== currentMatchesGlobal) return candidateMatchesGlobal;

  const candidateFit = getDivisionFitDistance(candidate, duprByPid, divisionBracket);
  const currentFit = getDivisionFitDistance(current, duprByPid, divisionBracket);
  const candidateHasFit = Number.isFinite(candidateFit);
  const currentHasFit = Number.isFinite(currentFit);
  if (candidateHasFit !== currentHasFit) return candidateHasFit;
  if (candidateHasFit && candidateFit !== currentFit) return candidateFit < currentFit;

  const candidateRank = Number(candidate.ranking);
  const currentRank = Number(current.ranking);
  const candidateHasRank = Number.isFinite(candidateRank);
  const currentHasRank = Number.isFinite(currentRank);
  if (candidateHasRank !== currentHasRank) return candidateHasRank;
  if (candidateHasRank && candidateRank !== currentRank) return candidateRank < currentRank;

  return false;
}

// Every playerId the compiler ever looks up in nameById while rendering a
// game: lineup slots (buildPendingGames, the in-season `games` builder,
// subNamesByMatchupId) and stat rows (the same in-season `games` builder,
// which reads nameById directly rather than a per-matchup copy of it). A
// playerId that shows up here has, by definition, actually played or been
// posted to play — the roster
// dedupe below uses this to tell a real second person (who must keep their
// own row) from a stale pre-season duplicate (safe to merge away, same as
// before). Scanned off the raw JSON rather than any already-resolved
// structure so it covers matchupDetails and playoffMatchupDetails in every
// state the matchup can be in: completed, provisional (scored but not yet
// confirmed by the league) and pending (posted lineup, no score yet) — a
// lineup slot doesn't change when a result is later resolved or synthesized.
function collectLineupPlayerIds(detailsArrays) {
  const ids = new Set();
  for (const detailsArray of (detailsArrays || [])) {
    for (const entry of (detailsArray || [])) {
      const detail = entry && entry.details;
      if (!detail) continue;
      const games = (detail.lineups && detail.lineups.lineups && detail.lineups.lineups.$values) || [];
      for (const g of games) {
        for (const pid of [g.homePlayerId1, g.homePlayerId2, g.awayPlayerId1, g.awayPlayerId2]) {
          if (pid) ids.add(pid);
        }
      }
      const stats = (detail.matchupPlayerStats && detail.matchupPlayerStats.$values) || [];
      for (const p of stats) {
        if (p && p.playerId) ids.add(p.playerId);
      }
    }
  }
  return ids;
}

// A zero-arg, memoized activePids for selectCanonicalRosterPlayers, reading a
// division's own detail files the first (and only) time a collision actually
// asks for them. buildPlayerIndex calls this for every division on every
// compile, including the ones compileDivision didn't touch this run, so
// almost all of them must stay free: reading matchupDetails.json a second
// time for a division with no same-name-and-team collision at all would be
// pure waste multiplied across every division, every compile.
function makeActivePidsThunk(divDataDir) {
  let cached = null;
  return () => {
    if (cached) return cached;
    const readJson = (name, fallback) => {
      const filePath = path.join(divDataDir, name);
      return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : fallback;
    };
    cached = collectLineupPlayerIds([
      readJson('matchupDetails.json', []),
      readJson('playoffMatchupDetails.json', []),
    ]);
    return cached;
  };
}

// Picks the one roster row that represents each (name, team) pairing —
// almost always because the same person holds both a sub row and a rostered
// row there, never because two different people happen to share a name and a
// team. When the API does hand us two different playerIds under one name and
// team, the question this function answers is narrow on purpose: it never
// decides whether they're the same person, only whether dropping a row would
// throw away a player's actual games. `activePids` (a Set, or a zero-arg
// function returning one — see the call sites, which only invoke it once a
// group actually needs it, so most divisions never pay to read their detail
// files twice) is collectLineupPlayerIds' output: every id that has ever been
// posted in a lineup slot or carried a stat row.
//   - One distinct playerId in the group (the common case, and the only kind
//     before this function learned about several): one row, by
//     shouldPreferRosterPlayer. Covers the same pid rostered on one team and
//     subbing on another that also somehow shares its own name — vanishingly
//     rare, but no different from today.
//   - Several distinct playerIds, and at least one of them is active: keep
//     the best row (by shouldPreferRosterPlayer) for *every* active id, and
//     drop the inactive ones. This is the Edwin Garcia fix — two real people,
//     one of whom would otherwise lose their name the moment the other's row
//     won the tie-break.
//   - Several distinct playerIds, none of them active: keep a single best
//     row across the whole group, exactly as every version of this function
//     before it did. This is what b0155ca needed — two pre-season rows,
//     0 games each, that turned out to describe one bracket slot.
// `onCollision` fires once per multi-playerId group (regardless of which
// branch it takes) so the caller can warn: this function only ever asks "did
// anyone actually play", never "are these the same person", and that
// question is worth raising for a human to look into separately.
function selectCanonicalRosterPlayers(players, duprByPid = {}, divisionMeta = null, { activePids, onCollision } = {}) {
  const byNameAndTeam = new Map();
  const list = Array.isArray(players) ? players : [];
  const divisionBracket = getDivisionBracket(divisionMeta);
  for (const p of list) {
    const name = norm(`${p.firstName || ''} ${p.lastName || ''}`);
    const teamName = String(p.teamName || '').trim();
    if (!name || !teamName) continue;
    const key = `${name.toLowerCase()}|${teamName.toLowerCase()}`;
    if (!byNameAndTeam.has(key)) byNameAndTeam.set(key, []);
    byNameAndTeam.get(key).push(p);
  }

  let resolvedActivePids = null;
  const getActivePids = () => {
    if (resolvedActivePids) return resolvedActivePids;
    resolvedActivePids = activePids
      ? (typeof activePids === 'function' ? activePids() : activePids)
      : new Set();
    return resolvedActivePids;
  };

  const pickBest = (rows) => {
    let best = null;
    for (const p of rows) {
      if (!best || shouldPreferRosterPlayer(p, best, duprByPid, divisionBracket)) best = p;
    }
    return best;
  };

  const result = [];
  for (const rows of byNameAndTeam.values()) {
    const distinctPids = new Set(rows.map((p) => p.playerId).filter(Boolean));
    if (distinctPids.size <= 1) {
      const best = pickBest(rows);
      if (best) result.push(best);
      continue;
    }

    // One best row per distinct playerId, same precedence as the single-id
    // case, so a pid that itself holds both a sub and a rostered row under
    // this name/team still collapses to one.
    const rowsByPid = new Map();
    for (const p of rows) {
      if (!p.playerId) continue;
      const held = rowsByPid.get(p.playerId);
      if (!held || shouldPreferRosterPlayer(p, held, duprByPid, divisionBracket)) rowsByPid.set(p.playerId, p);
    }

    const active = getActivePids();
    const activeRows = [...rowsByPid.values()].filter((p) => active.has(p.playerId));
    // players.json is sorted by playerId (comparePlayers), and that order is
    // the only thing here that doesn't depend on which rows an upstream
    // refresh happens to hand us in what order — not rank, not games played.
    const kept = (activeRows.length ? activeRows : [pickBest(rows)])
      .slice()
      .sort((a, b) => String(a.playerId).localeCompare(String(b.playerId)));
    result.push(...kept);

    if (onCollision) {
      const [sample] = rows;
      onCollision({
        name: norm(`${sample.firstName || ''} ${sample.lastName || ''}`),
        team: String(sample.teamName || '').trim(),
        rows: [...rowsByPid.values()]
          .slice()
          .sort((a, b) => String(a.playerId).localeCompare(String(b.playerId)))
          .map((p) => ({
            playerId: p.playerId,
            isSub: !!p.isSub,
            gamesPlayed: Number(p.gamesPlayed) || 0,
            dupr: p.dupr || null,
            active: active.has(p.playerId),
          })),
        kept: kept.map((p) => p.playerId),
      });
    }
  }
  return result;
}

// Memoized per process: compileSeason calls this once per division (up to 35
// times and counting in one compile), and global_players.json doesn't change
// mid-run — every `node _cpl/compile.js` invocation is a fresh process, so
// there is no cross-run staleness risk to caching it for the process's
// lifetime.
let cachedDuprByPid = null;

function loadDuprByPid() {
  if (cachedDuprByPid) return cachedDuprByPid;
  const globalPlayersPath = path.join(__dirname, '..', 'data', 'global_players.json');
  if (!fs.existsSync(globalPlayersPath)) {
    cachedDuprByPid = {};
    return cachedDuprByPid;
  }
  const globalPlayers = JSON.parse(fs.readFileSync(globalPlayersPath, 'utf8'));
  const map = {};
  for (const p of globalPlayers) {
    if (p.playerId && p.duprRating != null && !isUnratedDuprValue(p.duprRating)) {
      map[p.playerId] = {
        dupr: p.dupr ?? null,
        rating: Number(p.duprRating),
        numericId: p.duprNumericId ?? null,
      };
    }
  }
  cachedDuprByPid = map;
  return map;
}

const DAY_NAMES = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];

function computeTypicalDay(matchups) {
  const dayCounts = {};
  for (const m of matchups) {
    if (!m.scheduledTime) continue;
    const datePart = m.scheduledTime.split('T')[0];
    if (!datePart || !/^\d{4}-\d{2}-\d{2}$/.test(datePart)) continue;
    const [y, mo, d] = datePart.split('-').map(Number);
    const dayIndex = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    dayCounts[dayIndex] = (dayCounts[dayIndex] || 0) + 1;
  }
  if (Object.keys(dayCounts).length === 0) return null;
  const topDay = Object.entries(dayCounts).sort((a, b) => b[1] - a[1])[0][0];
  return DAY_NAMES[topDay];
}

// `ratingStart` is the season's carryover context, worked out once per season
// in compileSeason, or null for a division whose ratings start from 0.
function compileDivision(slug, divDataDir, outPath, detailOutPath, divisionMeta, { ratingStart = null } = {}) {
  const asOf = readFetchedAt(divDataDir, path.dirname(outPath), slug);
  const feed = JSON.parse(fs.readFileSync(path.join(divDataDir, "matchups.json"), "utf8"));
  const playerListJson = JSON.parse(fs.readFileSync(path.join(divDataDir, "players.json"), "utf8"));
  const matchupDetailsJson = JSON.parse(fs.readFileSync(path.join(divDataDir, "matchupDetails.json"), "utf8"));
  const playoffMatchupsPath = path.join(divDataDir, "playoffMatchups.json");
  const playoffMatchupDetailsPath = path.join(divDataDir, "playoffMatchupDetails.json");
  const playoffFeed = fs.existsSync(playoffMatchupsPath)
    ? JSON.parse(fs.readFileSync(playoffMatchupsPath, "utf8"))
    : null;
  const playoffMatchupDetailsJson = fs.existsSync(playoffMatchupDetailsPath)
    ? JSON.parse(fs.readFileSync(playoffMatchupDetailsPath, "utf8"))
    : [];
  const duprByPid = loadDuprByPid();
  const rawPlayers = firstValues(playerListJson) || [];
  // Every id ever posted in a lineup slot or carrying a stat row, in either
  // the regular season or the playoffs — see collectLineupPlayerIds. Read
  // once up front so the roster dedupe below can tell a real second person
  // apart from a stale pre-season duplicate.
  const activePids = collectLineupPlayerIds([matchupDetailsJson, playoffMatchupDetailsJson]);
  // One line per same-name-and-team collision selectCanonicalRosterPlayers
  // finds, logged immediately (so it survives even if compilation later
  // fails) and also kept here for the display-name suffixing below, which
  // only needs to touch the groups that actually collided.
  const rosterCollisions = [];
  const logRosterCollision = ({
    name, team, rows, kept,
  }) => {
    const describeRow = (r) => `${r.playerId} (${r.isSub ? 'sub' : 'rostered'}, ${r.gamesPlayed} GP, ${r.dupr || 'no DUPR'})`;
    let verb;
    if (kept.length > 1) {
      verb = kept.length === rows.length
        ? (kept.length === 2 ? 'kept both (each appears in games)' : `kept all ${kept.length} (each appears in games)`)
        : `kept ${kept.length} of ${rows.length} (the rest never appear in a game)`;
    } else {
      verb = `merged into ${kept[0]} (the others never appear in a game)`;
    }
    console.warn(`⚠️ ${divisionMeta.leagueType} ${slug} (${divisionMeta.divisionName}): ${rows.length} roster rows named "${name}" on ${team} with different playerIds — ${rows.map(describeRow).join(', ')}; ${verb}`);
  };
  const rosterPlayers = selectCanonicalRosterPlayers(rawPlayers, duprByPid, divisionMeta, {
    activePids,
    onCollision: (collision) => {
      rosterCollisions.push(collision);
      logRosterCollision(collision);
    },
  });

  // A player can hold several roster rows in one division — rostered on one team
  // and subbing on others, occasionally rostered on two — each row carrying its
  // own team, captaincy and league rank. Anywhere we need the one row that
  // represents the player, resolve it with the same precedence the roster
  // dedupe uses (rostered over sub, then games played, then rank), rather than
  // taking whichever row arrived last: row order comes from the API's rank
  // ordering, which reshuffles whenever anyone's rank moves.
  const rosterBracket = getDivisionBracket(divisionMeta);
  const claimCanonicalRow = (map, key, p) => {
    if (!key) return;
    const held = map[key];
    if (!held || shouldPreferRosterPlayer(p, held, duprByPid, rosterBracket)) map[key] = p;
  };

  // Detail records keyed by matchup for O(1) lookups everywhere below.
  const detailById = new Map(matchupDetailsJson.map(x => [x.matchupId, x.details]));

  // Pod assignments as reported by the league's /teams endpoint, keyed by team name
  // (the only identifier the matchup feed and standings share). Missing file means
  // the division was cached before pods were fetched; pod detection falls back.
  const teamsPath = path.join(divDataDir, "teams.json");
  const podNameByTeam = new Map();
  if (fs.existsSync(teamsPath)) {
    const teamsJson = JSON.parse(fs.readFileSync(teamsPath, "utf8"));
    for (const t of (firstValues(teamsJson) || [])) {
      if (t.teamName) podNameByTeam.set(String(t.teamName).trim(), t.pod || null);
    }
  }

  const matchups = (feed.$values || firstValues(feed) || []);

  // Teams that appear in at least one scheduled or completed matchup — used to
  // filter out placeholder entries (e.g. "Open Play") that exist in the player
  // roster but will never actually compete against anyone.
  //
  // Until the league posts a schedule there are no matchups to go by, and the
  // filter would reject every roster row: the division compiled to no teams and
  // no players while the Player Finder, which reads players.json directly,
  // already listed everyone on their new teams (2026 Winter travel, rosters
  // up weeks before fixtures). With no schedule at all, fall back to the
  // league's own team list. A placeholder team the league lists there shows up
  // until fixtures exist; once any matchup is posted the schedule decides again.
  const teamNamesWithMatchups = new Set(
    matchups.flatMap(m => [m.homeName, m.awayName]).filter(Boolean),
  );
  const awaitingSchedule = !teamNamesWithMatchups.size;
  if (awaitingSchedule) {
    for (const name of podNameByTeam.keys()) teamNamesWithMatchups.add(name);
  }

  const TEAMNAME = {};
  const players = new Map();
  const teams = new Map();
  const weeksSeen = new Set();

  const ensureTeam = name => {
    if (!teams.has(name)) teams.set(name, { name, w: 0, l: 0, pf: 0, pa: 0, gw: 0, gl: 0 });
    return teams.get(name);
  };

  // Player ID -> primary (non-sub) team from the roster, so intra-league subs
  // are attributed to their home team in player records. Only players whose
  // team has actual matchups: players on placeholder teams (e.g. "Open Play")
  // are not rostered league members. This is the single source of truth for a
  // player's team, including for players rostered on more than one.
  const homeTeamByPid = {};
  const captainTeamByPid = {};
  // Player ID -> static profile info (firstName, lastName, gender), so
  // matchupPlayerStats entries don't need to repeat those fields. Built from
  // every raw roster row, not just the ones the dedupe above kept — a pid's
  // rows all carry the same profile, and players.json is sorted by playerId,
  // so the first row seen per pid is as good as any. This is the safety net
  // for the roster dedupe: even if a future lookup reaches a playerId that
  // collectLineupPlayerIds doesn't cover, it still resolves to a real name
  // instead of "" or a bare UUID.
  const playerInfoById = {};
  for (const p of rawPlayers) {
    if (p.playerId && !playerInfoById[p.playerId]) {
      playerInfoById[p.playerId] = { firstName: p.firstName, lastName: p.lastName, gender: p.gender };
    }
  }
  // A handful of players hold a rostered row on two teams at once. Pick the one
  // where the league ranks them highest rather than whichever row happens to
  // arrive last, so the attribution does not move when the roster file's order
  // does. Rank ascends, so the lowest number is the best standing.
  const homeRowByPid = {};
  const captainRowByPid = {};
  for (const p of rosterPlayers) {
    if (p.isSub || !p.playerId || !p.teamName || !teamNamesWithMatchups.has(p.teamName)) continue;
    claimCanonicalRow(homeRowByPid, p.playerId, p);
    if (p.isCaptain) claimCanonicalRow(captainRowByPid, p.playerId, p);
  }
  for (const [pid, p] of Object.entries(homeRowByPid)) homeTeamByPid[pid] = p.teamName;
  for (const [pid, p] of Object.entries(captainRowByPid)) captainTeamByPid[pid] = p.teamName;

  // Every rostered sub (isSub: true) on a team with actual matchups, regardless
  // of whether they've ever appeared in a lineup or matchup — unlike
  // subRowByPid below (used to seed DATA.players), which is deliberately
  // gated on playerIdsInMatchups to keep a division's entire sub pool out of
  // the roster table. The Lineup Lab needs the opposite: every sub a captain
  // could plausibly pencil in, including one who hasn't suited up yet (e.g. a
  // new signee) — that's the "available subs" the feature exists to show.
  // Built the same way subRowByPid is (one canonical row per playerId, via
  // claimCanonicalRow) so a player rostered as a sub on two teams lands under
  // the same team a roster-table sub row would pick.
  const allSubRowByPid = {};
  for (const p of rosterPlayers) {
    if (!p.playerId || !p.isSub || !p.teamName || !teamNamesWithMatchups.has(p.teamName)) continue;
    claimCanonicalRow(allSubRowByPid, p.playerId, p);
  }

  // Player ID -> display name, built from the complete player roster
  // (players.json, via playerInfoById above) so it resolves upcoming
  // matchups too, whose matchupPlayerStats has been omitted. Needed before
  // the pre-season branch below, which also renders posted lineups.
  //
  // Starts as each pid's bare name. A playerId the roster dedupe merged away
  // (today's rule: two inactive same-name-and-team rows, kept as one) shares
  // its survivor's name here and is never looked up on its own — it holds no
  // roster row, so nothing joins to it by name either. A playerId the dedupe
  // kept alongside another of the same name needs more: two players named
  // "Edwin Garcia" can't both read as "Edwin Garcia" everywhere a lineup slot,
  // a duo card or `m.subs` names them, or every name-keyed join in app.js
  // (ratings, Lineup Lab, the sub tag) would silently pick one of them at
  // random. So within each such collision, the kept pids get a stable order —
  // a non-sub row on a team with matchups first, then playerId ascending,
  // never rank or games played, so the label doesn't move between refreshes —
  // and every pid after the first gets "(2)", "(3)", and so on appended.
  const nameById = {};
  for (const [pid, info] of Object.entries(playerInfoById)) {
    nameById[pid] = norm(`${info.firstName || ''} ${info.lastName || ''}`);
  }
  for (const { team, kept } of rosterCollisions) {
    if (kept.length < 2) continue;
    const rankOf = (pid) => {
      const row = rosterPlayers.find((p) => p.playerId === pid && p.teamName === team);
      const hasNonSubRow = !!row && !row.isSub && teamNamesWithMatchups.has(team);
      return hasNonSubRow ? 0 : 1;
    };
    const ordered = [...kept].sort((a, b) => (rankOf(a) - rankOf(b)) || String(a).localeCompare(String(b)));
    const bareName = nameById[ordered[0]];
    ordered.forEach((pid, i) => {
      nameById[pid] = i === 0 ? bareName : `${bareName} (${i + 1})`;
    });
  }

  const availableSubs = Object.values(allSubRowByPid).map((p) => ({
    name: nameById[p.playerId] || '',
    playerId: p.playerId,
    gender: p.gender,
    team: p.teamName,
    isCaptain: !!p.isCaptain,
    outsideSub: !homeTeamByPid[p.playerId],
  }));

  // The reverse lookup, over the whole division roster — subs included, who are
  // absent from DATA.players but do appear in lineups. Lineups identify players
  // by name only, so this is what lets the dashboard join a lineup slot to the
  // client-side DUPR table (kept out of the compiled data so the DUPR workflow
  // can refresh ratings without a recompile). Names that two players share are
  // dropped rather than guessed at: a wrong join would silently rate the wrong
  // person.
  //
  // Only iterates the pids the dedupe actually kept (rosterPlayers): a merged-
  // away pid shares its survivor's bare name in nameById above, and including
  // it here would make that name look ambiguous when it isn't anymore — the
  // very DUPR join this is meant to protect.
  //
  // Only the part of this the dashboard can't already derive gets emitted — see
  // selectExtraPlayerIds.
  const playerIdsByName = {};
  const ambiguousNames = new Set();
  for (const p of rosterPlayers) {
    const pid = p.playerId;
    const name = pid ? nameById[pid] : null;
    if (!name) continue;
    if (playerIdsByName[name] && playerIdsByName[name] !== pid) ambiguousNames.add(name);
    playerIdsByName[name] = pid;
  }
  for (const name of ambiguousNames) delete playerIdsByName[name];

  // A matchup whose lineups are filled and fully scored has a knowable result even
  // before the league closes it out. Resolve those into the feed here, once, so
  // every computation below — standings, player records, ratings, weekly rating
  // history, pair chemistry, format splits — counts them like any other result.
  // They stay flagged `provisional` so the UI can say the league hasn't confirmed
  // them yet. Everything from this point on reads the resolved pair; the raw
  // `matchups` / `detailById` only describe fixtures (schedule, pods, typical day),
  // where a result makes no difference.
  const teamNameById = {};
  for (const mu of [...matchups, ...((playoffFeed && (playoffFeed.$values || firstValues(playoffFeed))) || [])]) {
    if (mu.homeTeamId) teamNameById[mu.homeTeamId] = mu.homeName;
    if (mu.awayTeamId) teamNameById[mu.awayTeamId] = mu.awayName;
  }
  const {
    matchups: resolvedMatchups,
    detailById: resolvedDetailById,
    provisionalCount,
  } = applyProvisionalOutcomes(matchups, detailById, {
    // The lineups name who played but not on whose behalf: a player who turned
    // out for a team other than the one they're rostered on is a sub, and one the
    // division doesn't roster at all is an outside sub. Matches the league's own
    // isSub on 6065 of 6075 reported player-matchup rows.
    isSubForTeam: (playerId, teamId) => homeTeamByPid[playerId] !== teamNameById[teamId],
  });
  const completed = resolvedMatchups.filter(m => m.endResult);
  const provisionalNote = provisionalCount ? ` (${provisionalCount} provisional)` : '';
  console.log(`Processing stats for ${completed.length} completed matches${provisionalNote}.`);

  // Every playerId who is actually plugged into a matchup somewhere in this
  // division — home or away, any game slot, in a completed matchup or one
  // still pending/unscored — as opposed to merely being named on a team's
  // roster as available to sub. Scanned straight off matchupDetailsJson (via
  // detailById, before provisional resolution: lineups don't change there,
  // only matchupPlayerStats does) rather than `completed`, precisely so an
  // unscored matchup's posted lineup still counts. matchupPlayerStats is
  // folded in too, belt-and-suspenders, for the rare completed row whose
  // reported stats disagree with its own lineup slots (see
  // applyProvisionalOutcomes' fidelity note in ratings.js). Used below to
  // gate the sub-seeding pass: a rostered sub who has never once been named
  // in a game slot — no completed game, no posted lineup either — gets no
  // roster row at all.
  const playerIdsInMatchups = new Set();
  for (const detail of detailById.values()) {
    const games = (detail && detail.lineups && detail.lineups.lineups && detail.lineups.lineups.$values) || [];
    for (const g of games) {
      for (const pid of [g.homePlayerId1, g.homePlayerId2, g.awayPlayerId1, g.awayPlayerId2]) {
        if (pid) playerIdsInMatchups.add(pid);
      }
    }
    const ps = (detail && detail.matchupPlayerStats && detail.matchupPlayerStats.$values) || [];
    for (const p of ps) {
      if (p && p.playerId) playerIdsInMatchups.add(p.playerId);
    }
  }

  // A rostered player who hasn't logged a game yet: real identity, zeroed
  // stats, no rating. Used pre-season and for teams whose first match hasn't
  // been played while the rest of the division is under way.
  const blankRosterPlayer = (p) => ({
    name: nameById[p.playerId] || '', gender: p.gender,
    team: homeTeamByPid[p.playerId], matches: 0, outsideSub: false, isCaptain: !!p.isCaptain,
    gamesPlayed: 0, wins: 0, losses: 0, pointsWon: 0, totalPointsAgainst: 0,
    mixedWins: 0, mixedLosses: 0, genderWins: 0, genderLosses: 0,
    clutchWins: 0, clutchLosses: 0, log: [], games: [], playoffLog: [], playoffGames: [],
    winPct: 0, diff: 0, ppg: 0,
    leagueRank: p.ranking ?? null,
    rating: null, ratingGames: 0, confidence: 0,
    strengthOfPartners: null, strengthOfOpponents: null,
    ratingHistory: [], partners: [],
    playerId: p.playerId,
  });

  // Seed every rostered (non-sub) player on a team that actually has matchups.
  // Players who go on to appear in matchupPlayerStats get their real stats
  // merged over this; the rest stay 0-0 so their team page still has a roster.
  // Skips duplicate roster rows for players listed on more than one team, so
  // the team recorded here always matches homeTeamByPid.
  const seedRosterPlayers = () => {
    for (const p of rosterPlayers) {
      if (!p.playerId || p.isSub) continue;
      if (homeTeamByPid[p.playerId] !== p.teamName) continue;
      ensureTeam(p.teamName);
      if (!players.has(p.playerId)) players.set(p.playerId, blankRosterPlayer(p));
    }

    // Rostered subs (isSub: true) never claim a homeTeamByPid entry — that map
    // is built from non-sub rows only, on purpose, so a real roster member's
    // team assignment can't be stolen by a team they merely subbed for. But
    // that leaves a sub with zero games played (no completed matchup ever put
    // them in matchupPlayerStats, the only other path onto this Map) with no
    // row at all: invisible in the roster table even though the Player Finder
    // already lists them correctly from players.json directly. Second pass, so
    // a player who is a starter on one team and also rostered as a sub on
    // another still lands under their starter team (claimed above) rather
    // than whichever row this loop reaches first.
    //
    // Gated on playerIdsInMatchups: a sub who has actually been plugged into a
    // matchup somewhere — a completed game, or just a posted lineup slot in a
    // matchup that hasn't been scored yet — gets a row; one who is merely
    // listed as available to sub, with zero appearances anywhere, does not.
    // Without this a division's entire sub pool (often dozens of players who
    // will never suit up) would flood every team's roster table.
    //
    // A player can hold more than one sub row (subbing for two teams); pick
    // the one the roster dedupe would, via claimCanonicalRow, rather than
    // whichever the API's rank-ordered file happens to list first — same
    // row-order independence the rest of this function already guarantees.
    const subRowByPid = {};
    for (const p of rosterPlayers) {
      if (!p.playerId || !p.isSub || !p.teamName || !teamNamesWithMatchups.has(p.teamName)) continue;
      if (players.has(p.playerId)) continue;
      if (!playerIdsInMatchups.has(p.playerId)) continue;
      claimCanonicalRow(subRowByPid, p.playerId, p);
    }
    for (const p of Object.values(subRowByPid)) {
      ensureTeam(p.teamName);
      // outsideSub drives the roster table's "sub" badge (renderPlayerName in
      // app.js) — the same field and the same test (no homeTeamByPid entry
      // anywhere in the division) a sub gets once they've actually played, via
      // the matchupPlayerStats branch below. Computing it identically here
      // means the badge doesn't change the moment a zero-game sub logs their
      // first game.
      players.set(p.playerId, { ...blankRosterPlayer(p), team: p.teamName, outsideSub: !homeTeamByPid[p.playerId] });
    }
  };

  // When the season hasn't started yet, seed teams and players directly from
  // the roster so the dashboard still shows something useful pre-season.
  if (!completed.length) {
    seedRosterPlayers();
    // The schedule decides who is in the division; the roster only decides who
    // has a roster. A team can have fixtures and no rostered player: the league
    // marks every row isSub until a captain confirms the roster, and
    // seedRosterPlayers skips subs, so nothing above would name that team.
    // 3.25 Womens went out that way — ten teams in the league's own team list
    // and a full round robin scheduled, but Pickleball Kingdom Hillsborough
    // missing from the standings while its thirteen fixtures showed on every
    // opponent's page.
    //
    // In-season this is already how it works, further down: teams come from the
    // matchups and the roster fills them in. Pre-season now matches, so the
    // division doesn't gain a team the moment its first match is scored.
    for (const mu of matchups) {
      if (mu.homeName) ensureTeam(mu.homeName);
      if (mu.awayName) ensureTeam(mu.awayName);
    }
    // No schedule yet: the league's team list stands in for it, so a listed
    // team whose roster is still all subs gets a row the same way.
    if (awaitingSchedule) {
      for (const name of teamNamesWithMatchups) ensureTeam(name);
    }
    const teamArr = [...teams.values()].sort((a, b) => a.name.localeCompare(b.name));
    for (const t of teamArr) { t.diff = 0; t.gameDiff = 0; t.fmt = { mixed: [0, 0], male: [0, 0], female: [0, 0] }; t.power = null; }
    const playerArr = [...players.values()].sort((a, b) => a.name.localeCompare(b.name));
    // Build the schedule from all matchups (none completed yet). Lineups are
    // often posted well before the first match is played, so carry them through
    // here too — otherwise every team's upcoming schedule reads "Lineups have
    // not been posted yet" for the whole pre-season.
    const matches = matchups.map(m => {
      const rec = {
        result: m.endResult || null,
        week: m.weekNumber,
        home: m.homeName,
        away: m.awayName,
        time: m.scheduledTime || null,
        complete: false,
      };
      const pendingGames = buildPendingGames(resolvedDetailById.get(m.matchupId), nameById, m.homeName, m.awayName, homeTeamByPid);
      if (pendingGames.length) rec.games = pendingGames;
      return rec;
    });
    // Pods are known pre-season: the league reports them, and the schedule implies them.
    divisionMeta = { ...(divisionMeta || {}), ...assignPods(teamArr, matchups, podNameByTeam) };
    const detailByPid = splitPlayerDetails(playerArr);
    const DATA = {
      players: playerArr, teams: teamArr, duos: [], matches, playoffs: [],
      extraPlayerIds: selectExtraPlayerIds(playerArr, playerIdsByName),
      availableSubs,
      meta: {
        matchesPlayed: 0, provisionalMatches: 0, weeks: "", asOf,
        totalPlayers: playerArr.length, ratingHistoryWeeks: [], divisionSlug: slug,
        hasPlayoffs: false,
        typicalDay: computeTypicalDay(matchups),
        // detailOutPath is inside compiledDir, a sibling of index.html — the
        // page app.js runs on — so the value it needs is that relative
        // fragment, not the bare filename basename() alone would give.
        detailFile: `compiled/${path.basename(detailOutPath)}`,
        ...(divisionMeta || {}),
        ...lineupFormatMeta(divisionMeta, matches),
      },
    };
    writeDataScript(outPath, DATA);
    writeDetailScript(detailOutPath, slug, detailByPid);
    console.log(`  ✓ ${path.basename(outPath)} written (pre-season roster only)`);
    return DATA.meta.asOf;
  }

  // Seed teams from all matchups (completed + scheduled) so teams that haven't
  // played yet still appear in the standings with a 0-0 record, and seed their
  // rosters too — otherwise those teams' pages would show no players at all.
  for (const mu of matchups) {
    if (mu.homeName) ensureTeam(mu.homeName);
    if (mu.awayName) ensureTeam(mu.awayName);
  }
  seedRosterPlayers();

  // One game, written into the log (`key`: 'games' or 'playoffGames') of each
  // of the four players in it who has a row. `wk` is the week, or for a
  // playoff game its round; `extra` is appended last ({ tb: 1 } on a playoff
  // tiebreak game), matching derivePlayerGames key for key.
  const logPlayerGame = (key, wk, homeName, awayName, g, subPids, subForByPid, extra = {}) => {
    const persp = [
      [g.homePlayerId1, g.homePlayerId2, awayName, g.awayPlayerId1, g.awayPlayerId2, g.homeScore, g.awayScore],
      [g.homePlayerId2, g.homePlayerId1, awayName, g.awayPlayerId1, g.awayPlayerId2, g.homeScore, g.awayScore],
      [g.awayPlayerId1, g.awayPlayerId2, homeName, g.homePlayerId1, g.homePlayerId2, g.awayScore, g.homeScore],
      [g.awayPlayerId2, g.awayPlayerId1, homeName, g.homePlayerId1, g.homePlayerId2, g.awayScore, g.homeScore],
    ];
    for (const [me, partner, oppTeam, o1, o2, my, their] of persp) {
      const P = players.get(me);
      if (!P) continue;
      // Sub status of the *other* three players in this specific game — the
      // profiled player (`me`) can be looking at a partner or an opponent who
      // subbed in, independent of whether `me` themselves is a sub. Omitted
      // (rather than always written as 0/[0,0]) when nobody on the other
      // side subbed, since that's the overwhelming majority of games and
      // this recompiles every game, in every division, every season.
      const withSub = subPids.has(partner);
      const vsSub = [subPids.has(o1), subPids.has(o2)];
      P[key].push({
        wk, opp: oppTeam, t: g.matchType,
        with: nameById[partner] || "", vs: [nameById[o1] || "", nameById[o2] || ""],
        f: my, a: their, w: my > their ? 1 : 0, ff: isForfeit(g) ? 1 : 0,
        sub: subForByPid[me] ? 1 : 0, subFor: subForByPid[me] || null,
        ...(withSub ? { withSub: 1 } : {}),
        ...(vsSub[0] || vsSub[1] ? { vsSub: [vsSub[0] ? 1 : 0, vsSub[1] ? 1 : 0] } : {}),
        ...extra,
      });
    }
  };

  // A player who first turns up in a matchup's stat rows rather than on the
  // roster: an outside sub, or a rostered sub with no row yet.
  const ensureStatPlayer = (pid, teamName) => {
    if (players.has(pid)) return players.get(pid);
    const info = playerInfoById[pid] || {};
    const P = {
      name: nameById[pid] || "", gender: info.gender,
      team: homeTeamByPid[pid] || teamName, matches: 0,
      outsideSub: !homeTeamByPid[pid],
      isCaptain: false,
      gamesPlayed: 0, wins: 0, losses: 0, pointsWon: 0, totalPointsAgainst: 0,
      mixedWins: 0, mixedLosses: 0, genderWins: 0, genderLosses: 0,
      clutchWins: 0, clutchLosses: 0, log: [], games: [], playoffLog: [], playoffGames: [],
      playerId: pid,
    };
    players.set(pid, P);
    return P;
  };

  for (const mu of completed) {
    const d = resolvedDetailById.get(mu.matchupId) || null;

    const homeId = mu.homeTeamId, awayId = mu.awayTeamId;
    TEAMNAME[homeId] = mu.homeName; TEAMNAME[awayId] = mu.awayName;
    weeksSeen.add(mu.weekNumber);

    const ps = d ? ((d.matchupPlayerStats && d.matchupPlayerStats.$values) || []) : [];
    const games = d ? ((d.lineups && d.lineups.lineups && d.lineups.lineups.$values) || []) : [];

    // Only games with a result (isPlayed): a blank or 0–0 game a confirmed
    // match left over isn't a game either side won.
    let hgw = 0, agw = 0;
    for (const g of games) if (isPlayed(g)) (g.homeScore > g.awayScore ? hgw++ : agw++);

    const home = { id: homeId, name: mu.homeName, points: mu.homePoints, gw: hgw };
    const away = { id: awayId, name: mu.awayName, points: mu.awayPoints, gw: agw };
    const homeWon = mu.endResult === 'home';

    ensureTeam(home.name); ensureTeam(away.name);
    teams.get(home.name).pf += home.points; teams.get(home.name).pa += away.points;
    teams.get(away.name).pf += away.points; teams.get(away.name).pa += home.points;
    teams.get(home.name).gw += hgw; teams.get(home.name).gl += agw;
    teams.get(away.name).gw += agw; teams.get(away.name).gl += hgw;
    (homeWon ? teams.get(home.name) : teams.get(away.name)).w++;
    (homeWon ? teams.get(away.name) : teams.get(home.name)).l++;

    // Build per-match lookups for intra-league subs: set of IDs and map to guest team name.
    const subPids = new Set();
    const subForByPid = {};
    for (const p of ps) {
      if (p.isSub && p.gamesPlayed) { subPids.add(p.playerId); subForByPid[p.playerId] = TEAMNAME[p.teamId]; }
    }

    for (const p of ps) {
      if (!p.gamesPlayed) continue;
      const pid = p.playerId;
      const P = ensureStatPlayer(pid, TEAMNAME[p.teamId]);
      if (!p.isSub) P.matches++;
      P.gamesPlayed += p.gamesPlayed; P.wins += p.wins; P.losses += p.losses;
      P.pointsWon += p.pointsWon; P.totalPointsAgainst += p.totalPointsAgainst;
      P.mixedWins += p.mixedWins; P.mixedLosses += p.mixedLosses;
      P.genderWins += p.genderWins; P.genderLosses += p.genderLosses;
      P.clutchWins += p.clutchWins; P.clutchLosses += p.clutchLosses;

      const mine = (p.teamId === homeId) ? home : away;
      const opp = (p.teamId === homeId) ? away : home;
      const teamWon = (mine === home) ? homeWon : !homeWon;
      P.log.push({
        week: mu.weekNumber, opp: opp.name, homeAway: (mine === home) ? "H" : "A",
        w: p.wins, l: p.losses, gp: p.gamesPlayed, pf: p.pointsWon, pa: p.totalPointsAgainst,
        mx: [p.mixedWins, p.mixedLosses], gn: [p.genderWins, p.genderLosses],
        cl: [p.clutchWins, p.clutchLosses],
        teamRes: teamWon ? "W" : "L", teamGW: mine.gw, teamGL: opp.gw,
        sub: p.isSub ? 1 : 0, subFor: p.isSub ? TEAMNAME[p.teamId] : null,
      });
    }

    for (const g of games) {
      if (!isPlayed(g)) continue; // nothing to log: no result, and derivePlayerGames skips it too (`ns`)
      logPlayerGame('games', mu.weekNumber, home.name, away.name, g, subPids, subForByPid);
    }
  }

  // Playoff matchups get the same provisional resolution as the regular
  // season's, so a scored-but-unconfirmed bracket game counts and shows its
  // result, flagged, like a regular-season one. They count toward the rating
  // like any other week (see the ratings below) and give each player a
  // playoff match log and game log of their own; standings and every other
  // player total stay regular-season only.
  const rawPlayoffMatchups = (playoffFeed && (playoffFeed.$values || firstValues(playoffFeed))) || [];
  const rawPlayoffDetailById = new Map((playoffMatchupDetailsJson || []).map(x => [x.matchupId, x.details]));
  const tiebreakFrom = regularMatchLength(detailById);
  const {
    matchups: playoffMatchups,
    detailById: playoffDetailById,
  } = applyProvisionalOutcomes(rawPlayoffMatchups, rawPlayoffDetailById, {
    isSubForTeam: (playerId, teamId) => homeTeamByPid[playerId] !== teamNameById[teamId],
    tiebreakFrom,
  });
  const completedPlayoffs = playoffMatchups.filter(m => m.endResult && playoffDetailById.get(m.matchupId));
  // Every played game of a playoff match, with its tiebreak flag. Read from
  // the unresolved details for a provisional match, as the bracket's own game
  // list does (see the playoffs list below): resolving drops unplayed games,
  // and with them the positions that say which games are the tiebreak.
  const playedPlayoffGames = (m) => {
    const d = playoffDetailById.get(m.matchupId);
    const source = (m.provisional && rawPlayoffDetailById.get(m.matchupId)) || d;
    const lineups = (source && source.lineups && source.lineups.lineups && source.lineups.lineups.$values) || [];
    return lineups
      .map((g, index) => ({ g, tb: isTiebreakIndex(index, tiebreakFrom) }))
      .filter(({ g }) => isPlayed(g));
  };

  for (const mu of completedPlayoffs) {
    const d = playoffDetailById.get(mu.matchupId);
    const round = mu.weekNumber || 1;
    const homeId = mu.homeTeamId;
    const played = playedPlayoffGames(mu);
    let hgw = 0, agw = 0;
    for (const { g } of played) (g.homeScore > g.awayScore ? hgw++ : agw++);
    const homeWon = mu.endResult === 'home';
    const ps = (d.matchupPlayerStats && d.matchupPlayerStats.$values) || [];
    const subPids = new Set();
    const subForByPid = {};
    for (const p of ps) {
      if (p.isSub && p.gamesPlayed) { subPids.add(p.playerId); subForByPid[p.playerId] = teamNameById[p.teamId]; }
    }
    for (const p of ps) {
      if (!p.gamesPlayed) continue;
      const P = ensureStatPlayer(p.playerId, teamNameById[p.teamId]);
      const isHome = p.teamId === homeId;
      const teamWon = isHome ? homeWon : !homeWon;
      // Same shape as a regular-season `log` entry, with the round for the week.
      P.playoffLog.push({
        round, opp: isHome ? mu.awayName : mu.homeName, homeAway: isHome ? "H" : "A",
        w: p.wins, l: p.losses, gp: p.gamesPlayed, pf: p.pointsWon, pa: p.totalPointsAgainst,
        mx: [p.mixedWins, p.mixedLosses], gn: [p.genderWins, p.genderLosses],
        cl: [p.clutchWins, p.clutchLosses],
        teamRes: teamWon ? "W" : "L", teamGW: isHome ? hgw : agw, teamGL: isHome ? agw : hgw,
        sub: p.isSub ? 1 : 0, subFor: p.isSub ? teamNameById[p.teamId] : null,
      });
    }
    for (const { g, tb } of played) {
      logPlayerGame('playoffGames', round, mu.homeName, mu.awayName, g, subPids, subForByPid, tb ? { tb: 1 } : {});
    }
  }

  // What the rating reads for a playoff match: its played games only. A
  // confirmed match keeps the tiebreak round it didn't need, recorded 0–0,
  // and computeRatings would take a 0–0 for an even game.
  const ratingDetailById = new Map(resolvedDetailById);
  for (const mu of completedPlayoffs) {
    const d = playoffDetailById.get(mu.matchupId);
    ratingDetailById.set(mu.matchupId, {
      ...d,
      lineups: { ...d.lineups, lineups: { ...d.lineups.lineups, $values: playedPlayoffGames(mu).map(({ g }) => g) } },
    });
  }
  const ratedMatchups = [...completed, ...completedPlayoffs];

  let rankByPid = {};
  let rankByName = {};
  try {
    const list = rosterPlayers;
    // Each of a player's roster rows carries its own league rank — someone who
    // subbed for two teams has two partial records, and the league ranks each.
    // Report their best standing: the rostered row when there is one, else the
    // strongest rank among the sub rows. Note this deliberately differs from
    // claimCanonicalRow, which prefers the row with the most games played: that
    // is the right question for "which team is this player on", but here the
    // answer wanted is the player's best rank, per the rule this replaces.
    //
    // That old rule was "first row wins", which only landed on the best rank
    // because the API handed us the file in rank order; it silently changed
    // answer whenever anyone's rank shifted that order.
    const claimBestRank = (map, key, p) => {
      const rank = Number(p.ranking);
      if (!key || !Number.isFinite(rank)) return;
      const held = map[key];
      const better = !held
        || (held.isSub && !p.isSub)
        || (held.isSub === !!p.isSub && rank < held.rank);
      if (better) map[key] = { rank, isSub: !!p.isSub };
    };
    const bestRankByPid = {};
    const bestRankByName = {};
    for (const p of list) {
      if (p.ranking == null) continue;
      if (p.playerId) claimBestRank(bestRankByPid, p.playerId, p);
      claimBestRank(bestRankByName, norm(`${p.firstName} ${p.lastName}`), p);
    }
    for (const [pid, v] of Object.entries(bestRankByPid)) rankByPid[pid] = v.rank;
    for (const [name, v] of Object.entries(bestRankByName)) rankByName[name] = v.rank;
  } catch (e) {
    console.warn("⚠️ League rank extraction encountered anomalies:", e.message);
  }

  // Where this division's ratings start: last season's rating and DUPR for a
  // season that carries them over (rating-priors.js), else 0 for everyone.
  // Everyone the division knows about is in the roster here, subs who have
  // played included, so each one's starting point is re-centred on the same
  // field.
  const start = ratingStart
    ? divisionPriors({
      roster: [...players.keys()].sort(),
      divisionName: divisionMeta.divisionName,
      previous: ratingStart.previous,
      dupr: ratingStart.dupr,
    })
    : null;
  const prior = start ? start.prior : null;

  // Ridge-APM ratings: partner/opponent-adjusted net points per game.
  // Playoff matches count like any other week, so a run through the bracket
  // shows up in the rating, its weekly history and pair chemistry.
  const ratings = computeRatings(ratedMatchups, ratingDetailById, undefined, { prior });
  const { historyByPid, weeks: ratingHistoryWeeks } = computeWeeklyRatingHistory(
    completed, ratingDetailById, players, { playoffs: completedPlayoffs, prior },
  );
  // Teammate-pair chemistry (over/under-performance vs. rating-expected result).
  const { duos, partnersByPid } = computePairSynergy(ratedMatchups, ratingDetailById, ratings, homeTeamByPid, nameById);

  const playerArr = [];
  for (const [pid, P] of players.entries()) {
    P.winPct = P.gamesPlayed ? round1(100 * P.wins / P.gamesPlayed) : 0;
    P.diff = P.pointsWon - P.totalPointsAgainst;
    P.ppg = P.gamesPlayed ? round1(P.pointsWon / P.gamesPlayed) : 0;
    P.leagueRank = rankByPid[pid] ?? rankByName[norm(P.name)] ?? null;
    P.rating = ratings[pid] ? ratings[pid].rating : null;
    P.ratingGames = ratings[pid] ? ratings[pid].ratingGames : 0;
    P.confidence = ratings[pid] ? ratings[pid].confidence : 0;
    P.strengthOfPartners = ratings[pid] ? ratings[pid].strengthOfPartners : null;
    P.strengthOfOpponents = ratings[pid] ? ratings[pid].strengthOfOpponents : null;
    // Where the rating started, shown beside it: only for a rated player, the
    // one place it explains anything.
    if (ratings[pid] && prior && prior.mean.has(pid)) P.ratingStart = Math.round(prior.mean.get(pid) * 10) / 10;
    P.ratingHistory = historyByPid[pid] || [];
    P.partners = partnersByPid[pid] || [];
    P.isCaptain = captainTeamByPid[pid] === P.team;
    P.log.sort((a, b) => a.week - b.week);
    P.games.sort((a, b) => a.wk - b.wk);
    P.playoffLog.sort((a, b) => a.round - b.round);
    P.playoffGames.sort((a, b) => a.wk - b.wk);
    playerArr.push(P);
  }
  playerArr.sort((a, b) => (b.winPct - a.winPct) || (b.diff - a.diff));

  const teamArr = [...teams.values()];
  for (const t of teamArr) {
    t.diff = t.pf - t.pa;
    t.gameDiff = t.gw - t.gl;
  }
  teamArr.sort((a, b) => (
    ratio(b.w, b.l) - ratio(a.w, a.l) ||
    (b.w - a.w) ||
    ratio(b.gw, b.gl) - ratio(a.gw, a.gl) ||
    (b.diff - a.diff) ||
    a.name.localeCompare(b.name)
  ));

  // Team power: games-weighted average of a roster's player ratings, ranked.
  const rosterRatings = {};
  for (const P of playerArr) {
    if (P.rating == null) continue;
    (rosterRatings[P.team] = rosterRatings[P.team] || []).push(P);
  }
  for (const t of teamArr) {
    const ps = rosterRatings[t.name] || [];
    let wsum = 0, w = 0;
    for (const P of ps) { const g = P.ratingGames || 0; wsum += P.rating * g; w += g; }
    t.power = w ? Math.round(wsum / w * 10) / 10 : null;
  }
  [...teamArr].filter(t => t.power != null).sort((a, b) => b.power - a.power)
    .forEach((t, i) => { t.powerRank = i + 1; });

  // Assign each team its pod. `pod` is a 1-based integer and `podName` the league's
  // label for it; podCount === 1 means the division isn't split.
  {
    const podMeta = assignPods(teamArr, matchups, podNameByTeam);
    // Recompute powerRank within the group the team page shows the team in — the
    // league's own pod where it publishes one, the schedule section otherwise. The
    // page prints this as "#3 of 6", and the 6 is that group's size, so a rank
    // scoped to anything else would contradict its own denominator.
    for (const group of displayPodGroups(teamArr, podMeta)) {
      if (!group.label) continue; // undivided: the division-wide ranking already stands
      group.teams.filter(t => t.power != null)
        .sort((a, b) => b.power - a.power)
        .forEach((t, i) => { t.powerRank = i + 1; });
    }
    // Expose pod metadata so the UI can render separate standings sections.
    divisionMeta = { ...(divisionMeta || {}), ...podMeta };
  }

  // Full match list (completed + scheduled) and per-team format splits, for the
  // team pages: match history by week, upcoming schedule, mixed/men's/women's.
  // Build sub-player lookup for completed matchups (names shown next to match results).
  // Reads the resolved details so a provisional result names its subs too — the
  // league hasn't published stat rows for it, but the synthesized ones carry isSub.
  const subNamesByMatchupId = {};
  for (const [matchupId, details] of [...resolvedDetailById, ...playoffDetailById]) {
    const subs = [];
    const players = (details && details.matchupPlayerStats && details.matchupPlayerStats.$values) || [];
    // Collect the set of player IDs that appear as regular (non-sub) roster members in this matchup.
    const rosterPids = new Set(players.filter(p => !p.isSub).map(p => p.playerId));
    for (const p of players) {
      // Only mark as sub if not also listed as a regular roster member in the same matchup.
      if (p.isSub && !rosterPids.has(p.playerId)) subs.push(nameById[p.playerId] || p.playerId);
    }
    if (subs.length) subNamesByMatchupId[matchupId] = subs;
  }
  const fmt = {};
  const ensureFmt = n => fmt[n] || (fmt[n] = { mixed: [0, 0], male: [0, 0], female: [0, 0] });
  const matches = [];
  for (const m of resolvedMatchups) {
    const d = resolvedDetailById.get(m.matchupId);
    const complete = !!m.endResult;
    const rec = { result: m.endResult, week: m.weekNumber, home: m.homeName, away: m.awayName, time: m.scheduledTime || null, complete };
    if (m.provisional) rec.provisional = true;
    if (complete && d) {
      let hgw = 0, agw = 0;
      const glist = [];
      // A provisional match's resolved details have its unscored games dropped,
      // so read the unresolved ones: the game list still shows those games,
      // flagged `ns` (no score), with the lineup posted for them, and nothing
      // counts them.
      const gameSource = (m.provisional && detailById.get(m.matchupId)) || d;
      for (const g of (gameSource.lineups && gameSource.lineups.lineups && gameSource.lineups.lineups.$values) || []) {
        if (!isPlayed(g)) {
          glist.push({
            t: g.matchType, ns: 1, hs: null, as: null,
            h: [nameById[g.homePlayerId1] || "", nameById[g.homePlayerId2] || ""],
            a: [nameById[g.awayPlayerId1] || "", nameById[g.awayPlayerId2] || ""],
          });
          continue;
        }
        const homeWin = g.homeScore > g.awayScore;
        homeWin ? hgw++ : agw++;
        if (["mixed", "male", "female"].includes(g.matchType)) {
          ensureFmt(m.homeName)[g.matchType][homeWin ? 0 : 1]++;
          ensureFmt(m.awayName)[g.matchType][homeWin ? 1 : 0]++;
        }
        glist.push({
          t: g.matchType, ff: isForfeit(g) ? 1 : 0, hs: g.homeScore, as: g.awayScore,
          h: [nameById[g.homePlayerId1] || "", nameById[g.homePlayerId2] || ""],
          a: [nameById[g.awayPlayerId1] || "", nameById[g.awayPlayerId2] || ""],
        });
      }
      Object.assign(rec, { homePoints: m.homePoints, awayPoints: m.awayPoints, homeGW: hgw, awayGW: agw, games: glist, subs: subNamesByMatchupId[m.matchupId] || [] });
    } else if (complete) {
      // Details not yet available but the matchup is complete: include the score totals
      // from the matchup record so the UI can display the result without showing "undefined".
      console.warn(`⚠️ Completed match ${m.matchupId} (${m.homeName} vs ${m.awayName}, week ${m.weekNumber}) has no detail data — game record will show 0–0. Re-run the fetcher to pick up missing scores.`);
      Object.assign(rec, { homePoints: m.homePoints, awayPoints: m.awayPoints, homeGW: 0, awayGW: 0, games: [], subs: [] });
    } else if (d) {
      const pendingGames = buildPendingGames(d, nameById, m.homeName, m.awayName, homeTeamByPid);
      if (pendingGames.length) {
        Object.assign(rec, { games: pendingGames });
      }
    }
    matches.push(rec);
  }
  for (const t of teamArr) t.fmt = fmt[t.name] || { mixed: [0, 0], male: [0, 0], female: [0, 0] };

  const weeks = [...weeksSeen].sort((a, b) => a - b);
  const weekLabel = weeks.length ? (weeks[0] === weeks[weeks.length - 1] ? `${weeks[0]}` : `${weeks[0]}-${weeks[weeks.length - 1]}`) : "";

  const typicalDay = computeTypicalDay(matchups);

  // Build the playoffs list from the playoff matchups resolved above. A playoff
  // match also carries a tiebreak round past the regular games (see
  // isTiebreakIndex in ratings.js): its games are flagged `tb`, and when the
  // match didn't need them they're listed `ns` and counted by nothing — not as
  // games won by either side, which is what an unscored game used to be here.
  const playoffs = [];
  for (const m of playoffMatchups) {
    const d = playoffDetailById.get(m.matchupId);
    const complete = !!m.endResult;
    const rec = {
      result: m.endResult || null, round: m.weekNumber, home: m.homeName, away: m.awayName,
      time: m.scheduledTime || null, complete,
      homeSeed: m.homePodRanking ?? null, awaySeed: m.awayPodRanking ?? null,
    };
    // The match's slot in its round's bracket: games 2k-1 and 2k of one round
    // feed game k of the next. See bracketByGame in playoff-outputs.js.
    if (m.playoffGame != null) rec.game = m.playoffGame;
    if (m.provisional) rec.provisional = true;
    if (complete && d) {
      let hgw = 0, agw = 0;
      const glist = [];
      // Read unresolved, as the regular season's list does: a provisional
      // match's resolved details have lost their unplayed games, and with them
      // the positions that say which games are the tiebreak.
      const gameSource = (m.provisional && rawPlayoffDetailById.get(m.matchupId)) || d;
      const lineups = (gameSource.lineups && gameSource.lineups.lineups && gameSource.lineups.lineups.$values) || [];
      lineups.forEach((g, index) => {
        const tb = isTiebreakIndex(index, tiebreakFrom) ? { tb: 1 } : {};
        const h = [nameById[g.homePlayerId1] || "", nameById[g.homePlayerId2] || ""];
        const a = [nameById[g.awayPlayerId1] || "", nameById[g.awayPlayerId2] || ""];
        if (!isPlayed(g)) {
          glist.push({ t: g.matchType, ns: 1, hs: null, as: null, h, a, ...tb });
          return;
        }
        const homeWin = g.homeScore > g.awayScore;
        homeWin ? hgw++ : agw++;
        glist.push({ t: g.matchType, ff: isForfeit(g) ? 1 : 0, hs: g.homeScore, as: g.awayScore, h, a, ...tb });
      });
      Object.assign(rec, { homePoints: m.homePoints, awayPoints: m.awayPoints, homeGW: hgw, awayGW: agw, games: glist, subs: subNamesByMatchupId[m.matchupId] || [] });
    } else if (d) {
      const pendingGames = buildPendingGames(d, nameById, m.homeName, m.awayName, homeTeamByPid, { tiebreakFrom });
      if (pendingGames.length) Object.assign(rec, { games: pendingGames });
    }
    playoffs.push(rec);
  }

  // The ground truth every player's `games` was just built from, kept here
  // (by reference, before splitPlayerDetails strips the live array off each
  // player) so compileDivision can hand it back to callers that need the full
  // picture — today, only the parity test. `P.games` itself stays computed in
  // full regardless of what gets emitted below: nothing else in this function
  // reads it (ratings, partners, duos, the player index and dupr-audit all
  // work from resolvedDetailById or playerInfoById), so this is the only use
  // left for it once the fallback decision is made.
  const gamesByPid = new Map(
    playerArr.filter((p) => p.playerId).map((p) => [p.playerId, p.games]),
  );
  const playoffGamesByPid = new Map(
    playerArr.filter((p) => p.playerId).map((p) => [p.playerId, p.playoffGames]),
  );

  // The browser rebuilds a player's game log from DATA.matches via the same
  // derivePlayerGames this calls, so shipping it again here would duplicate
  // data every refresh adds a line to. Only a player the browser's derivation
  // can't reproduce — because a name it would need to key off is empty or
  // shared by more than one roster row (derivePlayerGames' own identity rule)
  // — keeps `games` in the detail shard, as a fallback. See PLAYER_DETAIL_KEYS.
  //
  // The playoff game log works the same way, from DATA.playoffs, its round
  // standing in for the week (see playoffsAsMatches in shared.js).
  const derivedGamesByPid = derivePlayerGames(matches, playerArr);
  const derivedPlayoffGamesByPid = derivePlayerGames(playoffsAsMatches(playoffs), playerArr);
  let fallbackGamesCount = 0;
  for (const player of playerArr) {
    if (!player.playerId) continue;
    let fellBack = false;
    for (const [key, derivedByPid] of [['games', derivedGamesByPid], ['playoffGames', derivedPlayoffGamesByPid]]) {
      const derived = derivedByPid[player.playerId] || [];
      if (JSON.stringify(derived) === JSON.stringify(player[key])) delete player[key];
      else fellBack = true;
    }
    if (fellBack) fallbackGamesCount += 1;
  }
  if (fallbackGamesCount) {
    console.log(`  ℹ ${fallbackGamesCount} player(s) keep a compiled game log — the browser's own derivation can't reproduce it (see derivePlayerGames).`);
  }

  const detailByPid = splitPlayerDetails(playerArr);

  const DATA = {
    players: playerArr, teams: teamArr, duos, matches, playoffs,
    extraPlayerIds: selectExtraPlayerIds(playerArr, playerIdsByName),
    availableSubs,
    meta: {
      matchesPlayed: completed.length, provisionalMatches: provisionalCount, weeks: weekLabel,
      // A full timestamp, not a date. The bot refreshes every six hours, so a
      // date-only stamp described four different datasets and gave a reader no
      // way to tell whether the refresh they were waiting on had landed.
      asOf, totalPlayers: playerArr.length,
      ratingHistoryWeeks, divisionSlug: slug,
      hasPlayoffs: playoffs.length > 0,
      typicalDay,
      // What the ratings started from, for the dashboard to say: the season
      // carried over (null when only DUPR was), and whether DUPR was used.
      ...(start ? {
        ratingStart: {
          from: ratingStart.previous ? ratingStart.previousSeason : null,
          dupr: start.summary.dupr > 0,
        },
      } : {}),
      // detailOutPath is inside compiledDir, a sibling of index.html — the
      // page app.js runs on — so the value it needs is that relative
      // fragment, not the bare filename basename() alone would give.
      detailFile: `compiled/${path.basename(detailOutPath)}`,
      ...(divisionMeta || {}),
      ...lineupFormatMeta(divisionMeta, [...matches, ...playoffs]),
    },
  };

  writeDataScript(outPath, DATA);
  writeDetailScript(detailOutPath, slug, detailByPid);
  console.log(`  ✓ ${path.basename(outPath)} written (+ ${path.basename(detailOutPath)})`);

  // Handed back so buildPlayerIndex can put each player's Rating on their
  // cross-league finder entry for this division, without re-deriving it from
  // matchups.json a second time or reading the data-*.js this just wrote back
  // off disk. Unrated players (no completed games yet) are left off rather
  // than carrying a 0 that would misread as an average rating actually earned.
  const ratingByPid = new Map(
    playerArr
      .filter((p) => p.playerId && Number.isFinite(p.rating))
      .map((p) => [p.playerId, p.rating]),
  );
  // gamesByPid is only for the parity test (player-games-parity.test.js),
  // which needs the ground truth `games` built above regardless of whether it
  // was emitted; compileSeason ignores it.
  return { asOf: DATA.meta.asOf, ratingByPid, gamesByPid, playoffGamesByPid };
}

// One season of one league, into cpl/<league>/<season>/.
function compileSeason(league, season, { divisionSlugs = null } = {}) {
  const { divisionsFile } = getLeagueDataConfig(league);
  const dataDir = seasonCacheDir(league, season.slug);
  const rootDir = path.join(__dirname, '../..');
  const cplDir = seasonOutDir(rootDir, league, season.slug);
  const compiledDir = seasonCompiledDir(rootDir, league, season.slug);

  const divisionsPath = path.join(dataDir, divisionsFile);
  if (!fs.existsSync(divisionsPath)) {
    throw new Error(`${season.slug}/${divisionsFile} not found — run the fetcher first.`);
  }
  const allDivisions = JSON.parse(fs.readFileSync(divisionsPath, 'utf8'));
  const sortedDivisions = sortDivisionsForLeague(league, allDivisions);

  // index.html lives directly in cplDir — it's the real, bookmarked
  // /cpl/<league>/<season>/ URL. Everything compile writes alongside it
  // (bootstrap.js, data-<slug>.js, detail-<slug>.js, DUPR shards) goes one
  // level deeper, in compiledDir, so the two are easy to tell apart on sight.
  if (!fs.existsSync(compiledDir)) {
    fs.mkdirSync(compiledDir, { recursive: true });
  }

  const divisionsToCompile = filterDivisions(allDivisions, { divisionSlugs });
  console.log(`\n${league} ${season.slug} (${season.status}): compiling ${divisionsToCompile.length} / ${allDivisions.length} divisions.`);

  // Where this season's ratings start (rating-priors.js): read once here,
  // since every division of the season shares last season's fit and the DUPR
  // snapshot. Null for a season that starts from 0.
  const scope = carryoverScope(league, season.slug, readLeagueSeasons(league));
  const ratingStart = scope ? {
    previous: scope.usable ? previousSeasonRatings(league, scope.previous.slug) : null,
    previousSeason: scope.usable ? { slug: scope.previous.slug, label: scope.previous.label } : null,
    dupr: readDuprSnapshot(league, season.slug),
  } : null;
  if (scope) {
    const from = [ratingStart.previous ? scope.previous.label : null, ratingStart.dupr.size ? 'DUPR' : null].filter(Boolean);
    console.log(`  Ratings start from ${from.length ? from.join(' and ') : 'nothing yet'}${scope.previous && !scope.usable ? ` (${scope.previous.label} is not archived yet, so not carried)` : ''}.`);
  }

  const failedDivisions = [];
  const asOfBySlug = new Map();
  const ratingsBySlug = new Map();
  for (const div of divisionsToCompile) {
    const label = formatDivisionLabel(div);
    const divDataDir = path.join(dataDir, div.slug);
    if (!fs.existsSync(divDataDir)) {
      console.warn(`  ⚠️ No data dir for ${div.slug} (${label}${div.divisionName}), skipping.`);
      continue;
    }
    console.log(`\nCompiling: ${label}${div.divisionName} (${div.slug})`);
    try {
      const outFile = `data-${div.slug}.js`;
      const detailFile = `detail-${div.slug}.js`;
      // Mens/Womens divisions come from the /gender API leg: single-gender
      // rosters, no mixed play. The dashboard drops the mixed splits and the
      // gender filter when this is set.
      const singleGender = isGenderApiBase(div.apiBase)
        ? travelDivisionGender(div.divisionName)
        : null;
      const { asOf, ratingByPid } = compileDivision(div.slug, divDataDir, path.join(compiledDir, outFile), path.join(compiledDir, detailFile), {
        clubName: div.clubName || '',
        divisionName: div.divisionName,
        leagueType: league,
        // The season a dataset belongs to travels with the dataset, not only
        // with the URL that served it. app.js needs it to label an archived
        // dashboard as archived, and a data file that has been saved, moved or
        // linked from somewhere else still has to be able to say which season
        // it is.
        seasonSlug: season.slug,
        seasonLabel: season.label,
        seasonStatus: season.status,
        ...(league === 'travel' && div.regionName ? { regionName: div.regionName } : {}),
        ...(singleGender ? { singleGender } : {}),
      }, { ratingStart });
      if (asOf) asOfBySlug.set(`${league}/${season.slug}/${div.slug}`, asOf);
      ratingsBySlug.set(`${league}/${season.slug}/${div.slug}`, ratingByPid);
    } catch (err) {
      console.warn(`  ⚠️ Skipped ${div.slug}: ${err.message}`);
      failedDivisions.push({
        league,
        slug: div.slug,
        name: `${season.slug} ${label}${div.divisionName}`,
        error: err.message,
      });
    }
  }

  // The page shell and the three-string bootstrap. Both are generated per season
  // directory from one hand-written template per league (_cpl/templates/), so a
  // change to the dashboard markup reaches every season including the archived
  // ones — which is the point: they are served by the same app.js.
  fs.writeFileSync(path.join(cplDir, 'index.html'), readDashboardTemplate(league));
  fs.writeFileSync(path.join(compiledDir, 'bootstrap.js'), buildBootstrapSource({
    league,
    season: season.slug,
    landingSlug: getLandingSlug(league, sortedDivisions),
  }));

  return {
    failedDivisions,
    matchedSlugs: divisionsToCompile.map((div) => div.slug),
    asOfBySlug,
    ratingsBySlug,
  };
}

function divisionsFileFor(league) {
  return getLeagueDataConfig(league).divisionsFile;
}

// The hand-written dashboard shell for a league. There is exactly one per
// league and it is copied into every season directory verbatim — all of its
// relative paths are already two levels up, which is true of every season
// directory and of none of the old flat one.
function readDashboardTemplate(league) {
  return fs.readFileSync(path.join(__dirname, '..', 'templates', `${league}.html`), 'utf8');
}

async function compileDashboardHtml(league = 'local', { divisionSlugs = null, seasonSlugs = null } = {}) {
  console.log(`\n--- Phase 2: Processing Stats & Building View (${league}) ---`);
  const rootDir = path.join(__dirname, '../..');

  const rootCompiledDir = path.join(rootDir, 'cpl', 'compiled');
  fs.mkdirSync(rootCompiledDir, { recursive: true });
  const runtimePath = path.join(rootCompiledDir, 'bootstrap-runtime.js');
  fs.writeFileSync(runtimePath, buildBootstrapRuntimeSource());
  // The shared utils are UMD: the same file serves the pipeline via require()
  // and the dashboards as window.CPLShared. Copy it verbatim into cpl/compiled/.
  fs.copyFileSync(path.join(__dirname, 'shared.js'), path.join(rootCompiledDir, 'shared.js'));

  const seasons = readLeagueSeasons(league);
  if (!seasons.length) {
    throw new Error(`No seasons cached for the ${league} league — run the fetcher first.`);
  }
  const requested = Array.isArray(seasonSlugs) ? new Set(seasonSlugs) : null;
  const seasonsToCompile = requested
    ? seasons.filter((season) => requested.has(season.slug))
    : seasons;

  const failedDivisions = [];
  const matchedSlugs = [];
  const asOfBySlug = new Map();
  const ratingsBySlug = new Map();

  for (const season of seasonsToCompile) {
    // A season upstream lists but nothing has ever fetched. That is the normal
    // resting state for any season older than the archive we chose to backfill:
    // seasons.json is a faithful record of what the API offers, and offering a
    // season is not the same as this site holding it. Only a season named
    // explicitly by --season is worth failing over, because there the caller
    // asked for it by name.
    if (!requested && !fs.existsSync(path.join(seasonCacheDir(league, season.slug), divisionsFileFor(league)))) {
      console.log(`  · ${league} ${season.slug}: no cached data, skipping (never fetched).`);
      continue;
    }
    try {
      const result = compileSeason(league, season, { divisionSlugs });
      failedDivisions.push(...result.failedDivisions);
      matchedSlugs.push(...result.matchedSlugs);
      for (const [key, value] of result.asOfBySlug) asOfBySlug.set(key, value);
      for (const [key, value] of result.ratingsBySlug) ratingsBySlug.set(key, value);
    } catch (err) {
      console.warn(`  ⚠️ Skipped season ${season.slug}: ${err.message}`);
      failedDivisions.push({
        league,
        slug: `(${season.slug})`,
        name: `${league} ${season.slug}`,
        error: err.message,
      });
    }
  }

  // The stub at /cpl/<league>/, which every pre-seasons link and every stale
  // bookmark still points at.
  const leagueDir = path.join(rootDir, 'cpl', league);
  const leagueCompiledDir = path.join(leagueDir, 'compiled');
  fs.mkdirSync(leagueCompiledDir, { recursive: true });
  fs.writeFileSync(path.join(leagueDir, 'index.html'), buildLeagueRedirectHtml({
    label: LEAGUE_LABELS[league] || league,
  }));
  fs.writeFileSync(path.join(leagueCompiledDir, 'redirect.js'), buildLeagueRedirectSource({ league }));

  if (failedDivisions.length) {
    console.error(`\n⚠️ Phase 2 finished with ${failedDivisions.length} failed division(s).`);
  } else {
    console.log('\n✓ Phase 2 complete.');
  }
  return {
    failedDivisions, matchedSlugs, asOfBySlug, ratingsBySlug,
  };
}

// Pack the player index with a string table: names, teams, divisions and even
// playerIds repeat across divisions, so interning them cuts the file to a
// fraction of the plain-JSON size. Decoded client-side by CPLShared.getPlayerIndex().
// Entry layout: [name, team, divisionRow, playerId|-1, flags(1=captain, 2=sub),
// rating|null, duprId|null], where divisionRow points into a table of
// [slug, divisionName, league(0=local,1=travel), club, season, seasonLabel,
//  archived(0|1)].
// Packs the finder index, which is one row per (player, division) across every
// league — the largest asset the site ships.
//
// rating is a trailing sixth column, added after captain/sub — the same kind
// of in-place growth the division row's own three seasons columns were (see
// the note on unpackTableIndex in modules/shared.js): an old shared.js reads
// only entries[0..4] and never notices the sixth, and a new one reading an old
// five-element entry gets `undefined` at [5], which decodes as "no rating"
// rather than throwing. Not interned — unlike name/team/division/id it does
// not repeat across entries, so a table would cost a pointer for no sharing.
// null (not 0) marks a player with no rating yet, so an unrated player's row
// omits the number instead of claiming a 0.0 nobody earned.
//
// duprId is a seventh column, grown onto the entry the same way and for the
// same reason: an old shared.js stops at [5] and never notices it, a new one
// reading an old six-element entry gets `undefined` at [6] and decodes as "no
// DUPR id" rather than throwing.
//
// Deliberately NOT interned, unlike name/team/id — tried it first (a `u`
// table alongside `n`/`t`/`i`) and reverted. A DUPR id repeats only about
// twice per unique value (one entry per division a person plays in a given
// season, and most people play one or two), so a table barely pays for
// itself: measured against the compiled index, the interned form (a table of
// ~4.6k strings plus an index integer on every one of ~9k entries) actually
// ran a couple KB larger than inlining the string directly. Worse than the
// size, correcting one person's DUPR id — unifying a duplicate account, or
// fixing a mistyped code — removes their old value from the table, which
// shifts the interned index of every entry pointing past it. That is a
// one-line data fix that rewrites nearly the entire packed `e` array on the
// next compile. A literal string repeated on that person's own rows costs
// a little more for them and nothing at all for anyone else's.
function packPlayerIndex(entries) {
  const table = () => {
    const list = [];
    const index = new Map();
    return {
      list,
      intern: (value) => {
        if (value == null || value === '') return -1;
        let at = index.get(value);
        if (at === undefined) {
          at = list.length;
          list.push(value);
          index.set(value, at);
        }
        return at;
      },
    };
  };

  const names = table();
  const teams = table();
  const ids = table();
  // Keyed by slug: a division's other facts never vary within one. A division
  // slug is the first eight characters of its UUID and so is unique across
  // seasons too, but the key carries the season anyway — a duplicate slug across
  // two seasons would otherwise silently merge two rosters into one row.
  const divisionKeys = [];
  const divisionAt = new Map();
  const divisionRow = (entry) => {
    const key = `${entry.league}/${entry.season}/${entry.slug}`;
    let at = divisionAt.get(key);
    if (at === undefined) {
      at = divisionKeys.length;
      divisionKeys.push([
        entry.slug,
        entry.division,
        entry.league === 'travel' ? 1 : 0,
        entry.club || '',
        entry.season,
        entry.seasonLabel,
        entry.archived ? 1 : 0,
      ]);
      divisionAt.set(key, at);
    }
    return at;
  };

  const packed = entries.map((entry) => [
    names.intern(entry.name),
    teams.intern(entry.team),
    divisionRow(entry),
    ids.intern(entry.playerId),
    (entry.isCaptain ? 1 : 0) | (entry.isSub ? 2 : 0),
    Number.isFinite(entry.rating) ? Math.round(entry.rating * 10) / 10 : null,
    entry.dupr || null,
  ]);

  return {
    n: names.list, t: teams.list, d: divisionKeys, i: ids.list, e: packed,
  };
}

// Builds the cross-league outputs derived from every division's roster:
// cpl/compiled/player-index.js (packed finder index) and
// cpl/dupr-audit/compiled/data.js (precomputed audit rows, so the audit page
// no longer downloads every division dataset), plus the DUPR tables each page
// shape needs. DUPR values
// stay in their own files, which the DUPR workflow updates without recompiling.
function buildPlayerIndex({ asOfBySlug = new Map(), ratingsBySlug = new Map() } = {}) {
  console.log('\n--- Building player index ---');
  const rootDir = path.join(__dirname, '../..');

  // The catalog is built from the cache rather than from what this run compiled,
  // so it stays complete after a single-league or single-division build — same
  // reasoning as the player index below it.
  writeCatalog(rootDir, { asOfBySlug });

  // Build a playerId → { dupr, rating } lookup from global_players.json for canonical player deduplication.
  const globalPlayersPath = path.join(__dirname, '..', 'data', 'global_players.json');
  const duprByPlayerId = new Map();
  if (fs.existsSync(globalPlayersPath)) {
    const globalPlayers = JSON.parse(fs.readFileSync(globalPlayersPath, 'utf8'));
    for (const gp of globalPlayers) {
      if (gp.playerId && gp.dupr) {
        duprByPlayerId.set(gp.playerId, {
          dupr: gp.dupr,
          rating: gp.duprRating != null && !isUnratedDuprValue(gp.duprRating) ? Number(gp.duprRating) : null,
        });
      }
    }
  }

  const entries = [];
  const auditRows = [];
  // Division-level facts (label, league, bracket) live here keyed by slug
  // instead of being repeated on all ~3k audit rows.
  const auditDivisions = {};

  // Every season of every league, archived ones included. This is the promise
  // the archive makes: a season stops being fetched and stops being listed as
  // somewhere to go next, but the people who played in it stay findable by name
  // forever. It is also the only place an archived season's roster is read.
  for (const { league, season, divisions } of eachLeagueSeason()) {
    const dataDir = seasonCacheDir(league, season.slug);
    for (const div of divisions) {
      const playersPath = path.join(dataDir, div.slug, 'players.json');
      if (!fs.existsSync(playersPath)) continue;

      // Built by compileDivision from the same roster, keyed by playerId. Not
      // every division that reaches here was compiled this run — a single
      // --division backfill, or a `--refresh-mode due` run, still walks every
      // division for the finder — so this is recovered from the data file
      // already on disk rather than left empty. Leaving it empty here is what
      // used to make every due-mode run drop `rating` from every untouched
      // division's finder entries, only for the next full compile to add it
      // back — pure cpl/compiled/player-index.js churn with nothing actually
      // changing.
      const ratingByPid = ratingsBySlug.get(`${league}/${season.slug}/${div.slug}`)
        || readCompiledRatings(seasonCompiledDir(rootDir, league, season.slug), div.slug);
      const bracket = getDivisionBracket({ divisionName: div.divisionName, leagueType: league, seasonSlug: season.slug });
      const raw = JSON.parse(fs.readFileSync(playersPath, 'utf8'));
      const players = selectCanonicalRosterPlayers(
        (raw && raw.$values) ? raw.$values : (Array.isArray(raw) ? raw : []),
        Object.fromEntries(duprByPlayerId.entries()),
        { divisionName: div.divisionName, leagueType: league, seasonSlug: season.slug },
        // compileDivision already warned about this division's collisions
        // (every division passes through there first — see compileSeason).
        // The finder just needs the same kept-vs-merged answer, without
        // re-reading the detail files for the overwhelming majority of
        // divisions that have no collision at all — makeActivePidsThunk only
        // touches disk the moment a multi-playerId group actually needs it.
        { activePids: makeActivePidsThunk(path.join(dataDir, div.slug)) },
      );
      for (const p of players) {
        if (!p.firstName && !p.lastName) continue;
        const name = norm(`${p.firstName || ''} ${p.lastName || ''}`);
        const entry = {
          name,
          team: p.teamName || '',
          division: div.divisionName,
          slug: div.slug,
          league,
          season: season.slug,
          seasonLabel: season.label,
          archived: season.status !== 'current',
          playerId: p.playerId || null,
        };
        if (div.clubName) entry.club = div.clubName;
        if (p.isCaptain) entry.isCaptain = true;
        if (p.isSub) entry.isSub = true;
        if (p.playerId && ratingByPid.has(p.playerId)) entry.rating = ratingByPid.get(p.playerId);
        // The DUPR ID a real person's account carries across every playerId
        // they were ever rostered under — a re-registration, a corrected name
        // spelling, or a merged roster row all mint a new playerId, but the
        // DUPR ID follows the person. The finder groups on this instead of
        // playerId so those show up as one card, not one per playerId.
        if (p.playerId && duprByPlayerId.has(p.playerId)) entry.dupr = duprByPlayerId.get(p.playerId).dupr;
        entries.push(entry);

        // Audit rows exist only for divisions whose name encodes a bracket.
        // Subs are excluded here — the audit only ever reports rostered
        // players. max: null encodes "no upper bound" (Infinity isn't JSON).
        //
        // Archived seasons are excluded too, and unlike the finder above that is
        // not a size decision. The audit asks whether a player's DUPR sits
        // inside the bracket of the division they are rostered in — a question
        // about a roster somebody can still act on. Run against a finished
        // season it compares last season's roster to today's ratings, which
        // reports drift that happened after the season ended as if it were a
        // misplacement during it.
        if (bracket && !p.isSub && season.status === 'current') {
          if (!auditDivisions[div.slug]) {
            auditDivisions[div.slug] = {
              division: div.clubName ? `${div.clubName} • ${div.divisionName}` : div.divisionName,
              league,
              // The audit only ever holds current seasons (see the guard on the
              // condition above), but which current season a division belongs to
              // is not obvious from its name — the two leagues are on different
              // calendars, so a page showing both is showing two season names at
              // once. The page groups and filters on this rather than on league.
              season: season.slug,
              seasonLabel: season.label,
              min: bracket.min,
              max: Number.isFinite(bracket.max) ? bracket.max : null,
            };
          }
          auditRows.push({
            name,
            playerId: p.playerId || null,
            team: p.teamName || '',
            slug: div.slug,
            gender: p.gender || '',
          });
        }
      }
    }
  }

  entries.sort((a, b) => a.name.localeCompare(b.name));

  const rootCompiledDir = path.join(rootDir, 'cpl', 'compiled');
  if (!fs.existsSync(rootCompiledDir)) fs.mkdirSync(rootCompiledDir, { recursive: true });
  const outPath = path.join(rootCompiledDir, 'player-index.js');
  // levels=2: the five tables each start a line, and every row inside them gets
  // its own, so a roster change shows up as the handful of lines it actually is.
  // Named for its shape — a table per column — rather than reusing
  // PLAYER_INDEX_PACKED, which held the single-string-table encoding this
  // replaced. A shared.js cached from before the change reads only the name it
  // knows, finds nothing there, and degrades to an empty finder instead of
  // throwing on a shape it predates. See getPlayerIndex in modules/shared.js.
  fs.writeFileSync(outPath, `window.PLAYER_INDEX_TABLES = ${expandJson(packPlayerIndex(entries), 2)};\n`);
  console.log(`✓ player-index.js written (${entries.length} player-division entries, packed).`);

  const auditCompiledDir = path.join(rootDir, 'cpl', 'dupr-audit', 'compiled');
  if (!fs.existsSync(auditCompiledDir)) fs.mkdirSync(auditCompiledDir, { recursive: true });
  const divisionLabel = (row) => (auditDivisions[row.slug] || {}).division || '';
  auditRows.sort((a, b) => a.name.localeCompare(b.name) || divisionLabel(a).localeCompare(divisionLabel(b)));
  const sortedDivisions = Object.fromEntries(
    Object.keys(auditDivisions).sort().map((slug) => [slug, auditDivisions[slug]]),
  );
  fs.writeFileSync(
    path.join(auditCompiledDir, 'data.js'),
    `window.DUPR_AUDIT = ${JSON.stringify({ divisions: sortedDivisions, rows: auditRows }, null, 1)};\n`,
  );
  console.log(`✓ dupr-audit/data.js written (${auditRows.length} roster rows).`);

  // The playoffs page's rows: every division of every current and archived
  // season, with its bracket worked out. Read from the compiled shards just
  // above, so this runs after them.
  writePlayoffData(rootDir, { eachLeagueSeason, seasonCompiledDir, sortDivisionsForLeague });

  // Keep a DUPR shard beside every division dataset. The DUPR refresh rewrites
  // these too, so ratings still update without a recompile; doing it here as
  // well is what guarantees a newly compiled division has one at all.
  const ratingsPath = path.join(rootDir, 'cpl', 'compiled', 'dupr-ratings.js');
  if (fs.existsSync(ratingsPath)) {
    const scope = {};
    new Function('window', fs.readFileSync(ratingsPath, 'utf8'))(scope);
    const shards = writeDuprShards(rootDir, scope.DUPR_RATINGS || {});
    console.log(`✓ ${shards} per-division DUPR shards written.`);
  }
}

module.exports = {
  compileDashboardHtml,
  buildPlayerIndex,
  compileDivision,
  collectLineupPlayerIds,
  selectCanonicalRosterPlayers,
  writeDataScript,
};
